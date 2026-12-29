import { motion, useReducedMotion } from "motion/react";
import { easeHover, easeOut } from "../motion";

export default function ProjectCard({ project, index = 0, onOpen, dragHandleProps }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      className="project-card"
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={reducedMotion ? undefined : { y: -5 }}
      transition={{ duration: reducedMotion ? 0 : 0.55, ease: easeOut }}
    >
      <div className="project-card-top">
        <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
        <span className="status-pill">{project.status}</span>
        {dragHandleProps && (
          <button
            type="button"
            className="drag-handle"
            aria-label={`Reorder ${project.title}`}
            title="Drag to reorder"
            {...dragHandleProps}
          >
            <span aria-hidden="true">⠿</span>
          </button>
        )}
      </div>
      <div className="project-card-body">
        <div className="project-year">{project.year}</div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="tag-row">
          {project.tags.slice(0, 3).map((tag) => <span className="tag" key={tag}>{tag}</span>)}
        </div>
      </div>
      <div className="project-card-footer">
        <span>{project.categories.length} disciplines</span>
        <button type="button" className="text-link" onClick={() => onOpen(project)}>
          Open study <span aria-hidden="true">↗</span>
        </button>
      </div>
    </motion.article>
  );
}
