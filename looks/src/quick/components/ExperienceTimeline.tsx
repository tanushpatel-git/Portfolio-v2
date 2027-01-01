import Image from "@/component/Image";
import { useEffect, useRef, useState } from "react";
import styles from "./ExperienceTimeline.module.css";

type TimelineItem = {
  label: string;
  shortLabel: string;
  dates: string;
  detail: string;
  experienceIndex: number;
  start: number;
  end: number;
  align: "start" | "end";
  icon: string;
  iconClassName?: string;
  barClassName: string;
};

// Begin at the first role so the durations use the full chart width.
const timelineItems: TimelineItem[] = [
  {
    label: "EmergX",
    shortLabel: "EmergX",
    dates: "Apr 2026 – Jun 2026",
    detail: "Full Stack Developer Intern",
    experienceIndex: 0,
    start: 73,
    end: 82,
    align: "end",
    icon: "/Experience-image/emergx.webp",
    barClassName:
      "border-[#0369a1] bg-[#0369a1] text-white hover:border-[#0284c7] hover:bg-[#0284c7]",
  },
  {
    label: "Bleep Education",
    shortLabel: "Bleep",
    dates: "Jan 2026 – Mar 2026",
    detail: "Intern",
    experienceIndex: 1,
    start: 59,
    end: 72,
    align: "start",
    icon: "/BleepImg.png",
    barClassName:
      "border-[#6d28d9] bg-[#6d28d9] text-white hover:border-[#7c3aed] hover:bg-[#7c3aed]",
  },
  {
    label: "Self-Taught Journey",
    shortLabel: "Self-taught",
    dates: "2025 – Present",
    detail: "Full Stack Developer",
    experienceIndex: 2,
    start: 0,
    end: 100,
    align: "start",
    icon: "/Experience-image/codeera.webp",
    barClassName:
      "border-[#047857] bg-[#047857] text-white hover:border-[#059669] hover:bg-[#059669]",
  },
];

type ExperienceTimelineProps = {
  onSelect: (experienceIndex: number) => void;
  showTitle?: boolean;
  activeIndex?: number;
};

const experienceColors = ["#0369a1", "#6d28d9", "#047857"];

export function ExperienceTimeline({ onSelect, showTitle = true, activeIndex }: ExperienceTimelineProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [localActiveIndex, setLocalActiveIndex] = useState(2);
  const selectedIndex = activeIndex ?? localActiveIndex;
  const selectedItem = timelineItems[selectedIndex] ?? timelineItems[0];
  const selectedPosition = Math.min(97, Math.max(3, selectedItem.start));
  const [isWalking, setIsWalking] = useState(false);
  const hasMounted = useRef(false);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    setIsWalking(true);
    const timer = window.setTimeout(() => setIsWalking(false), 900);
    return () => window.clearTimeout(timer);
  }, [selectedIndex]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    // Keep the timeline aligned to its left starting point on every screen size.
    scroller.scrollLeft = 0;
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = false;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      window.clearTimeout(timer);
      if (!visible) return;

      timer = window.setTimeout(() => {
        const nextIndex = (selectedIndex + 1) % timelineItems.length;
        setLocalActiveIndex(nextIndex);
        onSelect(nextIndex);
      }, 5000);
    }, { threshold: 0.25 });

    observer.observe(scroller);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [onSelect, selectedIndex]);

  return (
    <section
      aria-labelledby="experience-timeline-title"
      className="relative z-10 flex h-full flex-col px-4 pb-4 pt-4"
    >
      <div className="flex h-8 shrink-0 items-start justify-between gap-4">
        <div className="flex min-w-0 items-baseline gap-2">
          {showTitle && (
            <>
              <h2
                id="experience-timeline-title"
                className="truncate text-[15px] font-bold tracking-tight text-zinc-800 dark:text-zinc-100 sm:text-[16px]"
              >
                Career timeline
              </h2>
              <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-zinc-400 dark:text-zinc-600 sm:hidden">
                drag
              </span>
            </>
          )}
        </div>
        <span className="shrink-0 pt-0.5 font-mono text-[10px] font-medium tracking-[0.12em] text-zinc-500 dark:text-zinc-500 sm:text-[11px]">
          2025—PRESENT
        </span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-4 top-[156px] z-0 grid grid-rows-3 gap-1"
      >
        {timelineItems.map((item) => (
          <span
            key={`lane-${item.experienceIndex}`}
            className="border-t border-black/[0.08] dark:border-white/[0.065]"
          />
        ))}
        <span className="absolute inset-x-0 bottom-0 border-b border-black/[0.08] dark:border-white/[0.065]" />
      </div>

      <div
        ref={scrollerRef}
        dir="rtl"
        className="relative min-h-0 flex-1 overflow-x-auto overflow-y-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div dir="ltr" className="relative flex h-full w-full flex-col">
          <svg
            className={styles.creeperTrack}
            viewBox="0 0 600 180"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M30 145 H570" fill="none" stroke="#22c55e" strokeWidth="3" strokeDasharray="7 8" />
            <circle cx="30" cy="145" r="7" fill="#22c55e" />
            <circle cx="570" cy="145" r="7" fill="#22c55e" />
            <g
              className={styles.creeper}
              style={{ transform: `translateX(${(20 + ((selectedPosition - 3) / 94) * 440) / 6}%)` }}
            >
              <rect x="20" y="65" width="38" height="55" fill="#159b32" />
              <rect x="26" y="72" width="12" height="12" fill="#36d94d" />
              <rect x="42" y="88" width="12" height="12" fill="#087c27" />
              <rect x="13" y="22" width="52" height="48" fill="#25bd42" />
              <rect x="13" y="22" width="13" height="13" fill="#51e66a" />
              <rect x="39" y="22" width="13" height="13" fill="#159b32" />
              <rect x="23" y="37" width="12" height="12" fill="#063c19" />
              <rect x="44" y="37" width="12" height="12" fill="#063c19" />
              <rect x="35" y="49" width="10" height="13" fill="#063c19" />
              <rect x="27" y="54" width="8" height="8" fill="#063c19" />
              <rect x="45" y="54" width="8" height="8" fill="#063c19" />
              <g className={`${styles.creeperLegs} ${isWalking ? styles.walking : ""}`}>
                <rect x="18" y="118" width="17" height="22" fill="#087b27" />
                <rect x="43" y="118" width="17" height="22" fill="#087b27" />
              </g>
            </g>
          </svg>
          <div className="relative h-6 shrink-0 font-mono text-[9px] tracking-[0.08em] text-zinc-400 dark:text-zinc-600 sm:text-[10px]">
            <span className="absolute left-0">2025</span>
            <span className="absolute left-[59%] -translate-x-1/2">2026</span>
            <span className="absolute right-0 flex items-center gap-1 text-zinc-600 dark:text-zinc-400">
              <span className="size-1 rounded-full bg-orange-500" />
              NOW
            </span>
          </div>

          <div
            className="relative grid min-h-0 flex-1 grid-rows-3 gap-1"
            style={{
              backgroundImage:
                "linear-gradient(to right, transparent 24.5%, rgba(113,113,122,0.07) 24.5%, rgba(113,113,122,0.07) 25%, transparent 25%, transparent 49.5%, rgba(113,113,122,0.07) 49.5%, rgba(113,113,122,0.07) 50%, transparent 50%, transparent 74.5%, rgba(113,113,122,0.07) 74.5%, rgba(113,113,122,0.07) 75%, transparent 75%)",
            }}
          >
            {[5, 59].map((position) => (
              <span
                key={position}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 z-0 w-px border-l border-black/20 dark:border-white/[0.12]"
                style={{
                  left: `${position}%`,
                  maskImage:
                    "repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)",
                  WebkitMaskImage:
                    "repeating-linear-gradient(to bottom, black 0, black 1px, transparent 1px, transparent 6px)",
                }}
              />
            ))}

            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-20 w-px transition-[left,background-color] duration-700 ease-[cubic-bezier(.23,1,.32,1)]"
              style={{ left: `${selectedPosition}%`, backgroundColor: experienceColors[selectedIndex] ?? experienceColors[0] }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-20 w-px bg-orange-500/90"
            />

            {timelineItems.map((item) => (
              <div
                key={item.experienceIndex}
                className="relative"
              >
                <div
                  className={`${styles.item} absolute top-1/2 z-10 -translate-y-1/2`}
                  style={{ left: `${item.start}%`, right: `${100 - item.end}%` }}
                >
                  <button
                    type="button"
                    aria-label={`View ${item.label}`}
                    aria-describedby={`experience-timeline-tip-${item.experienceIndex}`}
                    onClick={() => {
                      setLocalActiveIndex(item.experienceIndex);
                      onSelect(item.experienceIndex);
                    }}
                    aria-pressed={selectedIndex === item.experienceIndex}
                    className={`${styles.bar} relative flex h-8 w-full cursor-pointer items-center overflow-hidden rounded-md border px-2 text-[10px] font-bold shadow-[0_3px_10px_rgba(0,0,0,0.18)] ring-1 ring-inset ring-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                      item.align === "end" ? "justify-end" : "justify-start"
                    } ${item.barClassName} ${selectedIndex === item.experienceIndex ? "ring-2 ring-white/80 shadow-[0_0_0_4px_rgba(196,181,253,.9)]" : ""}`}
                  >
                    <span className="relative z-10 flex min-w-max items-center gap-1.5">
                      <span
                        className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-black/10 bg-white shadow-sm dark:border-black/15 ${
                          item.experienceIndex === 0 ? "size-6 rounded-[6px] p-0.5" : "size-4 rounded-[4px]"
                        }`}
                      >
                        <Image
                          src={item.icon}
                          alt=""
                          aria-hidden="true"
                          width={16}
                          height={16}
                          sizes="16px"
                          quality={60}
                          className={`size-full object-contain ${item.experienceIndex === 0 ? "p-0.5" : "p-px"} ${item.iconClassName ?? ""}`}
                        />
                      </span>
                      <span className="whitespace-nowrap sm:hidden">{item.shortLabel}</span>
                      <span className="hidden whitespace-nowrap sm:inline">{item.label}</span>
                    </span>
                  </button>
                  <div
                    id={`experience-timeline-tip-${item.experienceIndex}`}
                    role="tooltip"
                    className={`${styles.tooltip} pointer-events-none absolute z-50 w-max max-w-56 rounded-md border border-zinc-200 bg-white/95 px-2.5 py-2 text-left shadow-[0_8px_20px_rgba(0,0,0,0.16)] backdrop-blur-sm dark:border-zinc-700 dark:bg-zinc-900/95 dark:shadow-[0_10px_24px_rgba(0,0,0,0.45)] ${
                      item.experienceIndex <= 3 ? "top-full mt-2" : "bottom-full mb-2"
                    } ${item.align === "end" ? "right-0" : "left-0"}`}
                  >
                    <p className="text-[11px] font-semibold leading-tight text-zinc-900 dark:text-zinc-100">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[10px] leading-snug text-zinc-600 dark:text-zinc-300">
                      {item.detail}
                    </p>
                    <p className="mt-1.5 border-t border-zinc-100 pt-1.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                      {item.dates}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="sr-only">
        Timeline spanning December 2024 to the present. Select a role to open its full details below.
      </p>
    </section>
  );
}
