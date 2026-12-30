import { useEffect, useRef, useState } from "react";
import { easeSlide } from "../motion";
import { createGel } from "./gel";

const N = 7000, TAU = Math.PI * 2;
const r = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
const shapes = [
  (i) => { const y = 1 - (2 * i) / N, a = i * 2.39996, s = Math.sqrt(1 - y * y); return [Math.cos(a) * s, y, Math.sin(a) * s]; },
  (i) => { if (i % 4 === 0) { const a = r(i, 1) * Math.PI; return [Math.cos(a) * 0.45, -0.45 - Math.sin(a) * 0.5, (r(i, 2) - 0.5) * 0.1]; }
    const p = [r(i, 3) * 2 - 1, r(i, 4) * 2 - 1, r(i, 5) * 2 - 1], f = i % 3; p[f] = p[f] > 0 ? 1 : -1; return [p[0] * 0.75, p[1] * 0.65 + 0.2, p[2] * 0.4]; },
  (i) => { const a = r(i, 1) * TAU, b = r(i, 2) * TAU, R = 0.82 + 0.25 * Math.cos(b); return [R * Math.cos(a), R * Math.sin(a), 0.25 * Math.sin(b)]; },
  (i) => { const t = i / N, a = t * TAU * 3 + (i % 2) * Math.PI, j = (r(i, 1) - 0.5) * 0.12; return [Math.cos(a) * 0.6 + j, t * 2.3 - 1.15, Math.sin(a) * 0.6 + j]; }
];

export default function Stage({ slides, reduced }) {
  const canvas = useRef(null), target = useRef(0), spin = useRef(0), start = useRef(null), touch = useRef(null);
  const [index, setIndex] = useState(0), [load, setLoad] = useState(reduced ? 100 : 0);
  const go = (step) => setIndex((v) => { const n = (v + step + slides.length) % slides.length; target.current = n; return n; });

  useEffect(() => {
    if (load >= 100) return undefined;
    const id = setTimeout(() => setLoad((v) => Math.min(100, v + 4)), 36);
    return () => clearTimeout(id);
  }, [load]);

  useEffect(() => {
    const c = canvas.current, draw = createGel(c);
    if (!draw) return undefined;
    const base = Array.from({ length: shapes.length }, (_, k) => Array.from({ length: N }, (__, i) => shapes[k](i)));
    const pts = base[0].map((p, i) => p.map((v) => v * (reduced ? 1 : 1 + r(i, 9) * 3)));
    const out = new Float32Array(N * 2);
    let from = pts.map((p) => [...p]), shown = -1, t0 = 0, frame;
    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      if (c.getBoundingClientRect().bottom < 0) return;
      if (shown !== target.current) { from = pts.map((p) => [...p]); shown = target.current; t0 = now; }
      const cw = c.clientWidth, ch = c.clientHeight, res = 0.8;
      const size = Math.min(cw * 0.34, ch * 0.23), cy = ch * 0.46;
      const time = reduced ? 0 : now / 1000, a = reduced ? 0.5 : time * 0.19 + spin.current;
      const cos = Math.cos(a), sin = Math.sin(a), shape = shown % shapes.length, wild = shape === 0 ? 1 : 0.4;
      const reach = [0, 1, 2].map((k) => { const u = time * (0.5 + k * 0.17) + k * 2.1; return [Math.cos(u), Math.sin(u * 1.3), Math.max(0, Math.sin(u * 1.9))]; });
      const finger = touch.current;
      for (let i = 0; i < N; i++) {
        const p = pts[i], to = base[shape][i];
        const t = reduced ? 1 : Math.max(0, Math.min(1, (now - t0 - r(i, 7) * 450) / 1100)), e = easeSlide(t);
        for (let k = 0; k < 3; k++) p[k] = from[i][k] + (to[k] - from[i][k]) * e;
        const wave = wild * (0.13 * Math.sin(3 * p[0] + time * 1.7) * Math.sin(3 * p[1] - time * 1.3) + 0.08 * Math.sin(5 * p[2] + time * 2.2));
        // Folds: bunch particles into moving ridges so the surface catches light.
        const fx = p[0] + 0.07 * Math.sin(11 * p[1] + time * 2), fy = p[1] + 0.07 * Math.sin(11 * p[2] - time * 1.6), fz = p[2] + 0.07 * Math.sin(11 * p[0] + time * 1.3);
        let x = (fx * cos - fz * sin) * (1 + wave), y = fy * (1 + wave);
        const z = fx * sin + fz * cos, len = Math.hypot(x, y, z) || 1;
        for (const [dx, dy, pulse] of reach) {
          const facing = Math.max(0, (x * dx + y * dy) / (len * Math.hypot(dx, dy)));
          const pull = facing ** 40 * pulse * wild * 0.75 * r(i, 13);
          x += x * pull; y += y * pull;
        }
        const s = 3.2 / (3.2 + z);
        let sx = cw / 2 + x * size * s, sy = cy + y * size * s;
        if (finger) {
          const near = Math.exp(-((sx - finger.x) ** 2 + (sy - finger.y) ** 2) / (size * size * 0.3)) * r(i, 15);
          sx += (finger.x - sx) * near; sy += (finger.y - sy) * near;
        }
        out[i * 2] = (sx / cw) * 2 - 1; out[i * 2 + 1] = 1 - (sy / ch) * 2;
      }
      draw(out, size * 0.14 * res, Math.round(cw * res), Math.round(ch * res));
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced]);

  const follow = (e) => { const box = canvas.current.getBoundingClientRect(); touch.current = { x: e.clientX - box.left, y: e.clientY - box.top }; };
  const release = () => { touch.current = null; };
  const slide = slides[index];
  return (
    <section className="stage" aria-label="Project showcase"
      onPointerDown={(e) => { start.current = e.clientX; follow(e); }}
      onPointerMove={follow} onPointerLeave={release} onPointerCancel={release}
      onPointerUp={(e) => { release(); const dx = e.clientX - start.current; if (Math.abs(dx) > 50) { spin.current += dx / 200; go(dx < 0 ? 1 : -1); } }}>
      <canvas ref={canvas} aria-hidden="true" style={{ width: "100%", height: "100%" }} />
      <h1 key={slide.title}>{slide.title}</h1>
      <div className="stage-foot">
        <p>{slide.text}</p>
        <div>
          <button type="button" onClick={() => go(-1)} aria-label="Previous">&laquo;</button>
          <span>{String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
          <button type="button" onClick={() => go(1)} aria-label="Next">&raquo;</button>
        </div>
      </div>
      {load < 100 && <div className="loader">{load}%<i style={{ width: `${load}%` }} /></div>}
    </section>
  );
}
