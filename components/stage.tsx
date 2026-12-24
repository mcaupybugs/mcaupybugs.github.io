"use client";

import { useEffect, useRef, useState } from "react";
import Header from "@/components/header";
import ProjectLinks from "@/components/project-links";
import Toy from "@/components/toys";
import { projects, site } from "@/lib/data";

const picks = projects.filter((project) => project.featured);

export default function Stage() {
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const section = useRef<HTMLElement>(null);
  const names = useRef<(HTMLButtonElement | null)[]>([]);
  const intent = useRef(0);
  const project = picks[at];

  // The footer and the text selection wear the picked project's colours too.
  useEffect(() => {
    document.documentElement.style.setProperty("--world-bg", project.world.bg);
    document.documentElement.style.setProperty("--world-ink", project.world.ink);
  }, [project]);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    watcher.observe(section.current!);
    return () => watcher.disconnect();
  }, []);

  const step = (event: React.KeyboardEvent) => {
    const by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!by) return;
    event.preventDefault();
    const next = (at + by + picks.length) % picks.length;
    setAt(next);
    names.current[next]?.focus();
  };

  return (
    <section ref={section} className="stage" aria-labelledby="hello">
      <Header />
      <div className="wrap stage-body">
        <div className="stage-text">
          <h1 id="hello">I’m Vishal. I build AI agents, desktop apps and games. Pick one and try it here.</h1>
          <div className="stage-names" role="tablist" aria-label="Projects" aria-orientation="vertical" onKeyDown={step}>
            {picks.map((pick, index) => (
              <button
                key={pick.name}
                ref={(element) => { names.current[index] = element; }}
                type="button"
                role="tab"
                id={`tab-${index}`}
                aria-selected={index === at}
                aria-controls="toy"
                tabIndex={index === at ? 0 : -1}
                onClick={() => setAt(index)}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse") return;
                  clearTimeout(intent.current);
                  intent.current = window.setTimeout(() => setAt(index), 110);
                }}
                onPointerLeave={() => clearTimeout(intent.current)}
              >
                {pick.name}
              </button>
            ))}
          </div>
          <div className="stage-about">
            <p>{project.description}</p>
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
      <div id="toy" className="stage-toy" role="tabpanel" aria-labelledby={`tab-${at}`}>
        <Toy key={project.name} project={project} active={visible && !paused} />
      </div>
      <div className="stage-foot">
        <span>{project.hint}</span>
        <button type="button" onClick={() => setPaused((is) => !is)}>{paused ? "Play" : "Pause"}</button>
      </div>
      <span className="sr-only">{site.location}</span>
    </section>
  );
}
