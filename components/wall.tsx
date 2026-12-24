"use client";

import { useEffect, useRef, useState } from "react";
import ProjectLinks from "@/components/project-links";
import Toy from "@/components/toys";
import type { Kind, Project } from "@/lib/data";

function Tile({ project }: { project: Project }) {
  const tile = useRef<HTMLLIElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!project.toy) return;
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    watcher.observe(tile.current!);
    return () => watcher.disconnect();
  }, [project]);

  const colours = { "--world-bg": project.world.bg, "--world-ink": project.world.ink } as React.CSSProperties;
  return (
    <li ref={tile} className={`tile ${project.toy ? "tile-toy" : ""}`} style={colours}>
      {project.toy && <div className="tile-stage"><Toy project={project} active={visible} /></div>}
      <div className="tile-text">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <p className="tile-facts">{project.year}, {project.tags.join(", ")}</p>
        <ProjectLinks project={project} />
      </div>
    </li>
  );
}

export default function Wall({ items, filters = false }: { items: Project[]; filters?: boolean }) {
  const [kind, setKind] = useState<Kind | "All">("All");
  const kinds: (Kind | "All")[] = ["All", ...new Set(items.map((item) => item.kind))];
  const shown = items.filter((item) => kind === "All" || item.kind === kind);
  return (
    <>
      {filters && (
        <div className="filters" role="group" aria-label="Show">
          {kinds.map((name) => (
            <button key={name} type="button" aria-pressed={name === kind} onClick={() => setKind(name)}>
              {name} <span>{name === "All" ? items.length : items.filter((item) => item.kind === name).length}</span>
            </button>
          ))}
        </div>
      )}
      <ul className="wall">{shown.map((project) => <Tile key={project.name} project={project} />)}</ul>
    </>
  );
}
