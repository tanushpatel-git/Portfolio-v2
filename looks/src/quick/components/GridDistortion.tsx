import { useEffect, useRef } from "react";

const vertexSource = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const fragmentSource = `#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform sampler2D uField;
uniform vec2 uGrid;
uniform vec2 uCover;
in vec2 vUv;
out vec4 outColor;
vec2 fieldAt(ivec2 cell) {
  return texelFetch(uField, clamp(cell, ivec2(0), ivec2(uGrid) - 1), 0).rg;
}
vec3 sampleImage(vec2 uv) {
  return texture(uImage, (uv - 0.5) * uCover + 0.5).rgb;
}
void main() {
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  vec2 shift = fieldAt(ivec2(floor(uv * uGrid)));
  float spread = 0.08;
  vec3 color = vec3(
    sampleImage(uv - shift * (1.0 + spread)).r,
    sampleImage(uv - shift).g,
    sampleImage(uv - shift * (1.0 - spread)).b
  );
  outColor = vec4(color, 1.0);
}`;

function compileShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

type Ripple = { x: number; y: number; start: number };

export function GridDistortion({ imageSrc, alt, className = "" }: { imageSrc: string; alt: string; className?: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = canvas.getContext("webgl2", { alpha: false, antialias: false });
    if (!context) return;
    const gl: WebGL2RenderingContext = context;
    const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    if (!vertex || !fragment || !program) {
      if (vertex) gl.deleteShader(vertex);
      if (fragment) gl.deleteShader(fragment);
      if (program) gl.deleteProgram(program);
      return;
    }
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "aPosition");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const imageTexture = gl.createTexture();
    const fieldTexture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, imageTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, fieldTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.uniform1i(gl.getUniformLocation(program, "uImage"), 0);
    gl.uniform1i(gl.getUniformLocation(program, "uField"), 1);
    const gridUniform = gl.getUniformLocation(program, "uGrid");
    const coverUniform = gl.getUniformLocation(program, "uCover");
    let width = 1, height = 1, cols = 36, rows = 1;
    let field = new Float32Array(0), output = new Float32Array(0);
    let raf = 0, last = 0, time = 0;
    let loaded = false, visible = false, alive = true;
    let pointer: { x: number; y: number } | null = null;
    let ripples: Ripple[] = [];
    let lastMove = -10;
    const wake = () => {
      if (!raf && alive && visible && loaded) raf = requestAnimationFrame(frame);
    };

    const resize = () => {
      width = Math.max(1, root.clientWidth);
      height = Math.max(1, root.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      cols = 36;
      rows = Math.max(1, Math.round(cols * height / width));
      field = new Float32Array(cols * rows * 2);
      output = new Float32Array(cols * rows * 2);
      gl.activeTexture(gl.TEXTURE1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, cols, rows, 0, gl.RG, gl.FLOAT, output);
      wake();
    };

    const brush = (x: number, y: number, dx: number, dy: number, weight: number) => {
      const radius = Math.max(1, width * 0.18);
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const ox = (col + 0.5) * width / cols - x;
          const oy = (row + 0.5) * height / rows - y;
          const distance = Math.hypot(ox, oy) / radius;
          if (distance >= 1) continue;
          const k = 0.15 * 18 * weight * (1 - distance * distance) ** 2;
          const i = (row * cols + col) * 2;
          const xShift = field[i] * width + dx * k;
          const yShift = field[i + 1] * height + dy * k;
          const length = Math.hypot(xShift, yShift);
          const limit = 0.16 * width;
          const scale = length ? limit * Math.tanh(length / limit) / length : 0;
          field[i] = xShift * scale / width;
          field[i + 1] = yShift * scale / height;
        }
      }
    };

    function frame(now: number) {
      raf = 0;
      if (!alive || !visible || !loaded) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      time += dt;
      const decay = Math.pow(0.96, dt * 60);
      for (let i = 0; i < field.length; i++) field[i] *= decay;
      // Gentle movement while the footer is visible.
      const wander = (t: number) => [
        width * (0.5 + 0.34 * Math.sin(t * 0.43) + 0.08 * Math.sin(t * 1.21 + 1.7)),
        height * (0.5 + 0.3 * Math.sin(t * 0.61 + 0.9) + 0.08 * Math.cos(t * 1.03 + 0.4))
      ];
      const [x, y] = wander(time);
      const [px, py] = wander(time - dt);
      brush(x, y, x - px, y - py, 0.18 * Math.min(1, Math.max(0, time - lastMove - 2.5)));
      output.set(field);
      ripples = ripples.filter(ripple => time - ripple.start < 1.6);
      for (const ripple of ripples) {
        const age = (time - ripple.start) / 1.6;
        const front = age * Math.hypot(width, height) * 0.75;
        const band = Math.max(width / cols, height / rows) * 1.2 + Math.hypot(width, height) * 0.03;
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const ox = (col + 0.5) * width / cols - ripple.x;
            const oy = (row + 0.5) * height / rows - ripple.y;
            const distance = Math.hypot(ox, oy);
            if (!distance) continue;
            const wave = Math.exp(-(((distance - front) / band) ** 2)) * (1 - age) ** 2 * width * 0.075;
            const i = (row * cols + col) * 2;
            output[i] += ox / distance * wave / width;
            output[i + 1] += oy / distance * wave / height;
          }
        }
      }
      gl.viewport(0, 0, canvas!.width, canvas!.height);
      gl.activeTexture(gl.TEXTURE1);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, cols, rows, gl.RG, gl.FLOAT, output);
      gl.uniform2f(gridUniform, cols, rows);
      gl.uniform2f(coverUniform, 1, 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas!.style.opacity = "1";
      wake();
    }

    const onMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const x = event.clientX - rect.left, y = event.clientY - rect.top;
      if (pointer) {
        brush(x, y, x - pointer.x, y - pointer.y, 1);
        lastMove = time;
      }
      pointer = { x, y };
      wake();
    };
    const onLeave = () => { pointer = null; };
    const onDown = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      ripples.push({ x: event.clientX - rect.left, y: event.clientY - rect.top, start: time });
      if (ripples.length > 4) ripples.shift();
      wake();
    };
    const onContextLost = () => {
      canvas.style.opacity = "0";
      visible = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const image = new window.Image();
    image.onload = () => {
      if (!alive) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, imageTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      // Start with the supplied effect's scattered grid, then let it settle.
      const reach = Math.min(width, height) * 0.12;
      for (let i = 0; i < field.length; i += 2) {
        field[i] = (Math.random() * 2 - 1) * reach / width;
        field[i + 1] = (Math.random() * 2 - 1) * reach / height;
      }
      loaded = true;
      wake();
    };
    image.src = imageSrc;
    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        last = 0;
        wake();
      } else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    resizeObserver.observe(root);
    visibilityObserver.observe(root);
    root.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onDown, { passive: true });
    canvas.addEventListener("webglcontextlost", onContextLost);
    resize();
    return () => {
      alive = false;
      image.onload = null;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.style.opacity = "0";
      gl.deleteTexture(imageTexture);
      gl.deleteTexture(fieldTexture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, [imageSrc]);

  return (
    <div ref={rootRef} className={`isolate w-full overflow-hidden bg-black ${className || "relative"}`}>
      <img src={imageSrc} alt={alt} className="absolute inset-0 h-full w-full object-fill" loading="lazy" decoding="async" />
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-0" />
    </div>
  );
}
