/* ============================================================
   Continuous monochrome particle system
   - A dense ambient field across every page
   - A living particle map in the home hero
   - An expandable, project-specific particle study on every card
   All artwork is generative and illustrative, not a fake screenshot.
   ============================================================ */
(function () {
  "use strict";

  const PARTICLE = "0,0,0";
  const INK = "0,0,0";
  const motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  let reducedMotion = !!(motionQuery && motionQuery.matches);
  const fields = new Set();
  const fieldByCanvas = new Map();
  let ambient = null;
  let eventsBound = false;
  let modal = null;
  let modalField = null;
  let lastFocus = null;

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[character]));
  }

  function closest(target, selector) {
    return target && typeof target.closest === "function" ? target.closest(selector) : null;
  }

  function canvasSize(canvas) {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, rect.width || canvas.clientWidth || 300);
    const height = Math.max(1, rect.height || canvas.clientHeight || 300);
    const pixelWidth = Math.round(width * ratio);
    const pixelHeight = Math.round(height * ratio);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { context, width, height };
  }

  class ParticleField {
    constructor(canvas, options) {
      this.canvas = canvas;
      this.options = options || {};
      this.context = null;
      this.width = 0;
      this.height = 0;
      this.particles = [];
      this.running = false;
      this.frameId = 0;
      this.visible = this.options.visible !== false;
      this.destroyed = false;
      this.pointer = { x: 0.5, y: 0.5 };
      this.onPointerMove = (event) => {
        const rect = this.canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        this.pointer.x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        this.pointer.y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
        if (reducedMotion) this.render(performance.now());
      };
      this.onPointerLeave = () => { this.pointer.x = 0.5; this.pointer.y = 0.5; };
      this.canvas.addEventListener("pointermove", this.onPointerMove, { passive: true });
      this.canvas.addEventListener("pointerleave", this.onPointerLeave, { passive: true });
      this.resize();
      if ("IntersectionObserver" in window) {
        this.observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            this.visible = entry.isIntersecting;
            if (this.visible) this.start();
            else this.stop();
          });
        }, { threshold: 0.05 });
        this.observer.observe(canvas);
      }
      fields.add(this);
      fieldByCanvas.set(canvas, this);
      this.start();
    }

    resize() {
      if (this.destroyed) return;
      const size = canvasSize(this.canvas);
      if (!size) return;
      this.context = size.context;
      this.width = size.width;
      this.height = size.height;
      const baseCount = this.options.count || 180;
      const density = this.width * this.height < 180000 ? 0.55 : 1;
      const count = Math.max(36, Math.min(460, Math.round(baseCount * density)));
      this.particles = Array.from({ length: count }, (_, index) => ({
        angle: (index / count) * Math.PI * 2 + Math.random() * 0.35,
        radius: Math.min(this.width, this.height) * (0.18 + Math.random() * 0.29),
        speed: (0.08 + Math.random() * 0.22) * (index % 2 ? 1 : -1),
        size: 0.55 + Math.random() * 1.65,
        alpha: 0.22 + Math.random() * 0.68,
        phase: Math.random() * Math.PI * 2,
        drift: 0.04 + Math.random() * 0.12
      }));
      if (reducedMotion) this.render(performance.now());
    }

    render(now) {
      if (!this.context || this.destroyed) return;
      const context = this.context;
      const time = reducedMotion ? 0 : now / 1000;
      const pointerX = reducedMotion ? 0 : (this.pointer.x - 0.5) * this.width * 0.035;
      const pointerY = reducedMotion ? 0 : (this.pointer.y - 0.5) * this.height * 0.035;
      const cx = this.width / 2 + pointerX;
      const cy = this.height / 2 + pointerY;
      const minSize = Math.min(this.width, this.height);
      context.clearRect(0, 0, this.width, this.height);

      const glow = context.createRadialGradient(cx, cy, 0, cx, cy, minSize * 0.55);
      glow.addColorStop(0, `rgba(${PARTICLE},0.12)`);
      glow.addColorStop(1, `rgba(${PARTICLE},0)`);
      context.fillStyle = glow;
      context.fillRect(0, 0, this.width, this.height);

      // Fine orbital guides keep the field structured rather than noisy.
      context.beginPath();
      context.ellipse(cx, cy, minSize * 0.31, minSize * 0.23, 0, 0, Math.PI * 2);
      context.strokeStyle = `rgba(${PARTICLE},0.18)`;
      context.lineWidth = 1;
      context.stroke();

      this.particles.forEach((particle) => {
        const angle = particle.angle + time * particle.speed;
        const radius = particle.radius * (1 + Math.sin(time * particle.drift + particle.phase) * 0.09);
        const x = cx + Math.cos(angle) * radius;
        const y = cy + Math.sin(angle) * radius * 0.78;
        const previousAngle = angle - 0.045 * particle.speed;
        const previousX = cx + Math.cos(previousAngle) * radius;
        const previousY = cy + Math.sin(previousAngle) * radius * 0.78;
        context.beginPath();
        context.moveTo(previousX, previousY);
        context.lineTo(x, y);
        context.strokeStyle = `rgba(${PARTICLE},${particle.alpha * 0.32})`;
        context.lineWidth = particle.size * 0.7;
        context.stroke();
        context.beginPath();
        context.arc(x, y, particle.size * 2.6, 0, Math.PI * 2);
        context.fillStyle = `rgba(${PARTICLE},${particle.alpha * 0.08})`;
        context.fill();
        context.beginPath();
        context.arc(x, y, particle.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(${PARTICLE},${particle.alpha})`;
        context.fill();
      });

      if (this.options.core) {
        const coreRadius = minSize * 0.105;
        // Clear the core so the white page shows through; the graphic itself
        // remains black rather than introducing a white filled shape.
        context.save();
        context.globalCompositeOperation = "destination-out";
        context.beginPath();
        context.arc(cx, cy, coreRadius, 0, Math.PI * 2);
        context.fillStyle = "#000000";
        context.fill();
        context.restore();
        context.beginPath();
        context.arc(cx, cy, coreRadius, 0, Math.PI * 2);
        context.strokeStyle = `rgba(${PARTICLE},0.72)`;
        context.lineWidth = 1.2;
        context.stroke();
        context.textAlign = "center";
        context.fillStyle = `rgba(${INK},0.92)`;
        context.font = `${Math.max(20, coreRadius * 0.72)}px Georgia, serif`;
        context.fillText("OU", cx, cy + coreRadius * 0.14);
      }
    }

    start() {
      if (this.running || this.destroyed || !this.visible || !this.context || reducedMotion || document.hidden) {
        if (reducedMotion && this.context && !this.destroyed) this.render(performance.now());
        return;
      }
      this.running = true;
      const loop = (now) => {
        if (!this.running || this.destroyed) return;
        this.render(now);
        if (!this.running || this.destroyed) return;
        this.frameId = requestAnimationFrame(loop);
      };
      this.frameId = requestAnimationFrame(loop);
    }

    stop() {
      this.running = false;
      cancelAnimationFrame(this.frameId);
      this.frameId = 0;
    }

    expand() {
      this.visible = true;
      this.resize();
      this.start();
    }

    destroy() {
      this.destroyed = true;
      this.stop();
      if (this.observer) this.observer.disconnect();
      this.canvas.removeEventListener("pointermove", this.onPointerMove);
      this.canvas.removeEventListener("pointerleave", this.onPointerLeave);
      fields.delete(this);
      if (fieldByCanvas.get(this.canvas) === this) fieldByCanvas.delete(this.canvas);
    }
  }

  function initAmbient() {
    if (ambient) return;
    const canvas = document.createElement("canvas");
    canvas.id = "ambient-particles";
    canvas.className = "ambient-particles";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);
    const context = canvas.getContext("2d");
    if (!context) { canvas.remove(); return; }

    let width = 0;
    let height = 0;
    let particles = [];
    let frameId = 0;
    let running = false;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      particles.forEach((particle, index) => {
        if (!reducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < -4) particle.x = width + 4;
          if (particle.x > width + 4) particle.x = -4;
          if (particle.y < -4) particle.y = height + 4;
          if (particle.y > height + 4) particle.y = -4;
        }
        if (index % 11 === 0) {
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(particle.x - particle.vx * 18, particle.y - particle.vy * 18);
          context.strokeStyle = `rgba(${PARTICLE},${particle.alpha * 0.22})`;
          context.lineWidth = 0.7;
          context.stroke();
        }
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(${PARTICLE},${particle.alpha})`;
        context.fill();
      });
    };

    const loop = () => {
      if (!running) return;
      draw();
      frameId = requestAnimationFrame(loop);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.max(180, Math.min(900, Math.floor((width * height) / 1800)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        size: 0.45 + Math.random() * 1.5,
        alpha: 0.12 + Math.random() * 0.48
      }));
      if (reducedMotion) draw();
    };

    const start = () => {
      if (running || reducedMotion || document.hidden) return;
      running = true;
      frameId = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frameId);
      frameId = 0;
    };

    ambient = { canvas, resize, start, stop, draw };
    resize();
    start();
  }

  function statusBadge(status) {
    if (typeof window.statusBadge === "function") return window.statusBadge(status);
    return `<span class="badge">${escapeHTML(status)}</span>`;
  }

  function tags(items) {
    if (typeof window.tagsHTML === "function") return window.tagsHTML(items || []);
    return (items || []).map((item) => `<span class="tag">${escapeHTML(item)}</span>`).join(" ");
  }

  function categoryLabels(project) {
    return (project.categories || []).map((key) =>
      typeof window.catLabel === "function" ? window.catLabel(key) : key.replace(/-/g, " ")
    ).join(" · ");
  }

  function projectLinks(project) {
    const links = project.links || {};
    return [
      links.repo ? `<a class="btn" href="${escapeHTML(links.repo)}" target="_blank" rel="noopener">Repository ↗</a>` : "",
      links.live ? `<a class="btn" href="${escapeHTML(links.live)}" target="_blank" rel="noopener">Live project ↗</a>` : ""
    ].filter(Boolean).join(" ");
  }

  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement("div");
    modal.className = "project-modal";
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
      <div class="project-modal-backdrop" data-close-project></div>
      <section class="project-modal-panel" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
        <button class="project-modal-close" type="button" data-close-project aria-label="Close project detail">Close ×</button>
        <div class="project-modal-visual">
          <canvas data-modal-particle aria-hidden="true"></canvas>
          <span>PARTICLE STUDY / LIVE</span>
        </div>
        <div class="project-modal-body" id="project-modal-body"></div>
      </section>`;
    document.body.appendChild(modal);
    modalField = new ParticleField(modal.querySelector("[data-modal-particle]"), {
      count: 360, core: true, visible: false
    });
    modalField.stop();
    return modal;
  }

  function openProject(slug) {
    const project = (window.PROJECTS || []).find((item) => item.slug === slug);
    if (!project) return;
    const element = ensureModal();
    lastFocus = document.activeElement;
    const body = element.querySelector("#project-modal-body");
    const features = project.features && project.features.length
      ? `<h3>Capabilities</h3><ul class="clean">${project.features.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>` : "";
    const research = project.research ? `<h3>Research</h3><p>${escapeHTML(project.research)}</p>` : "";
    const challenges = project.challenges ? `<h3>Engineering challenges</h3><p>${escapeHTML(project.challenges)}</p>` : "";
    const results = project.results && project.results.length
      ? `<h3>Milestones</h3><ul class="clean">${project.results.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>` : "";
    body.innerHTML = `
      <div class="eyebrow">${escapeHTML(categoryLabels(project))}</div>
      <h2 id="project-modal-title">${escapeHTML(project.title)}</h2>
      <div class="project-modal-status">${statusBadge(project.status)}${project.year ? ` <span class="faint">${escapeHTML(project.year)}</span>` : ""}</div>
      <p class="project-modal-summary">${escapeHTML(project.summary || "")}</p>
      ${project.problem ? `<h3>What it solves</h3><p>${escapeHTML(project.problem)}</p>` : ""}
      ${project.vision ? `<h3>Direction</h3><p>${escapeHTML(project.vision)}</p>` : ""}
      ${research}
      ${project.architecture ? `<h3>System</h3><p>${escapeHTML(project.architecture)}</p>` : ""}
      ${features}
      ${project.stack && project.stack.length ? `<h3>Technology</h3><div class="stack">${tags(project.stack)}</div>` : ""}
      ${challenges}
      ${results}
      ${project.statusNote ? `<div class="note">${escapeHTML(project.statusNote)}</div>` : ""}
      <div class="project-modal-actions">
        <a class="btn btn-accent" href="project.html?slug=${encodeURIComponent(project.slug)}">Open full case study →</a>
        ${projectLinks(project)}
      </div>`;
    element.hidden = false;
    element.setAttribute("aria-hidden", "false");
    element.classList.add("is-open");
    document.body.classList.add("modal-open");
    if (modalField) modalField.expand();
    const closeButton = element.querySelector(".project-modal-close");
    if (closeButton) closeButton.focus();
  }

  function closeProject() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (modalField) modalField.stop();
    if (lastFocus && lastFocus.isConnected && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function trapModalFocus(event) {
    if (!modal || modal.hidden || event.key !== "Tab") return;
    const focusable = Array.from(modal.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"))
      .filter((element) => element.getClientRects().length);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function syncVisibility() {
    if (ambient) {
      if (document.hidden) ambient.stop();
      else ambient.start();
    }
    fields.forEach((field) => {
      if (document.hidden) field.stop();
      else field.start();
    });
  }

  function syncMotionPreference(event) {
    reducedMotion = event.matches;
    if (ambient) {
      if (reducedMotion) { ambient.stop(); ambient.draw(); }
      else ambient.start();
    }
    fields.forEach((field) => {
      if (reducedMotion) { field.stop(); field.render(performance.now()); }
      else field.start();
    });
  }

  function bindEvents() {
    if (eventsBound) return;
    eventsBound = true;
    window.addEventListener("resize", () => {
      if (ambient) ambient.resize();
      fields.forEach((field) => field.resize());
    }, { passive: true });
    document.addEventListener("visibilitychange", syncVisibility);
    if (motionQuery) {
      if (typeof motionQuery.addEventListener === "function") motionQuery.addEventListener("change", syncMotionPreference);
      else if (typeof motionQuery.addListener === "function") motionQuery.addListener(syncMotionPreference);
    }
    document.addEventListener("click", (event) => {
      if (closest(event.target, "[data-close-project]")) {
        closeProject();
        return;
      }
      const card = closest(event.target, "[data-project-card]");
      if (card && !closest(event.target, "a, button, input, textarea, select")) {
        event.preventDefault();
        openProject(card.getAttribute("data-project-card"));
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeProject();
      trapModalFocus(event);
      const trigger = closest(event.target, "[data-project-open]");
      if (trigger && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        const card = closest(trigger, "[data-project-card]");
        if (card) openProject(card.getAttribute("data-project-card"));
      }
    });
  }

  function refresh() {
    const canvases = new Set(document.querySelectorAll("canvas[data-particle-bubble]"));
    fields.forEach((field) => {
      if (field === modalField) return;
      if (!canvases.has(field.canvas) || !field.canvas.isConnected) field.destroy();
    });
    canvases.forEach((canvas) => {
      if (fieldByCanvas.has(canvas)) {
        fieldByCanvas.get(canvas).resize();
        return;
      }
      const hero = canvas.getAttribute("data-particle-bubble") === "hero";
      new ParticleField(canvas, { count: hero ? 420 : 180, core: hero });
    });
  }

  function init() {
    initAmbient();
    refresh();
    bindEvents();
  }

  window.ParticleSystem = { init, refresh, openProject, closeProject };
})();
