import { useState } from "react";
import { CurrentTime } from "@quick/components/CurrentTime";
import { ProjectsGrid } from "@quick/components/ProjectsGrid";
import { ExperienceList } from "@quick/components/ExperienceList";
import { FooterBackground } from "@quick/components/FooterBackground";
import { CommandMenu } from "@quick/components/command-menu";
import Link from "@/component/Link";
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
} from "react-icons/si";
import { GalleryHorizontal, MoveVertical, Pause, Play, Send } from "lucide-react";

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
];

const lightBannerPlaceholder =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 11'%3E%3Crect width='32' height='11' fill='%23d9e5e7'/%3E%3C/svg%3E";
const darkBannerPlaceholder =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 11'%3E%3Crect width='32' height='11' fill='%23071329'/%3E%3C/svg%3E";

export default function Home() {
  const [motionPaused, setMotionPaused] = useState(false);

  return (
    <div className="min-h-screen w-full bg-white dark:bg-black relative overflow-x-hidden transition-colors duration-300">

      <header className="relative z-30 flex min-h-[96px] items-center justify-between gap-5 py-4">
        <div className="flex min-w-0 items-center gap-10 lg:gap-16">
          <a href="/" className="shrink-0 text-[27px] font-semibold tracking-[-0.04em] text-zinc-100">Tanush</a>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-[17px] text-zinc-400 md:flex lg:gap-10 lg:text-[19px]">
            <a className="transition hover:text-white" href="#projects">Projects</a>
            <a className="transition hover:text-white" href="#experience">Experience</a>
            <a className="transition hover:text-white" href="#skills">Skills</a>
          </nav>
        </div>
        <div className="flex shrink-0 items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={() => setMotionPaused((paused) => !paused)}
            aria-label={motionPaused ? "Resume banner animation" : "Pause banner animation"}
            aria-pressed={motionPaused}
            className="hidden h-14 w-14 items-center justify-center rounded-2xl border-2 border-violet-300 text-zinc-300 transition hover:bg-violet-300/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300 sm:flex"
          >
            {motionPaused ? <Play aria-hidden="true" className="h-5 w-5 fill-current" /> : <Pause aria-hidden="true" className="h-5 w-5" />}
          </button>
          <div className="hidden sm:block"><CommandMenu variant="search" /></div>
          <a href="mailto:tanush000patel@gmail.com" className="flex h-12 items-center rounded-2xl bg-zinc-100 px-5 text-[15px] font-medium text-zinc-950 transition hover:bg-white sm:px-7 sm:text-[17px]">Get in touch</a>
        </div>
      </header>

      {/* Banner artwork */}
      <div className="relative mt-6 h-[clamp(220px,30.4vw,520px)] overflow-hidden rounded-[24px] bg-white shadow-[0_4px_12px_rgba(2,6,23,0.04)] dark:bg-black dark:shadow-[0_4px_12px_rgba(2,6,23,0.10)] sm:rounded-[28px]">
        <Image
          src="/seventh-hokage-beneath-golden-skies.png"
          alt=""
          fill
          fetchPriority="high"
          sizes="(min-width: 1700px) 1700px, 100vw"
          quality={70}
          placeholder="blur"
          blurDataURL={lightBannerPlaceholder}
          className="object-cover object-center dark:hidden"
        />
        <Image
          src="/seventh-hokage-beneath-golden-skies.png"
          alt=""
          fill
          fetchPriority="high"
          sizes="(min-width: 1700px) 1700px, 100vw"
          quality={70}
          placeholder="blur"
          blurDataURL={darkBannerPlaceholder}
          className="hidden object-cover object-center dark:block"
        />
        <BannerParticles paused={motionPaused} />
        <div className="absolute inset-x-0 bottom-0 h-10 pointer-events-none z-[5] bg-gradient-to-t from-white/90 to-transparent dark:from-black/50 dark:to-transparent" />
        <div className="absolute left-0 top-0 bottom-0 w-8 pointer-events-none z-20 bg-gradient-to-r from-white/90 to-transparent dark:from-black/40 dark:to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-8 pointer-events-none z-20 bg-gradient-to-l from-white/90 to-transparent dark:from-black/40 dark:to-transparent" />
        <div className="absolute bottom-3 right-2 z-10 pointer-events-auto">
          <CurrentTime />
        </div>
      </div>

      {/* Intro */}
      <section className="relative z-10 -mt-10 grid gap-8 px-3 pb-10 min-[1650px]:-mt-[100px] min-[1650px]:grid-cols-[1.22fr_1fr] min-[1650px]:gap-12 sm:px-6">
        <div className="relative min-h-[190px] pt-8 min-[1650px]:min-h-[360px] min-[1650px]:pt-[140px]">
          <div className="absolute left-0 top-[-24px] h-[120px] w-[120px] overflow-hidden rounded-[22px] border-[5px] border-zinc-950 bg-zinc-900 shadow-xl dark:border-zinc-950 min-[1650px]:top-0 min-[1650px]:h-[240px] min-[1650px]:w-[240px] min-[1650px]:rounded-[28px] min-[1650px]:border-[7px]">
            <Image
              src="/avatar.png"
              alt="Tanush Patel"
              width={240}
              height={240}
              quality={90}
              priority
              fetchPriority="high"
              sizes="(min-width: 1650px) 240px, 120px"
              className="h-full w-full origin-center translate-y-1 scale-[1.1] object-cover opacity-90 grayscale contrast-100 mix-blend-multiply dark:mix-blend-normal"
            />
          </div>
          <div className="pl-[132px] pt-2 min-[1650px]:pl-[290px] min-[1650px]:pt-0">
            <h1 className="flex items-center gap-2 text-[clamp(32px,4.4vw,76px)] font-medium tracking-[-0.045em] leading-[1.02] text-zinc-100">
              Tanush Patel
              <span aria-label="Verified" title="Verified" className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[13px] font-bold text-zinc-950 min-[1650px]:h-8 min-[1650px]:w-8 min-[1650px]:text-xl">✓</span>
            </h1>
            <p className="mt-5 text-base leading-snug text-zinc-200 min-[1650px]:text-[27px]">Full-stack developer · Designer</p>
            <p className="mt-3 flex items-center gap-2 text-base text-zinc-400 min-[1650px]:text-[25px]"><span className="h-3 w-3 rounded-full bg-emerald-400 ring-[7px] ring-emerald-400/10" />Building thoughtful things for the web</p>
          </div>
        </div>

        <div className="max-w-[760px] pt-2 min-[1650px]:pt-[140px]">
          <p className="text-[20px] font-medium leading-[1.4] tracking-[-0.015em] text-zinc-100 min-[1650px]:text-[28px]">Digital products designed and built end to end.</p>
          <p className="mt-2 text-[17px] leading-[1.65] tracking-[0.005em] text-zinc-400 min-[1650px]:text-[26px]">Building thoughtful experiences across full-stack development, interface design, and AI-powered products.</p>
          <p className="mt-1 text-[17px] leading-[1.65] tracking-[0.005em] text-zinc-400 min-[1650px]:text-[26px]">From first idea to production, I turn complex problems into useful, polished software.</p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a href="#projects" className="rounded-2xl bg-zinc-100 px-7 py-4 text-[18px] font-medium text-zinc-950 transition hover:bg-white min-[1650px]:text-[22px]">My work</a>
            <a href="mailto:tanush000patel@gmail.com" className="flex items-center gap-3 rounded-2xl bg-zinc-800 px-7 py-4 text-[18px] font-medium text-white transition hover:bg-zinc-700 min-[1650px]:text-[22px]"><Send aria-hidden="true" className="h-5 w-5" />Send an email</a>
          </div>
          <div id="contact" className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[17px] text-zinc-400 min-[1650px]:text-[23px]">
            <a className="transition hover:text-white" href="https://github.com/tanushpatel-git" target="_blank" rel="noreferrer">GitHub</a>
            <a className="transition hover:text-white" href="https://www.linkedin.com/in/tanush-patel-52b0823b4" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="transition hover:text-white" href="mailto:tanush000patel@gmail.com">Email</a>
            <a className="transition hover:text-white" href="https://tanushportfolioo.netlify.app/" target="_blank" rel="noreferrer">Portfolio v1</a>
          </div>
        </div>
      </section>

      <div className="relative z-10 px-3 sm:px-6">

        {/* Experiences */}
        <div id="experience" className="mt-6 flex flex-col relative z-10 scroll-mt-24">
          {/* Top full-width line */}
          <div
            className="absolute top-0 left-[-100vw] right-[-100vw] h-0 border-t border-black/30 dark:border-white/[0.15] pointer-events-none"
            style={{
              maskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
              WebkitMaskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)'
            }}
          />
          {/* Top Line Intersections */}
          <div className="absolute top-0 -left-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />
          <div className="absolute top-0 -right-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />

          <div className="py-2 relative">
            <h2 className="text-[18px] font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Experiences</h2>
            {/* Bottom full-width line */}
            <div
              className="absolute bottom-0 left-[-100vw] right-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15] pointer-events-none"
              style={{
                maskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
                WebkitMaskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)'
              }}
            />
            {/* Bottom Line Intersections */}
            <div className="absolute bottom-0 -left-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] -translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
            <div className="absolute bottom-0 -right-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
          </div>

          <div className="block mt-0">
            <ExperienceList />

            {/* View All Button */}
            <div className="py-4 px-4 -mx-4 flex justify-center relative hover:bg-zinc-50 dark:hover:bg-zinc-900/20 transition-colors cursor-pointer rounded-b-lg mt-0">
              <div className="absolute bottom-0 left-[-100vw] right-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15] pointer-events-none" style={{ maskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)', WebkitMaskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)' }} />
              {/* Bottom Line Intersections */}
              <div className="absolute bottom-0 left-0 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] -translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
              <div className="absolute bottom-0 right-0 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
              <Link href="/experience" className="relative group block mt-0">
                <div className="absolute -inset-[5px] border border-black/5 dark:border-white/5 rounded-[11px] pointer-events-none transition-colors duration-300 group-hover:border-black/10 dark:group-hover:border-white/10" />
                <div className="relative flex items-center gap-1.5 px-4 py-2 bg-zinc-50 hover:bg-zinc-100 dark:bg-[#09090b] dark:hover:bg-[#121214] text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 rounded-[6px] text-[13px] font-medium transition-all duration-300 border border-black/5 dark:border-white/5 shadow-sm shadow-black/20 dark:shadow-lg dark:shadow-black/80">
                  View All
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-300 transition-colors" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Projects */}
        <div id="projects" className="mt-0 flex flex-col relative z-10 scroll-mt-24">
          <div className="py-2 relative mt-1">
            <h2 className="text-[18px] font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Projects</h2>

            {/* Horizontal line below Projects heading */}
            <div className="absolute bottom-0 left-[-100vw] right-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15] pointer-events-none" style={{ maskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)', WebkitMaskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)' }} />
            {/* Intersections */}
            <div className="absolute bottom-0 -left-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] -translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
            <div className="absolute bottom-0 -right-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
            <div className="absolute bottom-0 left-1/2 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] -translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
          </div>

          {/* Grid Container */}
          <div className="relative pt-6 pb-12 px-4">
            {/* Center Vertical Line */}
            <div className="absolute top-0 bottom-6 left-1/2 w-0 border-r border-black/30 dark:border-white/[0.15] pointer-events-none -translate-x-1/2 hidden md:block" style={{ maskImage: 'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)', WebkitMaskImage: 'repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)' }} />

            <ProjectsGrid />

            {/* Bottom Horizontal Line */}
            <div className="absolute bottom-0 left-[-100vw] right-[-100vw] h-0 border-b border-black/30 dark:border-white/[0.15] pointer-events-none" style={{ maskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)', WebkitMaskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)' }} />
            {/* Intersections */}
            <div className="absolute bottom-0 -left-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] -translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
            <div className="absolute bottom-0 -right-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] translate-x-1/2 translate-y-1/2 pointer-events-none z-20" />
            {/* Center dot removed to prevent crossing the outline gap of the View All button */}
          </div>

          {/* View All Button */}
          <div className="flex justify-center -mt-[19px] pb-0 relative z-20">
            <Link href="/projects" className="relative group block">
              <div className="absolute -inset-[5px] border border-black/5 dark:border-white/5 rounded-[11px] pointer-events-none transition-colors duration-300 group-hover:border-black/10 dark:group-hover:border-white/10" />
              <div className="relative flex items-center gap-1.5 px-4 py-2 bg-zinc-50 hover:bg-zinc-100 dark:bg-[#09090b] dark:hover:bg-[#121214] text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 rounded-[6px] text-[13px] font-medium transition-all duration-300 border border-black/5 dark:border-white/5 shadow-sm shadow-black/20 dark:shadow-lg dark:shadow-black/80">
                View All
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-300 transition-colors" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </div>
            </Link>
          </div>
        </div>

        {/* Skills */}
        <div id="skills" className="mt-6 flex flex-col relative z-10 scroll-mt-24">
          {/* Top full-width line */}
          <div
            className="absolute top-0 left-[-100vw] right-[-100vw] h-0 border-t border-black/30 dark:border-white/[0.15] pointer-events-none"
            style={{
              maskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
              WebkitMaskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)'
            }}
          />
          {/* Top Line Intersections */}
          <div className="absolute top-0 -left-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />
          <div className="absolute top-0 -right-4 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />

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
              {skills.map((skill) => {
                const SkillIcon = skill.icon;

                return (
                  <div key={skill.name} className="grow flex items-center justify-center gap-2 px-3 py-1.5 bg-zinc-50 hover:bg-zinc-100 dark:bg-[#0a0a0a] dark:hover:bg-[#121214] border border-black/30 dark:border-white/[0.15] rounded-[6px] transition-colors duration-200 cursor-default">
                    <SkillIcon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-zinc-500 opacity-80" />
                    <span className="text-[13px] font-medium text-zinc-600 dark:text-zinc-400">{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Minimal Quote Section */}
        <div className="mt-2 flex flex-col items-center justify-center relative py-6">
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

        {/* Fading Grid Filler */}
        <div className="flex-grow w-[calc(100%+32px)] -mx-4 h-[300px] relative mt-4">
          {/* Top full-width line */}
          <div
            className="absolute top-0 left-[-100vw] right-[-100vw] h-0 border-t border-black/30 dark:border-white/[0.15] pointer-events-none z-10"
            style={{
              maskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)',
              WebkitMaskImage: 'repeating-linear-gradient(to right, black 0, black 1px, transparent 1px, transparent 6px)'
            }}
          />
          {/* Intersections */}
          <div className="absolute top-0 left-0 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />
          <div className="absolute top-0 right-0 w-[2px] h-[2px] bg-black/50 dark:bg-white/[0.25] translate-x-1/2 -translate-y-1/2 pointer-events-none z-20" />

          <FooterBackground />
        </div>

      </div>

    </div>
  );
}
