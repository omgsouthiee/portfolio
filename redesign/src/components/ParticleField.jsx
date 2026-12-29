import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Original particle field for the redesign. It is intentionally independent of
 * the legacy particle-system.js so the React app can own its lifecycle.
 */
export default function ParticleField({ className = "", density = 0.000045, bubble = false }) {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext("2d");
    if (!context) return undefined;
    const parent = canvas.parentElement;
    let width = 0;
    let height = 0;
    let frame = 0;
    let particles = [];
    let pointer = { x: -1000, y: -1000 };
    let lastTime = 0;

    const makeParticles = () => {
      const count = Math.max(bubble ? 34 : 24, Math.min(bubble ? 150 : 230, Math.floor(width * height * density)));
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (bubble ? 0.32 : 0.18),
        vy: (Math.random() - 0.5) * (bubble ? 0.32 : 0.18),
        radius: 0.45 + Math.random() * (bubble ? 1.8 : 1.25),
        alpha: 0.18 + Math.random() * 0.55,
        phase: index * 0.37,
      }));
    };

    const resize = () => {
      const bounds = parent?.getBoundingClientRect() || canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      makeParticles();
      if (reducedMotion) draw(0);
    };

    const draw = (time) => {
      context.clearRect(0, 0, width, height);
      if (bubble) {
        context.strokeStyle = "rgba(0,0,0,0.16)";
        context.lineWidth = 1;
        context.beginPath();
        context.arc(width / 2, height / 2, Math.min(width, height) * 0.28, 0, Math.PI * 2);
        context.stroke();
      }
      particles.forEach((particle) => {
        if (!reducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < -4) particle.x = width + 4;
          if (particle.x > width + 4) particle.x = -4;
          if (particle.y < -4) particle.y = height + 4;
          if (particle.y > height + 4) particle.y = -4;
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 110 && distance > 0) {
            particle.x += (dx / distance) * 0.22;
            particle.y += (dy / distance) * 0.22;
          }
        }
        const pulse = reducedMotion ? 1 : 0.82 + Math.sin(time * 0.001 + particle.phase) * 0.18;
        context.fillStyle = `rgba(0,0,0,${particle.alpha * pulse})`;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });
    };

    const tick = (time) => {
      if (time - lastTime > 32) {
        draw(time);
        lastTime = time;
      }
      frame = requestAnimationFrame(tick);
    };

    const onPointerMove = (event) => {
      const bounds = parent.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    };
    const onPointerLeave = () => { pointer = { x: -1000, y: -1000 }; };
    const observer = new ResizeObserver(resize);
    if (parent) observer.observe(parent);
    resize();
    parent?.addEventListener("pointermove", onPointerMove);
    parent?.addEventListener("pointerleave", onPointerLeave);
    if (!reducedMotion) frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [bubble, density, reducedMotion]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
