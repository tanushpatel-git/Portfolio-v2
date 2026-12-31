import {
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  decodeReadmeContent,
  type Contribution,
  type GitHubData,
  type GitHubRepo,
} from "@/lib/github";

/**
 * Client-side replacements for the old Next.js `/api/github`, `/api/contributions`,
 * and `/api/organizations` route handlers. All upstream endpoints support CORS,
 * so the SPA fetches them directly (no token is exposed in the browser).
 * Concurrent calls share one in-flight request to avoid duplicate rate-limit usage.
 */

const inflight = new Map<string, Promise<unknown>>();

function dedupe<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const existing = inflight.get(key) as Promise<T> | undefined;
  if (existing) return existing;
  const request = fn().finally(() => {
    inflight.delete(key);
  });
  inflight.set(key, request);
  return request;
}

export function fetchGitHubData(): Promise<GitHubData> {
  return dedupe("github:profile-data", async () => {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json" };

    const [profileResponse, reposResponse, readmeResponse, contributionData] = await Promise.all([
      fetch(GITHUB_PROFILE_URL, { headers }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`, { headers }),
      fetch(`https://api.github.com/repos/${GITHUB_USERNAME}/${GITHUB_USERNAME}/readme`, {
        headers: { ...headers, Accept: "application/vnd.github.html+json" },
      }),
      fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`)
        .then((response) => (response.ok ? response.json() : null))
        .catch(() => null),
    ]);

    if (!profileResponse.ok) {
      throw new Error(
        profileResponse.status === 404
          ? "GitHub profile not found."
          : "Could not load the GitHub profile right now.",
      );
    }

    const [user, repos] = await Promise.all([
      profileResponse.json(),
      reposResponse.ok ? reposResponse.json() : [],
    ]);

    const repositories = (repos as GitHubRepo[]).filter((repo) => !repo.fork).slice(0, 6);

    let contributions: Contribution[] = [];
    let contributionTotal: number | null = null;
    if (contributionData?.contributions) {
      contributions = contributionData.contributions as Contribution[];
      const total = contributionData.total as Record<string, number> | undefined;
      contributionTotal = total ? Object.values(total).reduce((sum, value) => sum + value, 0) : null;
    }

    let readme = "";
    if (readmeResponse.ok) {
      const payload = await readmeResponse.text();
      if (payload.trimStart().startsWith("{")) {
        const data = JSON.parse(payload) as { content?: string; encoding?: string };
        if (data.content && data.encoding === "base64") readme = decodeReadmeContent(data.content);
        else if (data.content) readme = data.content;
      } else {
        readme = payload;
      }
    }

    return { profile: user, repositories, contributions, contributionTotal, readme };
  });
}

export type ContributionDay = { date: string; contributionCount: number };

export function fetchContributionDays(
  username: string = GITHUB_USERNAME,
): Promise<{ contributions: ContributionDay[] }> {
  return dedupe(`github:contributions:${username}`, async () => {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
    );
    if (!response.ok) throw new Error("Could not load contribution activity.");

    const data = (await response.json()) as {
      contributions?: { date: string; count: number }[];
    };
    const contributions = (data.contributions ?? []).map((day) => ({
      date: day.date,
      contributionCount: day.count,
    }));

    return { contributions };
  });
}

export interface GitHubOrganization {
  login: string;
  description: string | null;
  avatarUrl: string;
  url: string;
}

type GitHubOrgApiItem = {
  login: string;
  description: string | null;
  avatar_url: string;
  html_url: string;
};

export function fetchGitHubOrganizations(): Promise<{ organizations: GitHubOrganization[] }> {
  return dedupe("github:organizations", async () => {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/orgs?per_page=100`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!response.ok) throw new Error("Could not load organizations.");

    const orgs = (await response.json()) as GitHubOrgApiItem[];
    return {
      organizations: orgs.map((org) => ({
        login: org.login,
        description: org.description,
        avatarUrl: org.avatar_url,
        url: org.html_url,
      })),
    };
  });
}
