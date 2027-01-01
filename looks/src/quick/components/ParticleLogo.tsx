import { useEffect, useRef } from "react";

type Point = {
  x: number; y: number; color: string; phase: number; progress: number; from: number;
  ox: number; oy: number; oz: number; vx: number; vy: number; vz: number;
};
type Cloud = { points: Point[]; target: number; started: number };

function sampleLogo(image: HTMLImageElement): Point[] {
  const canvas = document.createElement("canvas");
  const side = 140;
  canvas.width = canvas.height = side;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  ctx.drawImage(image, 0, 0, side, side);
  const data = ctx.getImageData(0, 0, side, side).data;
  const pixels: Pick<Point, "x" | "y" | "color">[] = [];
  for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) {
    const i = (y * side + x) * 4;
    if (data[i + 3] < 100) continue;
    pixels.push({ x: (x + 0.5) / side - 0.5, y: (y + 0.5) / side - 0.5,
      color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})` });
  }
  if (!pixels.length) return [];
  return Array.from({ length: 3600 }, (_, i) => ({
    ...pixels[Math.floor(((i * 0.61803398875) % 1) * pixels.length)],
    phase: i * 2.399963,
    progress: 0,
    from: 0,
    ox: 0, oy: 0, oz: 0, vx: 0, vy: 0, vz: 0,
  })).sort((a, b) => a.x - b.x || a.y - b.y);
}

export function ParticleLogo({ sources, active }: { sources: string[]; active: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;
  const sourceKey = sources.join("|");

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !section || !ctx) return;
    const clouds: Cloud[] = sourceKey.split("|").map(() => ({ points: [], target: -1, started: 0 }));
    const images = sourceKey.split("|").map((src, index) => {
      const image = new Image();
      image.onload = () => {
        const points = sampleLogo(image);
        if (!points.length) return;
        clouds[index].points = points;
        clouds[index].target = -1;
        // The canvas now draws this logo at its anchor and in the display.
        const fallback = section.querySelector<HTMLImageElement>(`[data-particle-anchor="${index}"] img`);
        if (fallback) fallback.style.visibility = "hidden";
      };
      image.src = src;
      return image;
    });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stage = section.querySelector<HTMLElement>("[data-particle-stage]");
    const anchors = Array.from(section.querySelectorAll<HTMLElement>("[data-particle-anchor]"));
    let width = 0, height = 0, frame = 0, visible = true;
    let lastTime = 0;
    let pointer: { x: number; y: number } | null = null;
    let flowX = 0, flowY = 0;
    const movePointer = (event: PointerEvent) => {
      if (event.pointerType === "touch" || reduced.matches) return;
      const rect = section.getBoundingClientRect();
      const next = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      if (pointer) {
        flowX = Math.max(-18, Math.min(18, next.x - pointer.x));
        flowY = Math.max(-18, Math.min(18, next.y - pointer.y));
      }
      pointer = next;
    };
    const clearPointer = () => { pointer = null; flowX = flowY = 0; };
    stage?.addEventListener("pointermove", movePointer);
    stage?.addEventListener("pointerleave", clearPointer);
    stage?.addEventListener("pointercancel", clearPointer);
    let bounds: { x: number; y: number; size: number }[] = [];
    let destination = { x: 0, y: 0, size: 0 };

    const measure = () => {
      const base = section.getBoundingClientRect();
      if (!base.width || !base.height) return;
      width = base.width;
      height = base.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rectFor = (element: HTMLElement, isAnchor = false) => {
        const rect = element.getBoundingClientRect();
        return { x: rect.left - base.left + rect.width / 2, y: rect.top - base.top + rect.height / 2,
          size: Math.min(rect.width, rect.height) * (isAnchor ? 0.82 : 0.88) };
      };
      bounds = anchors.map((anchor) => rectFor(anchor, true));
      if (stage) destination = rectFor(stage);
    };
    const draw = (time: number) => {
      const dt = Math.min(0.033, Math.max(0.001, lastTime ? (time - lastTime) / 1000 : 0.016));
      lastTime = time;
      const flowDecay = Math.exp(-dt * 9);
      flowX *= flowDecay;
      flowY *= flowDecay;
      ctx.clearRect(0, 0, width, height);
      clouds.forEach((cloud, index) => {
        const target = index === activeRef.current ? 1 : 0;
        if (cloud.target !== target) {
          cloud.target = target;
          cloud.started = time;
          cloud.points.forEach((point) => { point.from = point.progress; });
        }
        const origin = bounds[index];
        if (!origin || !destination.size) return;
        cloud.points.forEach((point, particleIndex) => {
          // Each particle departs at its own time, sweeping across the logo.
          const order = particleIndex / Math.max(1, cloud.points.length - 1);
          const delay = (target ? order : 1 - order) * 1050;
          const duration = 720;
          const elapsed = Math.max(0, Math.min(1, (time - cloud.started - delay) / duration));
          const eased = elapsed * elapsed * (3 - 2 * elapsed);
          const t = reduced.matches ? target : point.from + (target - point.from) * eased;
          point.progress = t;
          const cx = origin.x + (destination.x - origin.x) * t;
          const cy = origin.y + (destination.y - origin.y) * t;
          const scale = origin.size + (destination.size - origin.size) * t;
          // A slight depth arc gives the journey perspective without hover distortion.
          const arc = reduced.matches ? 0 : Math.sin(t * Math.PI) * 18;
          const baseX = cx + point.x * scale;
          const baseY = cy + point.y * scale - arc;
          const depth = 0.5 + 0.5 * Math.sin(point.phase);
          let pushX = 0, pushY = 0, pushZ = 0, response = 1;
          if (pointer && !reduced.matches && target && t > 0.95) {
            const dx = baseX - pointer.x, dy = baseY - pointer.y;
            const distance = Math.hypot(dx, dy);
            const radius = Math.min(96, Math.max(38, destination.size * 0.29));
            if (distance < radius) {
              const u = distance / radius;
              // Smooth falloff lets nearby dots pass over more distant dots.
              const influence = Math.pow(1 - u * u * (3 - 2 * u), 1.5);
              response = 0.42 + 0.58 * influence;
              const angle = distance > 0.1 ? Math.atan2(dy, dx) : point.phase;
              const force = influence * (48 + depth * 14);
              const curl = Math.sin(point.phase) * influence * 8;
              pushX = Math.cos(angle) * force - Math.sin(angle) * curl + flowX * influence * 0.7;
              pushY = Math.sin(angle) * force + Math.cos(angle) * curl + flowY * influence * 0.7;
              pushZ = influence * (10 + depth * 32);
            }
          }
          // Spring each particle back to its sampled position after the pointer leaves.
          const stiffness = 160 * response * response;
          const damping = 20 * response;
          point.vx += ((pushX - point.ox) * stiffness - point.vx * damping) * dt;
          point.vy += ((pushY - point.oy) * stiffness - point.vy * damping) * dt;
          point.vz += ((pushZ - point.oz) * stiffness - point.vz * damping) * dt;
          point.ox += point.vx * dt;
          point.oy += point.vy * dt;
          point.oz += point.vz * dt;
          const perspective = 1 + point.oz / 150;
          const x = baseX + point.ox + point.x * point.oz * 0.35;
          const y = baseY + point.oy + point.y * point.oz * 0.35;
          ctx.globalAlpha = 0.78 + depth * 0.22;
          ctx.fillStyle = point.color;
          const size = Math.max(0.55, scale / 195) * (0.8 + depth * 0.4) * perspective;
          ctx.fillRect(x, y, size, size);
        });
      });
      ctx.globalAlpha = 1;
      if (visible) frame = requestAnimationFrame(draw);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    if (stage) observer.observe(stage);
    anchors.forEach((anchor) => observer.observe(anchor));
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (visible) frame = requestAnimationFrame(draw);
    });
    visibility.observe(section);
    measure();
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      stage?.removeEventListener("pointermove", movePointer);
      stage?.removeEventListener("pointerleave", clearPointer);
      stage?.removeEventListener("pointercancel", clearPointer);
      images.forEach((image) => { image.onload = null; });
      anchors.forEach((anchor) => {
        const fallback = anchor.querySelector("img");
        if (fallback) fallback.style.visibility = "";
      });
    };
  }, [sourceKey]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 h-full w-full" />;
}
