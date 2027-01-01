import { useEffect, useState } from "react";
import { CurrentTime } from "@quick/components/CurrentTime";
import { ProjectShowcase } from "@quick/components/project-showcase/ProjectShowcase";
import { ExperienceList } from "@quick/components/ExperienceList";
import { ExperienceTimeline } from "@quick/components/ExperienceTimeline";
import { AchievementSection } from "@quick/components/AchievementSection";
import { SlingButton } from "@quick/components/SlingButton";
import { GridDistortion } from "@quick/components/GridDistortion";
import { CommandMenu } from "@quick/components/command-menu";
import { BannerParticles } from "@quick/components/BannerParticles";
import Image from "@/component/Image";
import {
  SiBootstrap,
  SiChartdotjs,
  SiCss,
  SiDatabricks,
  SiExpress,
  SiFirebase,
  SiGo,
  SiGreensock,
  SiGithub,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiOpenjdk,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiReactrouter,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiFramer,
  SiCplusplus,
  SiFlutter,
  SiDart,
  SiPostgresql,
  SiLangchain,
  SiLangflow,
  SiLanggraph,
} from "react-icons/si";
import { Activity, Brain, ChartNoAxesCombined, GalleryHorizontal, MessagesSquare, MoveVertical, Network, Send } from "lucide-react";

const skills = [
  { name: "React", icon: SiReact },
  { name: "Next", icon: SiNextdotjs },
  { name: "Express", icon: SiExpress },
  { name: "Node", icon: SiNodedotjs },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Mongoose", icon: SiMongoose },
  { name: "Firebase", icon: SiFirebase },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "Bootstrap", icon: SiBootstrap },
  { name: "HTML", icon: SiHtml5 },
  { name: "CSS", icon: SiCss },
  { name: "GSAP", icon: SiGreensock },
  { name: "Motion", icon: SiFramer },
  { name: "Locomotive Scroll", icon: MoveVertical },
  { name: "Swiper", icon: GalleryHorizontal },
  { name: "Chart.js", icon: SiChartdotjs },
  { name: "React Router", icon: SiReactrouter },
  { name: "Redux Toolkit", icon: SiRedux },
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Java", icon: SiOpenjdk },
  { name: "Python", icon: SiPython },
  { name: "Go", icon: SiGo },
  { name: "C/C++", icon: SiCplusplus },
  { name: "SQL", icon: SiDatabricks },
  { name: "Git", icon: SiGit },
  { name: "Github", icon: SiGithub },
  { name: "Postman", icon: SiPostman },
  { name: "Flutter", icon: SiFlutter },
  { name: "Dart", icon: SiDart },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "LangChain", icon: SiLangchain },
  { name: "LangFlow", icon: SiLangflow },
  { name: "LangGraph", icon: SiLanggraph },
  { name: "LangSmith", icon: Activity },
  { name: "Langfuse", icon: ChartNoAxesCombined },
  { name: "Machine Learning", icon: Brain },
  { name: "Deep Learning", icon: Network },
  { name: "NLP", icon: MessagesSquare },
];

const skillColors: Record<string, string> = {
  React: "#61dafb", Next: "#eeeeee", Express: "#b4b4b8", Node: "#5fa04e",
  MongoDB: "#47a248", Mongoose: "#d33c46", Firebase: "#ffca28", Tailwind: "#38bdf8",
  Bootstrap: "#9566e8", HTML: "#e34f26", CSS: "#3694df", GSAP: "#88ce02",
  Motion: "#b981f0", "Locomotive Scroll": "#ff604b", Swiper: "#8062ff",
  "Chart.js": "#ff6384", "React Router": "#f44250", "Redux Toolkit": "#9b73e8",
  JavaScript: "#f7df1e", TypeScript: "#3178c6", Java: "#f89820", Python: "#ffd343",
  Go: "#00add8", "C/C++": "#659ad2", SQL: "#e48e00", Git: "#f05032",
  Github: "#eeeeee", Postman: "#ff6c37",
  Flutter: "#54c5f8", Dart: "#00a4dc", PostgreSQL: "#6095c5", LangChain: "#3c9b8f",
  LangFlow: "#f28bdb", LangGraph: "#6b9eff", LangSmith: "#f28c45", Langfuse: "#a78bfa",
  "Machine Learning": "#38bdf8", "Deep Learning": "#a78bfa", NLP: "#2dd4bf",
};

export default function Home() {
  const [selectedExperience, setSelectedExperience] = useState(2);
  const [highlightedSkills, setHighlightedSkills] = useState<number[]>([0, 3, 6, 9, 12, 21]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const advance = () => {
      if (reducedMotion.matches) return;
      const slot = Math.floor(Math.random() * 6);
      const choice = Math.random();
      setHighlightedSkills((current) => {
        const colors = new Set(current.map((index) => skillColors[skills[index].name]));
        const candidates = skills.map((_, index) => index).filter((index) => !colors.has(skillColors[skills[index].name]));
        if (!candidates.length) return current;
        const next = [...current];
        next[slot] = candidates[Math.floor(choice * candidates.length)];
        return next;
      });
      timer = window.setTimeout(advance, 900 + Math.random() * 700);
    };
    const updateMotion = () => {
      window.clearTimeout(timer);
      if (!reducedMotion.matches) timer = window.setTimeout(advance, 900);
    };
    updateMotion();
    reducedMotion.addEventListener("change", updateMotion);
    return () => {
      window.clearTimeout(timer);
      reducedMotion.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-black text-zinc-100 relative">

      <header className="home-header relative z-30 min-h-[60px] py-2">
        <div className="home-header-links">
          <a href="/" className="shrink-0 text-[20px] font-semibold tracking-[-0.04em] text-zinc-100">Tanush</a>
          <nav aria-label="Main navigation" className="home-header-nav text-[15px] text-zinc-400">
            <a className="transition hover:text-white" href="#projects">Projects</a>
            <a className="transition hover:text-white" href="#experience">Experience</a>
            <a className="transition hover:text-white" href="#achievements">Achievements</a>
          </nav>
        </div>
        <div className="home-header-actions">
          <div className="home-header-search"><CommandMenu variant="search" /></div>
          <a href="mailto:tanush000patel@gmail.com" className="flex h-9 items-center rounded-xl bg-white px-5 text-[12px] font-medium text-zinc-950 transition hover:bg-zinc-200 sm:px-7 sm:text-[17px]">Get in touch</a>
        </div>
      </header>

      {/* Banner artwork */}
      <div className="relative mt-3 aspect-[3.365/1] min-h-[190px] overflow-hidden rounded-[24px] bg-[#09090b] shadow-[0_4px_12px_rgba(2,6,23,0.04)] dark:shadow-[0_4px_12px_rgba(2,6,23,0.10)] sm:rounded-[28px]">
        <div className="absolute inset-0 grid grid-cols-[1fr_2fr_1fr]">
          {["Vedio.mov", "Vedio2.mov", "Vedio3.mov"].map((file, index) => (
            <video
              key={file}
              src={`/VideoHeader/${file}`}
              autoPlay
              muted
              loop
              playsInline
              preload={index === 0 ? "auto" : "metadata"}
              aria-hidden="true"
              className="h-full w-full bg-[#09090b] object-cover"
            />
          ))}
        </div>
        <BannerParticles />
        <div className="absolute inset-x-0 bottom-0 h-10 pointer-events-none z-[5] bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute left-0 top-0 bottom-0 w-8 pointer-events-none z-20 bg-gradient-to-r from-black/40 to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-8 pointer-events-none z-20 bg-gradient-to-l from-black/40 to-transparent" />
        <div className="absolute bottom-3 right-2 z-10 pointer-events-auto">
          <CurrentTime />
        </div>
      </div>

      {/* Intro */}
      <section className="relative z-10 -mt-10 grid gap-8 px-3 pb-10 min-[720px]:-mt-[50px] min-[720px]:grid-cols-[1.05fr_1fr] min-[720px]:gap-8 sm:px-6">
        <div className="relative min-h-[190px] pt-8 min-[720px]:min-h-[210px] min-[720px]:pt-[75px]">
          <div className="absolute left-0 top-[-24px] h-[120px] w-[120px] overflow-hidden rounded-[22px] border-[5px] border-zinc-950 bg-zinc-900 shadow-xl dark:border-zinc-950 min-[720px]:top-0">
            <Image
              src="/avatar.png"
              alt="Tanush Patel"
              width={240}
              height={240}
              quality={90}
              priority
              fetchPriority="high"
              sizes="120px"
              className="h-full w-full origin-center translate-y-1 scale-[1.1] object-cover opacity-90 grayscale contrast-100 mix-blend-multiply dark:mix-blend-normal"
            />
          </div>
          <div className="pl-[132px] pt-2 min-[720px]:pl-[140px] min-[720px]:pt-0">
            <h1 className="flex items-center gap-2 text-[clamp(32px,2.6vw,42px)] font-medium tracking-[-0.045em] leading-[1.02] text-zinc-100">
              Tanush Patel
              <span aria-label="Verified" title="Verified" className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[13px] font-bold text-zinc-950">✓</span>
            </h1>
            <p className="mt-4 text-[15px] leading-snug text-zinc-200">Full-stack developer · Designer</p>
            <p className="mt-2 flex items-center gap-2 text-[15px] text-zinc-400"><span className="h-2.5 w-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-400/10" />Building thoughtful things for the web</p>
          </div>
        </div>

        <div className="max-w-[470px] pt-2 min-[720px]:pt-[75px]">
          <p className="text-[15px] font-medium leading-[1.45] tracking-[-0.015em] text-zinc-100">Digital products designed and built end to end.</p>
          <p className="mt-1 text-[15px] leading-[1.55] tracking-[0.005em] text-zinc-400">Building thoughtful experiences across full-stack development, interface design, and AI-powered products.</p>
          <p className="mt-1 text-[15px] leading-[1.55] tracking-[0.005em] text-zinc-400">From first idea to production, I turn complex problems into useful, polished software.</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <SlingButton onSend={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>My work</SlingButton>
            <a href="mailto:tanush000patel@gmail.com" className="flex items-center gap-2 rounded-xl bg-zinc-800 px-5 py-3 text-[15px] font-medium text-white transition hover:bg-zinc-700"><Send aria-hidden="true" className="h-4 w-4" />Send an email</a>
          </div>
          <div id="contact" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-zinc-400">
            <a className="transition hover:text-white" href="https://github.com/tanushpatel-git" target="_blank" rel="noreferrer">GitHub</a>
            <a className="transition hover:text-white" href="https://www.linkedin.com/in/tanush-patel-52b0823b4" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="transition hover:text-white" href="mailto:tanush000patel@gmail.com">Email</a>
            <a className="transition hover:text-white" href="https://tanushportfolioo.netlify.app/" target="_blank" rel="noreferrer">Portfolio v1</a>
          </div>
        </div>
      </section>

      <div className="relative z-10 flex flex-col px-3 sm:px-6">

        {/* Experiences */}
        <div id="experience" className="order-2 mt-6 flex flex-col relative z-10 scroll-mt-24">
          <div className="py-2 relative">
            <h2 className="text-[24px] sm:text-[28px] font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Experiences</h2>
          </div>

          <div className="mb-4 h-[290px] overflow-hidden sm:h-[320px]">
            <ExperienceTimeline
              showTitle={false}
              activeIndex={selectedExperience}
              onSelect={setSelectedExperience}
            />
          </div>

          <div className="block mt-0">
            <ExperienceList activeIndex={selectedExperience} onSelect={setSelectedExperience} />


          </div>
        </div>

        {/* Projects */}
        <ProjectShowcase />

        {/* Achievements */}
        <AchievementSection />

        {/* Skills */}
        <div id="skills" className="order-4 mt-6 flex flex-col relative z-10 scroll-mt-24">
          <div className="py-2 relative mt-1">
            <h2 className="text-[18px] font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Skills & Technologies</h2>

            {/* Horizontal line below Skills heading */}
            <div className="absolute bottom-0 left-[-100vw] right-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15] pointer-events-none" style={{ maskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)', WebkitMaskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)' }} />
            {/* Intersections */}
            <div className="absolute bottom-0 -left-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] -translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
            <div className="absolute bottom-0 -right-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
          </div>

          <div className="relative pt-6 pb-2">
            <div className="flex flex-wrap gap-2 w-full">
              {skills.map((skill, index) => {
                const SkillIcon = skill.icon;
                const active = highlightedSkills.includes(index);
                const color = skillColors[skill.name];

                return (
                  <div key={skill.name} className="grow flex items-center justify-center gap-2 px-3 py-1.5 bg-zinc-50 dark:bg-[#0a0a0a] border border-black/30 dark:border-white/[0.15] rounded-[6px] transition-[background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none cursor-default"
                    style={active ? { borderColor: color, backgroundColor: `color-mix(in srgb, ${color} 13%, #0a0a0a)`, boxShadow: `0 0 16px color-mix(in srgb, ${color} 24%, transparent)` } : undefined}>
                    <SkillIcon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-colors duration-300 motion-reduce:transition-none" style={active ? { color } : undefined} />
                    <span className="text-[13px] font-medium text-zinc-600 dark:text-zinc-400 transition-colors duration-300 motion-reduce:transition-none" style={active ? { color } : undefined}>{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Minimal Quote Section */}
        <div className="order-5 mt-2 flex flex-col items-center justify-center relative py-6">
          <div className="max-w-[480px] w-full flex flex-col items-center">
            <h3 className="text-[16px] font-medium text-center leading-relaxed text-zinc-500 dark:text-zinc-400 mb-6 italic">
              &quot;Do so much work that it would be unreasonable<br className="hidden md:block" /> for you to not be successful.&quot;
            </h3>

            <div className="flex items-center gap-3 text-[10px] font-medium tracking-[0.2em] text-zinc-400 dark:text-zinc-600 uppercase">
              <div className="w-4 h-[1px] bg-zinc-200 dark:bg-zinc-800" />
              TANUSH PATEL
              <div className="w-4 h-[1px] bg-zinc-200 dark:bg-zinc-800" />
            </div>
          </div>
        </div>

        <footer className="relative order-6 mt-4 mb-4 w-full aspect-[1672/941]">
          <GridDistortion
            imageSrc="/fotter.png"
            className="absolute inset-y-0 left-1/2 h-full w-screen -translate-x-1/2"
            alt="Purple pixel-art bedroom with a sleeping character and a “Hi to use” message"
          />
        </footer>

      </div>

    </div>
  );
}
