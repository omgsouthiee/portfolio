import { useCallback, useEffect, useMemo, useState } from "react";
import {
  DndContext,
  PointerSensor,
  TouchSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import ProjectCard from "./ProjectCard";
import ProjectModalHost from "./ProjectModal";

const STORAGE_KEY = "osagie-project-order-v1";

function applySavedOrder(projects) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return projects;
    const byId = new Map(projects.map((project) => [project.slug, project]));
    const ordered = saved.map((slug) => byId.get(slug)).filter(Boolean);
    const remaining = projects.filter((project) => !saved.includes(project.slug));
    return [...ordered, ...remaining];
  } catch {
    return projects;
  }
}

function SortableProjectCard({ project, index, onOpen, onReorder }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: project.slug });
  const onKeyDown = (event) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    event.stopPropagation();
    onReorder(project.slug, event.key === "ArrowDown" ? 1 : -1);
  };
  return (
    <div
      ref={setNodeRef}
      className={`sortable-project ${isDragging ? "is-dragging" : ""}`}
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      <ProjectCard
        project={project}
        index={index}
        onOpen={onOpen}
        dragHandleProps={{ ...attributes, ...listeners, onKeyDown, "aria-keyshortcuts": "ArrowUp ArrowDown" }}
      />
    </div>
  );
}

export default function ProjectBoard({ projects }) {
  const [items, setItems] = useState(() => applySavedOrder(projects));
  const [selected, setSelected] = useState(null);
  const [announcement, setAnnouncement] = useState("");
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 7 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 8 } }),
  );

  useEffect(() => {
    setItems(applySavedOrder(projects));
  }, [projects]);

  const orderedIds = useMemo(() => items.map((project) => project.slug), [items]);
  const closeModal = useCallback(() => setSelected(null), []);

  const commitOrder = (next, message) => {
    setItems(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next.map((project) => project.slug))); } catch { /* local saving is optional */ }
    setAnnouncement(message);
  };

  const handleDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return;
    const oldIndex = items.findIndex((project) => project.slug === active.id);
    const newIndex = items.findIndex((project) => project.slug === over.id);
    if (oldIndex < 0 || newIndex < 0) return;
    commitOrder(arrayMove(items, oldIndex, newIndex), `${active.id} moved to position ${newIndex + 1}. Order saved locally.`);
  };

  const reorderByKeyboard = (slug, direction) => {
    const oldIndex = items.findIndex((project) => project.slug === slug);
    const newIndex = oldIndex + direction;
    if (oldIndex < 0 || newIndex < 0 || newIndex >= items.length) {
      setAnnouncement(direction < 0 ? "Already at the first position." : "Already at the last position.");
      return;
    }
    commitOrder(arrayMove(items, oldIndex, newIndex), `${slug} moved to position ${newIndex + 1}. Order saved locally.`);
  };

  const resetOrder = () => {
    setItems(projects);
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* local saving is optional */ }
    setAnnouncement("Project order reset to the portfolio inventory.");
  };

  return (
    <div className="project-board">
      <div className="board-toolbar">
        <p><span className="eyebrow">Curated view</span> Drag the handle or use the arrow keys to set your own order. Your order is saved locally.</p>
        <button type="button" className="text-link" onClick={resetOrder}>Reset order</button>
      </div>
      <p className="sr-only" aria-live="polite">{announcement}</p>
      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <SortableContext items={orderedIds} strategy={rectSortingStrategy}>
          <div className="project-grid">
            {items.map((project, index) => (
              <SortableProjectCard key={project.slug} project={project} index={index} onOpen={setSelected} onReorder={reorderByKeyboard} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
      {items.length === 0 && <div className="empty-state">No projects match this filter.</div>}
      <ProjectModalHost project={selected} onClose={closeModal} />
    </div>
  );
}
