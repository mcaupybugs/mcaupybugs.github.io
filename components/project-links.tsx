import type { Project } from "@/lib/data";

export default function ProjectLinks({ project }: { project: Project }) {
  if (!project.live && !project.code) return null;
  return (
    <p className="project-links">
      {project.live && <a href={project.live} target="_blank" rel="noreferrer">Open {project.name}</a>}
      {project.code && <a href={project.code} target="_blank" rel="noreferrer" aria-label={`${project.name} source code`}>Source code</a>}
    </p>
  );
}
