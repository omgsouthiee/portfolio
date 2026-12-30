import { useEffect, useRef } from "react";
import { easeSlide } from "../motion";

const N = 2600, TAU = Math.PI * 2;
const rnd = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
const shapes = [
  (i) => { const y = 1 - (2 * i) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [Math.cos(a) * r, y, Math.sin(a) * r]; },
  (i) => { const t = (i / N) * TAU, q = 2 + Math.cos(3 * t); return [q * Math.cos(2 * t) / 2.8 + (rnd(i, 1) - .5) * .22, q * Math.sin(2 * t) / 2.8 + (rnd(i, 2) - .5) * .22, Math.sin(3 * t) / 2.2 + (rnd(i, 3) - .5) * .22]; },
  (i) => { const h = Math.sqrt(rnd(i, 4)), a = rnd(i, 5) * TAU, s = h * .95 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) * .75; return [Math.cos(a) * s, h * 1.8 - .9, Math.sin(a) * s]; },
];

export default function Sculpture({ shape }) {
  const ref = useRef(null), target = useRef(shape);
  target.current = shape;
  useEffect(() => {
    const c = ref.current, g = c.getContext("2d"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let from = shapes[0], to = shapes[0], shown = 0, start = -1e4, spin = 0, drag = null, frame, seen = true;
    let pts = Array.from({ length: N }, (_, i) => from(i));
    let origin = pts;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }); io.observe(c);
    const down = (e) => { drag = e.clientX; }, up = () => { drag = null; };
    const move = (e) => { if (drag !== null) { spin += (e.clientX - drag) * .008; drag = e.clientX; } };
    c.addEventListener("pointerdown", down); c.addEventListener("pointermove", move);
    addEventListener("pointerup", up); addEventListener("pointercancel", up);
    const draw = (now) => {
      frame = requestAnimationFrame(draw);
      if (!seen) return;
      const w = c.clientWidth, h = c.clientHeight, d = Math.min(devicePixelRatio, 2);
      if (c.width !== Math.round(w * d)) { c.width = w * d; c.height = h * d; }
      if (shown !== target.current) { shown = target.current; origin = pts; to = shapes[shown]; start = now; }
      const p = still ? 1 : Math.min(1, (now - start) / 1500);
      pts = origin.map((o, i) => {
        const k = easeSlide(Math.min(1, Math.max(0, p * 1.35 - rnd(i, 6) * .35))), b = to(i), s = Math.sin(k * Math.PI) * .5;
        return [0, 1, 2].map((n) => o[n] + (b[n] - o[n]) * k + (rnd(i, 7 + n) - .5) * s);
      });
      if (!still && drag === null) spin += .004;
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * .38, cos = Math.cos(spin), sin = Math.sin(spin);
      pts.forEach(([x, y, z], i) => {
        const X = x * cos - z * sin, Z = x * sin + z * cos, f = 3.2 / (3.2 + Z), light = 42 + (1 - Z) * 22 - y * 10;
        g.fillStyle = `hsl(212 30% ${light + rnd(i, 10) * 18}%)`;
        const size = (1.3 + rnd(i, 11) * 2.2) * f;
        g.fillRect(w / 2 + X * R * f, h / 2 + y * R * f, size, size);
      });
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); io.disconnect(); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} className="sculpture" aria-hidden="true" />;
}
