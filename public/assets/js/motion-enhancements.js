/* Site-wide Motion, NumberFlow, and bezier-easing enhancement.
   GSAP keeps the existing hero/cursor/tilt behavior; this layer owns
   scroll reveals, page entrances, small interactions, and numeric counters. */
(() => {
  "use strict";

  const motion = window.Motion;
  const motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  let reducedMotion = !!(motionQuery && motionQuery.matches);
  const bezierFactory = window.BezierEasing && (window.BezierEasing.default || window.BezierEasing);
  const curves = {
    out: [0.22, 1, 0.36, 1],
    inOut: [0.65, 0, 0.35, 1],
    hover: [0.2, 0.8, 0.2, 1]
  };

  function makeEase(points, fallback) {
    if (!bezierFactory) return fallback;
    try { return bezierFactory(...points); } catch (e) { return fallback; }
  }

  const easeOut = makeEase(curves.out, "easeOut");
  const easeInOut = makeEase(curves.inOut, "easeInOut");
  const easeHover = makeEase(curves.hover, "easeOut");
  const numberEaseOut = `cubic-bezier(${curves.out.join(", ")})`;
  const canAnimate = () => !!(motion && typeof motion.animate === "function" && !reducedMotion);
  const observedReveals = new WeakSet();
  const observedInteractions = new WeakSet();
  let pageEntered = false;
  let numberFlowReady = false;

  function revealFallback() {
    document.querySelectorAll(".reveal").forEach((el) => {
      el.classList.add("in");
      el.style.opacity = "";
      el.style.transform = "";
    });
  }

  function animatePage() {
    if (pageEntered || !canAnimate()) return;
    const content = document.getElementById("content");
    if (!content || !content.children.length) return;
    pageEntered = true;
    motion.animate(content, { opacity: [0, 1], y: [10, 0] }, {
      duration: 0.45,
      ease: easeOut
    });
  }

  function revealElements() {
    if (!canAnimate()) {
      if (reducedMotion) revealFallback();
      return;
    }
    if (typeof motion.inView !== "function") return;

    const elements = [...document.querySelectorAll(".reveal:not(.hero-el)")].filter((el) => !observedReveals.has(el));
    const groups = new Map();
    elements.forEach((el) => {
      observedReveals.add(el);
      const parent = el.parentElement || document.body;
      if (!groups.has(parent)) groups.set(parent, []);
      groups.get(parent).push(el);
    });

    groups.forEach((group) => {
      motion.inView(group[0], () => {
        motion.animate(group, { opacity: [0, 1], y: [24, 0] }, {
          duration: 0.72,
          ease: easeOut,
          delay: typeof motion.stagger === "function" ? motion.stagger(0.06) : 0
        });
      }, { amount: 0.12 });
    });
  }

  function bindInteractions() {
    if (!canAnimate()) return;
    document.querySelectorAll(".nav-links a, .chip, .project-modal-close").forEach((el) => {
      if (observedInteractions.has(el)) return;
      observedInteractions.add(el);
      el.addEventListener("pointerenter", () => {
        motion.animate(el, { y: -2 }, { duration: 0.18, ease: easeHover });
      });
      el.addEventListener("pointerleave", () => {
        motion.animate(el, { y: 0 }, { duration: 0.28, ease: easeInOut });
      });
    });
  }

  function animateModals() {
    document.querySelectorAll(".project-modal").forEach((modal) => {
      const panel = modal.querySelector(".project-modal-panel");
      if (!panel) return;
      if (modal.hidden) {
        panel.dataset.motionState = "closed";
        return;
      }
      if (panel.dataset.motionState === "open" || !canAnimate()) return;
      panel.dataset.motionState = "open";
      motion.animate(panel, { opacity: [0, 1], scale: [0.98, 1] }, {
        duration: 0.32,
        ease: easeOut
      });
    });
  }

  function initNumberFlows() {
    if (!numberFlowReady) return;
    document.querySelectorAll("[data-number-flow] number-flow").forEach((flow) => {
      if (flow.dataset.motionReady) return;
      flow.dataset.motionReady = "true";
      const host = flow.closest("[data-number-flow]");
      const target = Number(host && host.dataset.count) || 0;
      flow.format = { maximumFractionDigits: 0 };
      flow.transformTiming = { duration: 620, easing: numberEaseOut };
      flow.spinTiming = { duration: 620, easing: numberEaseOut };
      flow.opacityTiming = { duration: 280, easing: "ease-out" };
      flow.respectMotionPreference = true;
      flow.setAttribute("aria-label", String(target));

      if (reducedMotion) {
        flow.animated = false;
        flow.update(target);
        return;
      }

      // Hydrate with the real value so the final number remains available
      // before JavaScript, in search results, and without animation support.
      flow.update(target);
      if (!canAnimate() || typeof motion.inView !== "function") return;
      motion.inView(flow, () => {
        // Set zero without animating, then animate to the real value once.
        flow.animated = false;
        flow.update(0);
        flow.animated = true;
        flow.update(target);
      }, { amount: 0.4 });
    });
  }

  function scan() {
    animatePage();
    revealElements();
    bindInteractions();
    animateModals();
    initNumberFlows();
  }

  let scanFrame = 0;
  function scheduleScan() {
    cancelAnimationFrame(scanFrame);
    scanFrame = requestAnimationFrame(scan);
  }

  const content = document.getElementById("content") || document.body;
  if (content && "MutationObserver" in window) {
    const observer = new MutationObserver(scheduleScan);
    observer.observe(content, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
  }

  if (motionQuery && motionQuery.addEventListener) {
    motionQuery.addEventListener("change", (event) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        revealFallback();
        document.querySelectorAll("[data-number-flow] number-flow").forEach((flow) => {
          flow.animated = false;
          const host = flow.closest("[data-number-flow]");
          flow.update(Number(host && host.dataset.count) || 0);
        });
      }
      scheduleScan();
    });
  }

  // NumberFlow is a custom element; load its standalone browser module
  // progressively so a failure never prevents the other enhancements.
  import("./vendor/number-flow.mjs").then(() => {
    numberFlowReady = true;
    scan();
  }).catch((error) => {
    if (window.console && console.warn) console.warn("NumberFlow enhancement skipped:", error);
  });

  scan();
})();
