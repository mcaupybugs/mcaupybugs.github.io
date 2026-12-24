import Link from "next/link";
import PostList from "@/components/post-list";
import Stage from "@/components/stage";
import Videos from "@/components/videos";
import Wall from "@/components/wall";
import { experience, projects } from "@/lib/data";
import { getPosts } from "@/lib/posts";

export default function Home() {
  return (
    <>
      <Stage />
      <Videos />

      <section className="wrap block work" id="work" aria-labelledby="work-title">
        <div className="work-about">
          <h2 className="title" id="work-title">Four years on Azure, now AI agents</h2>
          <p>
            I&apos;m a software engineer in Bengaluru. At Microsoft I built distributed systems for Azure: Container Apps,
            Logic Apps, and the platform that brings SaaS partners like Confluent, Elastic and MongoDB onto Azure.
          </p>
          <p>
            Now I build AI agents and the plumbing that keeps them reliable: MCP servers, Claude Code automations and
            memory layers, with tests and monitoring around them so they hold up in production.
          </p>
        </div>
        <ul className="jobs">
          {experience.map((job) => (
            <li key={job.company + job.role}>
              <h3 className="job-head">{job.company}, {job.role}<span>{job.period}</span></h3>
              <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap" aria-labelledby="more-title">
        <div className="block-head">
          <h2 className="title" id="more-title">More projects</h2>
          <Link className="more" href="/projects">All {projects.length} projects</Link>
        </div>
        <Wall items={projects.filter((project) => !project.featured)} />
      </section>

      <section className="wrap block" aria-labelledby="posts-title">
        <div className="block-head">
          <h2 className="title" id="posts-title">Writing</h2>
          <Link className="more" href="/blog">All posts</Link>
        </div>
        <PostList posts={getPosts().slice(0, 3)} />
      </section>
    </>
  );
}
