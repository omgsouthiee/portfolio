import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ParticleField from "./ParticleField";
import { easeOut } from "../motion";

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus?.();
    };
  }, [project.slug]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.25 }}
      onClick={onClose}
    >
      <motion.section
        className="project-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: reducedMotion ? 0 : 0.38, ease: easeOut }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-visual">
          <ParticleField bubble density={0.00012} />
          <div className="modal-visual-copy">
            <span className="eyebrow">Project study / {project.year}</span>
            <h2 id="project-modal-title">{project.title}</h2>
            <span className="status-pill">{project.status}</span>
          </div>
          <button ref={closeRef} type="button" className="modal-close" onClick={onClose} aria-label="Close project study">
            ×
          </button>
        </div>
        <div className="modal-content">
          <p className="modal-lede">{project.summary}</p>
          <div className="modal-meta">
            <span>{project.categories.join(" · ")}</span>
            <span>{project.tags.join(" · ")}</span>
          </div>
          <div className="modal-grid">
            <section><span className="eyebrow">The problem</span><p>{project.problem}</p></section>
            <section><span className="eyebrow">The vision</span><p>{project.vision}</p></section>
            <section><span className="eyebrow">Architecture</span><p>{project.architecture}</p></section>
            <section><span className="eyebrow">Current status</span><p>{project.statusNote}</p></section>
          </div>
          <div className="modal-columns">
            <section><span className="eyebrow">Capabilities</span><ul>{project.features.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section><span className="eyebrow">Stack / research</span><ul>{project.stack.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <section><span className="eyebrow">Next steps</span><ul>{project.roadmap.map((item) => <li key={item}>{item}</li>)}</ul></section>
          </div>
          {(project.links.live || project.links.repo) && (
            <div className="modal-links">
              {project.links.live && <a className="button-link" href={project.links.live} target="_blank" rel="noreferrer">View live project ↗</a>}
              {project.links.repo && <a className="button-link secondary" href={project.links.repo} target="_blank" rel="noreferrer">View repository ↗</a>}
            </div>
          )}
        </div>
      </motion.section>
    </motion.div>
  );
}

export default function ProjectModalHost({ project, onClose }) {
  return (
    <AnimatePresence>
      {project ? <ProjectModal key={project.slug} project={project} onClose={onClose} /> : null}
    </AnimatePresence>
  );
}
