import { useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";

type SlingButtonProps = {
  onSend: () => void;
  children: string;
};

type Offset = { x: number; y: number };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function SlingButton({ onSend, children }: SlingButtonProps) {
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const origin = useRef<Offset | null>(null);
  const moved = useRef(false);
  const suppressClick = useRef(false);

  const reset = () => {
    origin.current = null;
    setDragging(false);
    setOffset({ x: 0, y: 0 });
  };

  const onPointerDown = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    origin.current = { x: event.clientX, y: event.clientY };
    moved.current = false;
    setDragging(true);
  };

  const onPointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (!origin.current) return;
    const dx = event.clientX - origin.current.x;
    const dy = event.clientY - origin.current.y;
    const distance = Math.hypot(dx, dy);
    moved.current ||= distance > 5;
    const rubber = (value: number) => (value * 0.55 * 132) / (132 + Math.abs(value) * 0.55);
    setOffset({ x: clamp(rubber(dx), -86, 86), y: clamp(rubber(dy), -86, 86) });
  };

  const onPointerUp = (event: PointerEvent<HTMLSpanElement>) => {
    if (!origin.current) return;
    const pulled = Math.hypot(event.clientX - origin.current.x, event.clientY - origin.current.y) >= 40;
    if (moved.current) {
      suppressClick.current = true;
      if (pulled) onSend();
    }
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Pointer capture may already have been released by the browser.
    }
    reset();
  };

  return (
    <button
      type="button"
      aria-label={children}
      onClick={() => {
        if (suppressClick.current) {
          suppressClick.current = false;
          return;
        }
        onSend();
      }}
      className="group inline-flex min-h-[52px] items-center gap-3 rounded-full bg-zinc-100 py-1.5 pl-1.5 pr-5 text-[15px] font-medium text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,.65),0_5px_16px_rgba(0,0,0,.18)] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
    >
      <span className="relative inline-flex size-10 shrink-0 items-center justify-center overflow-visible rounded-full bg-zinc-800 text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,.16),0_2px_6px_rgba(0,0,0,.28)]">
        <svg className="pointer-events-none absolute -inset-[110px] size-[260px] overflow-visible" viewBox="0 0 260 260" aria-hidden="true">
          {dragging && Math.hypot(offset.x, offset.y) > 2 && (
            <>
              <path
                d={`M130 130 Q${130 + offset.x * 0.45 - offset.y * 0.12} ${130 + offset.y * 0.45 + offset.x * 0.12} ${130 + offset.x} ${130 + offset.y}`}
                fill="none"
                stroke="#52525b"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d={`M130 130 Q${130 + offset.x * 0.45 - offset.y * 0.12} ${130 + offset.y * 0.45 + offset.x * 0.12} ${130 + offset.x} ${130 + offset.y}`}
                fill="none"
                stroke="#c4b5fd"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </>
          )}
        </svg>
        <span
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={reset}
          onLostPointerCapture={() => {
            if (origin.current) reset();
          }}
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px)`,
            transition: dragging ? "none" : "transform 420ms cubic-bezier(.23,1,.32,1)",
          }}
          className="relative z-10 flex size-10 touch-none cursor-grab items-center justify-center rounded-full bg-zinc-100 text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,.8),0_3px_8px_rgba(0,0,0,.24)] active:cursor-grabbing"
          aria-hidden="true"
        >
          <ArrowUpRight className="size-[18px]" strokeWidth={2} />
        </span>
      </span>
      <span>{children}</span>
    </button>
  );
}
