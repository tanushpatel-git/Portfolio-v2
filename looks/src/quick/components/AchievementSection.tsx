import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { ParticleLogo } from "./ParticleLogo";

const achievements = [
  {
    title: "PyPI.org member",
    description: "Built a Python library to help developers work on machine learning tasks.",
    image: "/achievement/python-mark.svg",
    accent: "#ffd343",
    glow: "rgba(55,118,171,.28)",
  },
  {
    title: "Member of 27 Open Source Organizations",
    description: "A member of more than 27 open source organizations on GitHub.",
    image: "/achievement/open-source-mark.svg",
    accent: "#c4b5fd",
    glow: "rgba(139,92,246,.24)",
  },
  {
    title: "VS Code Extension Developer",
    description: "Built GitHub Wizard, a VS Code extension for quickly finding and running common Git commands.",
    image: "/achievement/vscode-mark.svg",
    accent: "#42b5ff",
    glow: "rgba(0,122,204,.3)",
  },
];

const DISPLAY_DURATION = 4000;

export function AchievementSection() {
  const [active, setActive] = useState(0);
  const [selection, setSelection] = useState(0);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % achievements.length), DISPLAY_DURATION);
    return () => window.clearTimeout(timer);
  }, [active, visible, selection]);

  return (
    <section ref={sectionRef} id="achievements" className="order-3 relative isolate mt-10 scroll-mt-24 py-5 text-zinc-100 sm:py-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2"
        style={{ maskImage: "linear-gradient(to bottom, transparent, black 18%, black 78%, transparent)" }}
      >
        {achievements.map((item, index) => (
          <div key={item.title} className="absolute inset-0 transition-opacity duration-700" style={{
            background: `radial-gradient(ellipse at 76% 42%, ${item.glow}, transparent 65%)`,
            opacity: index === active ? 1 : 0,
          }} />
        ))}
        <div className="absolute inset-0 opacity-60" style={{ backgroundImage: "url('/achievement/stars.svg')" }} />
      </div>
      <div className="grid items-center gap-2 md:grid-cols-[1fr_1fr]">
        <div className="relative self-stretch pt-2 md:pt-0">
          <h2 className="text-[32px] font-semibold tracking-[-0.045em] sm:text-[48px]">Achievements</h2>
          <div className="mt-5 min-h-[76px] md:mt-12" aria-live="polite" aria-atomic="true">
            <h3 key={active} aria-label={achievements[active].title} className="max-w-[16ch] text-[24px] font-medium leading-tight tracking-[-0.035em] text-zinc-200 sm:text-[32px]">
              <span aria-hidden="true">
                {achievements[active].title.split(" ").map((word, wordIndex, words) => (
                  <Fragment key={`${word}-${wordIndex}`}>
                    <span className="inline-block whitespace-nowrap">
                      {Array.from(word).map((letter, letterIndex) => {
                        const offset = words.slice(0, wordIndex).reduce((sum, part) => sum + part.length + 1, 0) + letterIndex;
                        return <span key={letterIndex} className="achievement-display-letter" style={{ "--letter-index": offset } as CSSProperties}>{letter}</span>;
                      })}
                    </span>
                    {wordIndex < words.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </span>
            </h3>
          </div>
        </div>
        <div data-particle-stage className="h-[240px] sm:h-[310px] lg:h-[370px]" aria-hidden="true" />
      </div>
      <div className="mt-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3" aria-label="Select an achievement">
          {achievements.map((item, index) => (
            <button key={item.title} type="button" aria-pressed={active === index} onClick={() => { setActive(index); setSelection((value) => value + 1); }} className="group min-w-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300">
              <span className="mb-3 block h-1 overflow-hidden rounded-full bg-white/15">
                {active === index && <span key={`${selection}-${visible}`} className="achievement-progress block h-full w-full rounded-full" style={{ background: item.accent, animationDuration: `${DISPLAY_DURATION}ms`, animationPlayState: visible ? "running" : "paused" }} />}
              </span>
              <span className={`flex items-start gap-3 rounded-lg px-2 py-2 transition-colors ${active === index ? "bg-white/[0.07]" : "group-hover:bg-white/[0.04]"}`}>
                <span data-particle-anchor={index} className="block size-11 shrink-0 sm:size-14">
                  <img src={item.image} alt="" className="h-full w-full object-contain p-[9%]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={`block text-[13px] font-medium leading-tight sm:text-[16px] ${active === index ? "achievement-name-active" : ""}`}>{item.title}</span>
                  <span className="mt-1.5 block text-[12px] leading-relaxed text-zinc-400 sm:text-[14px]">{item.description}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <ParticleLogo sources={achievements.map((item) => item.image)} active={active} />
      <style>{`
        @keyframes achievement-progress-fill {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .achievement-progress {
          transform-origin: left;
          animation-name: achievement-progress-fill;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .achievement-progress { animation: none; }
        }
      `}</style>
    </section>
  );
}
