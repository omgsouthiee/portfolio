import { useEffect, useRef, useState } from "react";
import { easeSlide } from "../motion";

const N = 2400, TAU = Math.PI * 2;
const r = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
const shapes = [
  (i) => { const y = 1 - (2 * i) / N, a = i * 2.39996, s = Math.sqrt(1 - y * y); return [Math.cos(a) * s, y, Math.sin(a) * s]; },
  (i) => { if (i % 4 === 0) { const a = r(i, 1) * Math.PI; return [Math.cos(a) * 0.45, -0.45 - Math.sin(a) * 0.5, (r(i, 2) - 0.5) * 0.1]; }
    const p = [r(i, 3) * 2 - 1, r(i, 4) * 2 - 1, r(i, 5) * 2 - 1], f = i % 3; p[f] = p[f] > 0 ? 1 : -1; return [p[0] * 0.75, p[1] * 0.65 + 0.2, p[2] * 0.4]; },
  (i) => { const a = r(i, 1) * TAU, b = r(i, 2) * TAU, R = 0.82 + 0.25 * Math.cos(b); return [R * Math.cos(a), R * Math.sin(a), 0.25 * Math.sin(b)]; },
  (i) => { const t = i / N, a = t * TAU * 3 + (i % 2) * Math.PI, j = (r(i, 1) - 0.5) * 0.12; return [Math.cos(a) * 0.6 + j, t * 2.3 - 1.15, Math.sin(a) * 0.6 + j]; }
];

export default function Stage({ slides, reduced }) {
  const canvas = useRef(null), target = useRef(0), spin = useRef(0), start = useRef(null);
  const [index, setIndex] = useState(0), [load, setLoad] = useState(reduced ? 100 : 0);
  const go = (step) => setIndex((v) => { const n = (v + step + slides.length) % slides.length; target.current = n; return n; });

  useEffect(() => {
    if (load >= 100) return undefined;
    const id = setTimeout(() => setLoad((v) => Math.min(100, v + 4)), 36);
    return () => clearTimeout(id);
  }, [load]);

  useEffect(() => {
    const c = canvas.current, g = c.getContext("2d");
    const pts = Array.from({ length: N }, (_, i) => shapes[0](i).map((v) => v * (reduced ? 1 : 1 + r(i, 9) * 4)));
    let from = pts.map((p) => [...p]), shown = -1, t0 = 0, frame;
    const draw = (now) => {
      const d = Math.min(window.devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
      if (c.width !== w * d) { c.width = w * d; c.height = h * d; }
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
      if (shown !== target.current) { from = pts.map((p) => [...p]); shown = target.current; t0 = now; }
      const cx = w / 2, cy = h * 0.46, size = Math.min(w * 0.36, h * 0.24);
      g.strokeStyle = "rgba(150,180,220,.14)"; g.beginPath();
      for (let k = -6; k <= 6; k++) { g.moveTo(cx + k * 18, h * 0.66); g.lineTo(cx + k * 110, h); }
      for (let k = 0; k < 6; k++) { const y = h * 0.66 + (k * k * h) / 90; g.moveTo(0, y); g.lineTo(w, y); }
      g.stroke();
      const a = reduced ? 0.5 : now / 5200 + spin.current;
      for (let i = 0; i < N; i++) {
        const to = shapes[shown % shapes.length](i), p = pts[i];
        const t = reduced ? 1 : Math.max(0, Math.min(1, (now - t0 - r(i, 7) * 500) / 1100)), e = easeSlide(t), burst = Math.sin(Math.PI * t) * 0.35;
        for (let k = 0; k < 3; k++) p[k] = from[i][k] + (to[k] - from[i][k]) * e;
        const q = p.map((v, k) => v + (r(i, k + 11) - 0.5) * burst * 2);
        const x = q[0] * Math.cos(a) - q[2] * Math.sin(a), z = q[0] * Math.sin(a) + q[2] * Math.cos(a), s = 3.2 / (3.2 + z);
        g.fillStyle = `rgba(${190 + (i % 60)},${215 + (i % 40)},255,${Math.max(0.15, 0.6 - z * 0.4)})`;
        g.fillRect(cx + x * size * s, cy + q[1] * size * s, 1.7 * s, 1.7 * s);
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [reduced]);

  const slide = slides[index];
  return (
    <section className="stage" aria-label="Project showcase"
      onPointerDown={(e) => { start.current = e.clientX; }}
      onPointerUp={(e) => { const dx = e.clientX - start.current; if (Math.abs(dx) > 50) { spin.current += dx / 200; go(dx < 0 ? 1 : -1); } }}>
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
