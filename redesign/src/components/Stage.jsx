import { useEffect, useRef, useState } from "react";
import { createParticles } from "./particles";

const N = 40000, TAU = Math.PI * 2;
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
    const c = canvas.current, cloud = createParticles(c, N);
    if (!cloud) return undefined;
    const built = shapes.map((shape) => { const out = new Float32Array(N * 3); for (let i = 0; i < N; i++) out.set(shape(i), i * 3); return out; });
    let current = reduced ? built[0] : built[0].map((v) => v * (1 + Math.random() * 3));
    let shown = -1, t0 = 0, frame;
    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      if (c.getBoundingClientRect().bottom < 0) return;
      if (shown !== target.current) {
        shown = target.current; t0 = now;
        const next = built[shown % built.length];
        cloud.morph(current, next); current = next;
      }
      cloud.draw({
        time: reduced ? 0 : now / 1000, clock: reduced ? 9 : (now - t0) / 1000,
        angle: (reduced ? 0.5 : now / 5200) + spin.current,
        size: Math.min(c.clientWidth * 0.36, c.clientHeight * 0.24), finger: touch.current
      });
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
      <h1 key={slide.title}>{slide.logo && <img className="product-logo" src={slide.logo} alt="" />}{slide.title}</h1>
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
