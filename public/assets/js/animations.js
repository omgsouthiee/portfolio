/* ============================================================
   OSAGIE UDUEBOR — motion & interaction layer
   Motion stack: GSAP + ScrollTrigger + Lenis. Lenis is MIT;
   GSAP/ScrollTrigger retain the GreenSock standard license (see notices).
   Progressive enhancement: if GSAP is missing or reduced motion
   is requested, content remains visible and fully usable.
   ============================================================ */
(function () {
  "use strict";

  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const finePointer = !!(window.matchMedia && window.matchMedia("(pointer: fine)").matches);
  const hasGSAP = () => typeof window.gsap !== "undefined";
  const hasScrollTrigger = () => typeof window.ScrollTrigger !== "undefined";
  let initialized = false;
  let revealTriggers = [];

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function revealFallback() {
    document.querySelectorAll(".reveal").forEach((el) => {
      el.classList.add("in");
      el.style.opacity = "";
      el.style.transform = "";
    });
  }

  function splitWords(el) {
    const text = el.textContent.trim();
    if (!text || el.querySelector(".word")) return;
    el.setAttribute("aria-label", text);
    el.innerHTML = text.split(/\s+/).map((word) =>
      `<span class="word" aria-hidden="true"><span>${escapeHTML(word)}</span></span>`
    ).join(" ");
  }

  const SiteAnim = {
    active: false,
    lenis: null,
    openingActive: false,
    openingTimeline: null,

    init() {
      if (initialized) { this.refresh(); return; }
      initialized = true;

      if (!hasGSAP() || reduceMotion) {
        revealFallback();
        return;
      }

      try {
        if (hasScrollTrigger()) window.gsap.registerPlugin(window.ScrollTrigger);
        this.active = true;
        document.body.classList.add("js-anim");

        this._smoothScroll();
        this._progress();
        this._nav();
        this._opening();
        this._hero();
        this._aurora();
        this._reveals();
        this._counters();
        this._parallax();
        this._skillBars();
        this._showcase();

        if (finePointer) {
          this._cursor();
          this._magnetic();
          this._tilt();
        }

        if (hasScrollTrigger()) {
          requestAnimationFrame(() => window.ScrollTrigger.refresh());
          window.addEventListener("load", () => window.ScrollTrigger.refresh(), { once: true });
          if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => window.ScrollTrigger.refresh()).catch(() => {});
          }
        }
      } catch (error) {
        // Never leave the site invisible because an enhancement failed.
        this.active = false;
        this.openingActive = false;
        document.querySelectorAll(".opening-sequence").forEach((el) => el.remove());
        document.body.classList.remove("js-anim");
        revealFallback();
        if (window.console && console.warn) console.warn("Motion enhancement skipped:", error);
      }
    },

    refresh() {
      if (!this.active) return;
      this._reveals();
      if (hasScrollTrigger()) window.ScrollTrigger.refresh();
    },

    _smoothScroll() {
      if (!finePointer || typeof window.Lenis === "undefined") return;
      const LenisConstructor = window.Lenis.default || window.Lenis;
      const lenis = new LenisConstructor({ duration: 1.05, smoothWheel: true, lerp: 0.1 });
      this.lenis = lenis;
      lenis.on("scroll", () => { if (hasScrollTrigger()) window.ScrollTrigger.update(); });
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    },

    _progress() {
      const bar = document.createElement("div");
      bar.className = "scroll-progress";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
      window.gsap.set(bar, { scaleX: 0, transformOrigin: "0 50%" });
      const update = () => {
        const root = document.documentElement;
        const max = root.scrollHeight - root.clientHeight;
        const progress = max > 0 ? root.scrollTop / max : 0;
        window.gsap.to(bar, { scaleX: progress, duration: 0.1, ease: "none", overwrite: true });
      };
      window.addEventListener("scroll", update, { passive: true });
      update();
    },

    _cursor() {
      const dot = document.createElement("div");
      const ring = document.createElement("div");
      dot.className = "cursor-dot";
      ring.className = "cursor-ring";
      dot.setAttribute("aria-hidden", "true");
      ring.setAttribute("aria-hidden", "true");
      document.body.appendChild(dot);
      document.body.appendChild(ring);
      window.gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
      const dotX = window.gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
      const dotY = window.gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
      const ringX = window.gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3" });
      const ringY = window.gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3" });
      window.addEventListener("mousemove", (event) => {
        dotX(event.clientX); dotY(event.clientY); ringX(event.clientX); ringY(event.clientY);
      }, { passive: true });
      const grow = () => window.gsap.to(ring, { scale: 1.8, borderColor: "#2E5E4E", duration: 0.25 });
      const shrink = () => window.gsap.to(ring, { scale: 1, borderColor: "rgba(27,27,26,.35)", duration: 0.25 });
      document.querySelectorAll("a, button, .card, input, textarea").forEach((el) => {
        el.addEventListener("mouseenter", grow);
        el.addEventListener("mouseleave", shrink);
      });
      document.addEventListener("mouseleave", () => window.gsap.to([dot, ring], { opacity: 0, duration: 0.2 }));
      document.addEventListener("mouseenter", () => window.gsap.to([dot, ring], { opacity: 1, duration: 0.2 }));
    },

    _opening() {
      if (document.body.getAttribute("data-page") !== "home" || this.openingActive) return;
      const overlay = document.createElement("div");
      overlay.className = "opening-sequence particle-intro";
      overlay.innerHTML = `<canvas aria-hidden="true"></canvas><button class="opening-skip" type="button" aria-label="Skip particle introduction">Skip</button>`;
      document.body.appendChild(overlay);
      const canvas = overlay.querySelector("canvas");
      const context = canvas.getContext("2d");
      if (!context) { overlay.remove(); return; }

      this.openingActive = true;
      let width = 0;
      let height = 0;
      let particles = [];
      let frameId = 0;
      let fade = null;
      let safety = 0;
      let finished = false;
      const started = performance.now();
      const center = () => ({ x: width / 2, y: height / 2 });
      const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

      const resize = () => {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        const count = Math.max(64, Math.min(180, Math.floor((width * height) / 9000)));
        const radius = Math.min(width, height) * 0.20;
        particles = Array.from({ length: count }, (_, index) => {
          const side = index % 4;
          const along = Math.random();
          const start = side === 0 ? { x: along * width, y: -24 }
            : side === 1 ? { x: width + 24, y: along * height }
            : side === 2 ? { x: along * width, y: height + 24 }
            : { x: -24, y: along * height };
          return {
            sx: start.x,
            sy: start.y,
            angle: (index / count) * Math.PI * 2 + Math.random() * 0.08,
            radius: radius * (0.88 + Math.random() * 0.24),
            delay: Math.random() * 0.32,
            size: 0.8 + Math.random() * 1.8,
            depth: 0.45 + Math.random() * 0.55,
            color: index % 7 === 0 ? "184,145,79" : index % 4 === 0 ? "46,94,78" : "246,243,238"
          };
        });
      };

      const position = (particle, time) => {
        const c = center();
        const local = clamp((time - particle.delay) / 1.2, 0, 1);
        const ease = 1 - Math.pow(1 - local, 3);
        const angle = particle.angle + time * 0.16;
        const targetX = c.x + Math.cos(angle) * particle.radius;
        const targetY = c.y + Math.sin(angle) * particle.radius * 0.72;
        let x = particle.sx + (targetX - particle.sx) * ease;
        let y = particle.sy + (targetY - particle.sy) * ease;
        const disperse = clamp((time - 1.65) / 0.9, 0, 1);
        const dx = x - c.x;
        const dy = y - c.y;
        const length = Math.sqrt(dx * dx + dy * dy) || 1;
        x += (dx / length) * disperse * 150 * particle.depth;
        y += (dy / length) * disperse * 110 * particle.depth;
        return { x, y, alpha: Math.min(1, local * 1.5) * (1 - disperse) };
      };

      const draw = (now) => {
        if (finished || !canvas.isConnected) return;
        const time = (now - started) / 1000;
        const c = center();
        context.clearRect(0, 0, width, height);
        context.fillStyle = "#151713";
        context.fillRect(0, 0, width, height);
        const glow = context.createRadialGradient(c.x, c.y, 0, c.x, c.y, Math.min(width, height) * 0.42);
        glow.addColorStop(0, "rgba(46,94,78,0.22)");
        glow.addColorStop(1, "rgba(21,23,19,0)");
        context.fillStyle = glow;
        context.fillRect(0, 0, width, height);

        const pulse = clamp((time - 0.9) / 0.25, 0, 1) * clamp((1.9 - time) / 0.6, 0, 1);
        if (pulse > 0) {
          const pulseGlow = context.createRadialGradient(c.x, c.y, 0, c.x, c.y, Math.min(width, height) * 0.28);
          pulseGlow.addColorStop(0, `rgba(184,145,79,${pulse * 0.13})`);
          pulseGlow.addColorStop(1, "rgba(184,145,79,0)");
          context.fillStyle = pulseGlow;
          context.fillRect(0, 0, width, height);
        }
        const wave = clamp((time - 1.1) / 1.1, 0, 1);
        if (wave > 0 && wave < 1 && particles.length) {
          context.beginPath();
          context.ellipse(c.x, c.y, particles[0].radius * (1 + wave * 0.75), particles[0].radius * 0.72 * (1 + wave * 0.75), 0, 0, Math.PI * 2);
          context.strokeStyle = `rgba(246,243,238,${(1 - wave) * 0.18})`;
          context.lineWidth = 1;
          context.stroke();
        }

        const ringAlpha = clamp((time - 0.85) / 0.45, 0, 1) * clamp((2.35 - time) / 0.7, 0, 1);
        if (ringAlpha > 0) {
          context.beginPath();
          context.ellipse(c.x, c.y, particles[0].radius, particles[0].radius * 0.72, 0, 0, Math.PI * 2);
          context.strokeStyle = `rgba(184,145,79,${ringAlpha * 0.28})`;
          context.lineWidth = 1;
          context.stroke();
        }

        particles.forEach((particle) => {
          const point = position(particle, time);
          const previous = position(particle, Math.max(0, time - 0.07));
          const alpha = point.alpha * particle.depth;
          if (alpha <= 0) return;
          context.beginPath();
          context.moveTo(previous.x, previous.y);
          context.lineTo(point.x, point.y);
          context.strokeStyle = `rgba(${particle.color},${alpha * 0.46})`;
          context.lineWidth = particle.size * 0.75;
          context.stroke();
          context.beginPath();
          context.arc(point.x, point.y, particle.size * 2.8, 0, Math.PI * 2);
          context.fillStyle = `rgba(${particle.color},${alpha * 0.08})`;
          context.fill();
          context.beginPath();
          context.arc(point.x, point.y, particle.size, 0, Math.PI * 2);
          context.fillStyle = `rgba(${particle.color},${alpha * 0.9})`;
          context.fill();
        });
        if (time < 2.8) frameId = requestAnimationFrame(draw);
      };

      const finish = () => {
        if (finished) return;
        finished = true;
        cancelAnimationFrame(frameId);
        window.clearTimeout(safety);
        window.removeEventListener("resize", resize);
        if (fade) fade.kill();
        overlay.remove();
        this.openingActive = false;
      };

      resize();
      window.addEventListener("resize", resize);
      window.gsap.fromTo(canvas, { scale: 1.045 }, { scale: 1, duration: 2.4, ease: "power2.out" });
      overlay.querySelector(".opening-skip").addEventListener("click", finish);
      frameId = requestAnimationFrame(draw);
      fade = window.gsap.to(overlay, { opacity: 0, duration: 0.65, delay: 2.0, ease: "power2.inOut", onComplete: finish });
      this.openingTimeline = fade;
      safety = window.setTimeout(finish, 4200);
    },

    _nav() {
      const nav = document.querySelector(".site-header");
      if (!nav) return;
      const update = () => nav.classList.toggle("scrolled", window.scrollY > 40);
      window.addEventListener("scroll", update, { passive: true });
      update();
    },

    _hero() {
      const hero = document.querySelector("main .hero, main .case-hero") || document.querySelector(".hero, .case-hero");
      if (!hero) return;
      const heading = hero.querySelector("h1");
      if (heading) splitWords(heading);

      let heroElements = hero.querySelectorAll(".reveal");
      if (!heroElements.length) heroElements = hero.querySelectorAll(".wrap > *");
      heroElements.forEach((el) => {
        el.classList.remove("reveal");
        el.classList.add("hero-el");
        el.removeAttribute("data-reveal-ready");
      });

      const words = heading ? heading.querySelectorAll(".word > span") : [];
      window.gsap.set(heroElements, { opacity: 0, y: 30 });
      window.gsap.set(words, { opacity: 0, y: 30 });
      const timeline = window.gsap.timeline({ delay: 0.8 });
      timeline.to(heroElements, { opacity: 1, y: 0, duration: 0.85, stagger: 0.1, ease: "power3.out" }, 0)
        .to(words, { opacity: 1, y: 0, duration: 0.85, stagger: 0.045, ease: "power3.out" }, 0.12);

      const portrait = hero.querySelector("img");
      if (portrait) {
        window.gsap.fromTo(portrait,
          { scale: 1.06, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.05, ease: "power3.out", delay: 0.55 }
        );
      }
      const visual = hero.querySelector(".visual-frame");
      if (visual) {
        window.gsap.fromTo(visual,
          { scale: 0.92, rotation: 2, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.65 }
        );
      }
      const cue = hero.querySelector(".scroll-cue");
      if (cue) window.gsap.to(cue, { y: 7, repeat: -1, yoyo: true, duration: 1.1, ease: "sine.inOut", delay: 1.6 });
    },

    _reveals() {
      if (!hasScrollTrigger()) {
        window.gsap.to(".reveal", { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: "power3.out" });
        return;
      }
      revealTriggers.forEach((trigger) => trigger.kill());
      revealTriggers = [];
      const elements = window.gsap.utils.toArray(".reveal");
      if (!elements.length) return;
      // Keep off-screen content visible in full-page previews and screenshots.
      // The entrance starts only when an element actually approaches the viewport.
      revealTriggers = window.ScrollTrigger.batch(elements, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => window.gsap.fromTo(batch,
          { opacity: 0, y: 48 },
          { opacity: 1, y: 0, duration: 0.95, stagger: 0.12, ease: "power3.out", overwrite: true }
        )
      });
    },

    _counters() {
      window.gsap.utils.toArray("[data-count]").forEach((el) => {
        const end = parseFloat(el.getAttribute("data-count")) || 0;
        const suffix = el.getAttribute("data-suffix") || "";
        const render = (value) => { el.textContent = Math.round(value) + suffix; };
        if (!hasScrollTrigger()) { render(end); return; }
        const object = { value: end };
        render(end);
        window.ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () => {
            object.value = 0;
            render(0);
            window.gsap.to(object, { value: end, duration: 1.35, ease: "power2.out", onUpdate: () => render(object.value) });
          }
        });
      });
    },

    _parallax() {
      if (!hasScrollTrigger()) return;
      window.gsap.utils.toArray("[data-parallax]").forEach((el) => {
        const amount = parseFloat(el.getAttribute("data-parallax")) || 40;
        window.gsap.to(el, {
          yPercent: amount,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest("section") || el,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      });
    },

    _magnetic() {
      window.gsap.utils.toArray(".btn").forEach((el) => {
        const strength = 0.28;
        el.addEventListener("mousemove", (event) => {
          const rect = el.getBoundingClientRect();
          const x = (event.clientX - rect.left - rect.width / 2) * strength;
          const y = (event.clientY - rect.top - rect.height / 2) * strength;
          window.gsap.to(el, { x, y, duration: 0.35, ease: "power3" });
        });
        el.addEventListener("mouseleave", () => window.gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1,0.4)" }));
      });
    },

    _tilt() {
      window.gsap.utils.toArray("[data-tilt]").forEach((el) => {
        const rotateX = window.gsap.quickTo(el, "rotationX", { duration: 0.35, ease: "power3" });
        const rotateY = window.gsap.quickTo(el, "rotationY", { duration: 0.35, ease: "power3" });
        window.gsap.set(el, { transformPerspective: 900, transformStyle: "preserve-3d" });
        el.addEventListener("mousemove", (event) => {
          const rect = el.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          rotateX(-y * 5);
          rotateY(x * 5);
        });
        el.addEventListener("mouseleave", () => { rotateX(0); rotateY(0); });
      });
    },

    _skillBars() {
      if (!hasScrollTrigger()) return;
      window.gsap.utils.toArray(".bar .fill").forEach((el) => {
        window.gsap.fromTo(el, { scaleX: 0 }, {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.out",
          transformOrigin: "0 50%",
          scrollTrigger: { trigger: el, start: "top 92%", once: true }
        });
      });
    },

    _showcase() {
      if (!hasScrollTrigger()) return;
      window.gsap.utils.toArray(".work-showcase .project-card").forEach((card, index) => {
        const artwork = card.querySelector(".preview svg");
        if (!artwork) return;
        window.gsap.fromTo(artwork,
          { xPercent: index % 2 ? 5 : -5, scale: 1.08 },
          {
            xPercent: 0,
            scale: 1,
            duration: 1.15,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 86%", once: true }
          }
        );
      });
    },

    _aurora() {
      const hero = document.querySelector("main .hero");
      if (!hero) return;
      if (window.HeroVisual && window.HeroVisual.init()) return;
      if (hero.querySelector(".aurora")) return;
      const canvas = document.createElement("canvas");
      canvas.className = "aurora";
      canvas.setAttribute("aria-hidden", "true");
      hero.prepend(canvas);
      hero.classList.add("has-aurora");
      const context = canvas.getContext("2d");
      if (!context) { canvas.remove(); return; }
      const colors = ["#2E5E4E", "#3B5A8A", "#B8914F", "#6B4A8A"];
      let width = 0;
      let height = 0;
      let blobs = [];
      const resize = () => {
        width = canvas.width = hero.offsetWidth;
        height = canvas.height = hero.offsetHeight;
        blobs = colors.map((color) => ({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 180 + Math.random() * 160,
          color,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25
        }));
      };
      resize();
      window.addEventListener("resize", resize);
      window.addEventListener("load", resize, { once: true });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(resize).catch(() => {});
      const frame = () => {
        context.clearRect(0, 0, width, height);
        context.globalCompositeOperation = "multiply";
        blobs.forEach((blob) => {
          blob.x += blob.vx; blob.y += blob.vy;
          if (blob.x < -blob.radius) blob.x = width + blob.radius;
          if (blob.x > width + blob.radius) blob.x = -blob.radius;
          if (blob.y < -blob.radius) blob.y = height + blob.radius;
          if (blob.y > height + blob.radius) blob.y = -blob.radius;
          const gradient = context.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, blob.radius);
          gradient.addColorStop(0, blob.color + "44");
          gradient.addColorStop(1, blob.color + "00");
          context.fillStyle = gradient;
          context.beginPath();
          context.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2);
          context.fill();
        });
        requestAnimationFrame(frame);
      };
      frame();
    }
  };

  window.SiteAnim = SiteAnim;
})();
