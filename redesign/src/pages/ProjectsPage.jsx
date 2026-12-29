import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import ProjectBoard from "../components/ProjectBoard";
import { data } from "../data";
import { easeOut } from "../motion";

export default function ProjectsPage({ initialCategory = "all", eyebrow = "Project index", title = "Selected work.", intro = "A working inventory of products, platforms, research, and experiments—with implementation status kept explicit." }) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const reducedMotion = useReducedMotion();
  const filtered = useMemo(() => data.projects.filter((project) => {
    const matchesCategory = category === "all" || project.categories.includes(category);
    const haystack = `${project.title} ${project.summary} ${project.tags.join(" ")}`.toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase());
  }), [category, query]);

  return (
    <main className="page projects-page">
      <section className="page-hero container">
        <motion.div initial={reducedMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.55, ease: easeOut }}>
          <span className="eyebrow">{eyebrow} / {String(filtered.length).padStart(2, "0")}</span>
          <h1>{title}</h1>
          <p>{intro}</p>
        </motion.div>
      </section>
      <section className="container projects-content">
        <div className="filters" aria-label="Project filters">
          <div className="filter-chips">
            <button type="button" className={category === "all" ? "chip active" : "chip"} aria-pressed={category === "all"} onClick={() => setCategory("all")}>All</button>
            {data.categories.map((item) => (
              <button type="button" key={item.key} className={category === item.key ? "chip active" : "chip"} aria-pressed={category === item.key} onClick={() => setCategory(item.key)}>{item.label}</button>
            ))}
          </div>
          <label className="search-field"><span className="sr-only">Search projects</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects…" type="search" /></label>
        </div>
        <ProjectBoard projects={filtered} />
      </section>
    </main>
  );
}
