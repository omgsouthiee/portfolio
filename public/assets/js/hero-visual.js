/* Original generative artwork for the portfolio hero.
   A living map of disciplines, drawn locally on canvas. No screenshot,
   no external asset, and no claim about a real product interface. */
(function () {
  "use strict";

  let activeCanvas = null;

  function init() {
    const canvas = document.querySelector("#system-visual");
    if (!canvas) return false;
    if (activeCanvas === canvas) return true;
    activeCanvas = canvas;

    const context = canvas.getContext("2d");
    if (!context) return true;

    const reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const started = performance.now();
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const specs = [
      { label: "WEB", angle: 0.1, speed: 0.12, radius: 1.18, color: "#B8914F" },
      { label: "AI", angle: 1.15, speed: -0.09, radius: 1.42, color: "#6B4A8A" },
      { label: "SAAS", angle: 2.15, speed: 0.08, radius: 1.18, color: "#2E5E4E" },
      { label: "HEALTH", angle: 3.15, speed: -0.11, radius: 1.42, color: "#B0552F" },
      { label: "RESEARCH", angle: 4.15, speed: 0.07, radius: 1.18, color: "#3B5A8A" },
      { label: "GAMES", angle: 5.15, speed: -0.1, radius: 1.42, color: "#B8914F" }
    ];
    let width = 0;
    let height = 0;
    let nodes = [];
    let particles = [];
    let frameId = 0;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      nodes = specs.map((spec) => Object.assign({}, spec));
      particles = Array.from({ length: 34 }, (_, index) => ({
        angle: index * 2.399 + Math.random() * 0.4,
        speed: 0.04 + (index % 5) * 0.012,
        radius: 0.62 + (index % 7) * 0.105,
        size: 0.7 + (index % 3) * 0.45,
        alpha: 0.18 + (index % 4) * 0.1
      }));
      if (reduced) draw(started);
    }

    function draw(now) {
      if (!canvas.isConnected) return;
      const time = reduced ? 0 : (now - started) / 1000;
      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      const cx = width / 2 + pointer.x * 9;
      const cy = height / 2 + pointer.y * 9;
      const base = Math.min(width, height) * 0.265;
      context.clearRect(0, 0, width, height);

      // A restrained pool of color behind the orbital drawing.
      const glow = context.createRadialGradient(cx, cy, 0, cx, cy, base * 1.9);
      glow.addColorStop(0, "rgba(46, 94, 78, 0.42)");
      glow.addColorStop(0.48, "rgba(46, 94, 78, 0.12)");
      glow.addColorStop(1, "rgba(23, 26, 22, 0)");
      context.fillStyle = glow;
      context.fillRect(0, 0, width, height);

      // Dashed orbital rings make the continuous motion legible.
      for (let index = 1; index <= 4; index += 1) {
        context.beginPath();
        context.arc(cx, cy, base * (0.48 + index * 0.23), 0, Math.PI * 2);
        context.strokeStyle = index % 2 ? "rgba(246,243,238,0.16)" : "rgba(184,145,79,0.22)";
        context.lineWidth = 1;
        context.setLineDash(index % 2 ? [2, 9] : [1, 13]);
        context.lineDashOffset = time * (index % 2 ? 8 : -6);
        context.stroke();
      }
      context.setLineDash([]);

      const positions = nodes.map((node, index) => {
        const angle = node.angle + time * node.speed;
        const radius = base * node.radius;
        const direction = index % 2 ? 1 : -1;
        return {
          node,
          x: cx + Math.cos(angle) * radius + pointer.x * 11 * direction,
          y: cy + Math.sin(angle) * radius + pointer.y * 11 * direction
        };
      });

      // Connections make this read as a system, not a collection of icons.
      positions.forEach((point, index) => {
        context.beginPath();
        context.moveTo(cx, cy);
        context.lineTo(point.x, point.y);
        context.strokeStyle = "rgba(246,243,238,0.13)";
        context.lineWidth = 1;
        context.stroke();
        const next = positions[(index + 1) % positions.length];
        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineTo(next.x, next.y);
        context.strokeStyle = "rgba(184,145,79,0.20)";
        context.stroke();
      });

      // Central monogram / system core.
      const coreRadius = base * 0.47;
      const core = context.createRadialGradient(cx - coreRadius * 0.3, cy - coreRadius * 0.35, 2, cx, cy, coreRadius);
      core.addColorStop(0, "#3D7560");
      core.addColorStop(0.55, "#214F3D");
      core.addColorStop(1, "#142B24");
      context.beginPath();
      context.arc(cx, cy, coreRadius, 0, Math.PI * 2);
      context.fillStyle = core;
      context.fill();
      context.strokeStyle = "rgba(246,243,238,0.42)";
      context.lineWidth = 1.2;
      context.stroke();
      context.beginPath();
      context.arc(cx, cy, coreRadius * 0.78, 0, Math.PI * 2);
      context.strokeStyle = "rgba(184,145,79,0.48)";
      context.setLineDash([2, 7]);
      context.lineDashOffset = -time * 10;
      context.stroke();
      context.setLineDash([]);
      context.textAlign = "center";
      context.fillStyle = "#F6F3EE";
      context.font = `${Math.max(28, coreRadius * 0.62)}px Georgia, serif`;
      context.fillText("OU", cx, cy + coreRadius * 0.12);
      context.fillStyle = "rgba(246,243,238,0.62)";
      context.font = `${Math.max(8, coreRadius * 0.12)}px monospace`;
      context.fillText("SYSTEMS", cx, cy + coreRadius * 0.42);

      // Orbiting particles add depth without becoming a neon effect.
      particles.forEach((particle) => {
        const angle = particle.angle + time * particle.speed;
        const radius = base * particle.radius;
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius;
        context.beginPath();
        context.arc(x, y, particle.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(246,243,238,${particle.alpha})`;
        context.fill();
      });

      positions.forEach((point) => {
        context.beginPath();
        context.arc(point.x, point.y, 9, 0, Math.PI * 2);
        context.fillStyle = "rgba(23,26,22,0.88)";
        context.fill();
        context.strokeStyle = point.node.color;
        context.lineWidth = 1.5;
        context.stroke();
        context.beginPath();
        context.arc(point.x, point.y, 3.2, 0, Math.PI * 2);
        context.fillStyle = point.node.color;
        context.fill();
        if (width >= 360) {
          context.textAlign = "left";
          context.fillStyle = "rgba(246,243,238,0.78)";
          context.font = "10px monospace";
          context.fillText(point.node.label, point.x + 13, point.y - 12);
        }
      });

      if (!reduced) frameId = requestAnimationFrame(draw);
    }

    function onPointerMove(event) {
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    }
    function onPointerLeave() {
      pointer.targetX = 0;
      pointer.targetY = 0;
    }

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    if (!reduced) frameId = requestAnimationFrame(draw);

    // Stop the loop if the home view is replaced during navigation.
    window.addEventListener("beforeunload", () => cancelAnimationFrame(frameId), { once: true });
    return true;
  }

  window.HeroVisual = { init };
})();
