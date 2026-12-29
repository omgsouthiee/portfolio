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
        this._hero();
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
      const grow = () => window.gsap.to(ring, { scale: 1.8, borderColor: "#000000", duration: 0.25 });
      const shrink = () => window.gsap.to(ring, { scale: 1, borderColor: "rgba(0,0,0,.55)", duration: 0.25 });
      document.querySelectorAll("a, button, .card, input, textarea").forEach((el) => {
        el.addEventListener("mouseenter", grow);
        el.addEventListener("mouseleave", shrink);
      });
      document.addEventListener("mouseleave", () => window.gsap.to([dot, ring], { opacity: 0, duration: 0.2 }));
      document.addEventListener("mouseenter", () => window.gsap.to([dot, ring], { opacity: 1, duration: 0.2 }));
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
      const timeline = window.gsap.timeline({ delay: 0.18 });
      timeline.to(heroElements, { opacity: 1, y: 0, duration: 0.85, stagger: 0.1, ease: "power3.out" }, 0)
        .to(words, { opacity: 1, y: 0, duration: 0.85, stagger: 0.045, ease: "power3.out" }, 0.12);

      const portrait = hero.querySelector("img");
      if (portrait) {
        window.gsap.fromTo(portrait,
          { scale: 1.06, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.05, ease: "power3.out", delay: 0.25 }
        );
      }
      const visual = hero.querySelector(".visual-frame");
      if (visual) {
        window.gsap.fromTo(visual,
          { scale: 0.92, rotation: 2, opacity: 0 },
          { scale: 1, rotation: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.3 }
        );
      }
      const cue = hero.querySelector(".scroll-cue");
      if (cue) window.gsap.to(cue, { y: 7, repeat: -1, yoyo: true, duration: 1.1, ease: "sine.inOut", delay: 0.8 });
    },

    _reveals() {
      // Motion owns scroll reveals when its browser build is available.
      if (window.Motion && typeof window.Motion.inView === "function") return;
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
      window.gsap.utils.toArray("[data-count]:not([data-number-flow])").forEach((el) => {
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
    }
  };

  window.SiteAnim = SiteAnim;
})();
