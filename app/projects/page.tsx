import type { Metadata } from "next";
import Header from "@/components/header";
import Wall from "@/components/wall";
import { projects } from "@/lib/data";

export const metadata: Metadata = { title: "Projects", description: "Everything Vishal Yadav has built, with small versions you can try." };

export default function Projects() {
  return (
    <>
      <Header />
      <div className="wrap inner">
        <h1 className="title">Projects</h1>
        <Wall items={projects} filters />
      </div>
    </>
  );
}
