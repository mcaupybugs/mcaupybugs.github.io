import type { Metadata } from "next";
import { projects } from "@/lib/data";
import ProjectList from "@/components/project-list";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <>
      <h1 className="mb-10 text-2xl font-semibold tracking-tight sm:text-3xl">Projects</h1>
      <ProjectList items={projects} />
    </>
  );
}
