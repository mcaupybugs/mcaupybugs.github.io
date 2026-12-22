import Link from "next/link";
import { experience, projects } from "@/lib/data";
import { getPosts } from "@/lib/posts";
import ProjectList from "@/components/project-list";
import PostList from "@/components/post-list";

function Section({ title, children, more }: { title: string; children: React.ReactNode; more?: { href: string; label: string } }) {
  return (
    <section className="mt-16">
      <div className="mb-6 flex items-baseline justify-between">
        <h2 className="text-sm font-medium text-muted">{title}</h2>
        {more && <Link href={more.href} className="text-sm text-muted hover:text-foreground">{more.label} →</Link>}
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  const posts = getPosts().slice(0, 3);
  return (
    <>
      <section>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Vishal Yadav</h1>
        <div className="mt-6 flex max-w-2xl flex-col gap-4 leading-relaxed sm:text-lg sm:leading-relaxed">
          <p>
            I&apos;m a software engineer in Bengaluru. I spent four years at Microsoft building distributed systems for
            Azure: Container Apps, Logic Apps, and the platform that brings SaaS partners like Confluent, Elastic and
            MongoDB onto Azure.
          </p>
          <p>
            Now I build AI agents and the plumbing that keeps them reliable: MCP servers, Claude Code automations and
            memory layers, with tests and monitoring around them so they hold up in production.
          </p>
          <p className="text-muted">
            Outside of that I make small games and short videos about what I&apos;m building. Press{" "}
            <kbd className="rounded border border-line px-1 font-mono text-xs">⌘K</kbd> to find your way around.
          </p>
        </div>
      </section>

      <Section title="Experience">
        <ul className="flex flex-col gap-8">
          {experience.map((j) => (
            <li key={j.company + j.role}>
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="font-medium">{j.company}</span>
                  <span className="text-muted"> · {j.role}</span>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted tabular-nums">{j.period}</span>
              </div>
              <ul className="mt-2 flex flex-col gap-1.5 text-sm leading-relaxed sm:text-[15px] text-muted">
                {j.points.map((pt) => (
                  <li key={pt} className="flex gap-2"><span aria-hidden>–</span><span>{pt}</span></li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Selected projects" more={{ href: "/projects", label: "All projects" }}>
        <ProjectList items={projects.filter((p) => p.featured)} />
      </Section>

      <Section title="Writing" more={{ href: "/blog", label: "All posts" }}>
        <PostList posts={posts} />
      </Section>
    </>
  );
}
