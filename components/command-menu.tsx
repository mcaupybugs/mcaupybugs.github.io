"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { projects, site } from "@/lib/data";

type Item = { label: string; hint: string; run: () => void };

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const items: Item[] = useMemo(() => {
    const go = (href: string) => () => router.push(href);
    const ext = (href: string) => () => window.open(href, "_blank");
    return [
      { label: "Home", hint: "page", run: go("/") },
      { label: "Projects", hint: "page", run: go("/projects") },
      { label: "Blog", hint: "page", run: go("/blog") },
      ...projects.filter((p) => p.href).map((p) => ({ label: p.name, hint: "project", run: ext(p.href!) })),
      { label: "GitHub", hint: "link", run: ext(site.links.github) },
      { label: "LinkedIn", hint: "link", run: ext(site.links.linkedin) },
      { label: "X", hint: "link", run: ext(site.links.x) },
      { label: "Instagram", hint: "link", run: ext(site.links.instagram) },
      { label: "YouTube", hint: "link", run: ext(site.links.youtube) },
      { label: "YouTube (McaupyGrinds)", hint: "link", run: ext(site.links.youtubeGrinds) },
      { label: "Buy me a coffee", hint: "link", run: ext(site.links.coffee) },
      { label: "Email me", hint: "link", run: () => (window.location.href = site.links.email) },
    ];
  }, [router]);

  const filtered = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setQ("");
        setActive(0);
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  const choose = (i: Item) => {
    setOpen(false);
    i.run();
  };

  return (
    <>
      <button
        onClick={() => {
          setQ("");
          setActive(0);
          setOpen(true);
        }}
        className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted transition-colors hover:text-foreground"
        aria-label="Open command menu"
      >
        ⌘K
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/30 px-4 pt-[18vh] backdrop-blur-[2px]" onClick={() => setOpen(false)}>
          <div
            className="w-full max-w-md overflow-hidden rounded-xl border border-line bg-background shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <input
              ref={input}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)); }
                if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
                if (e.key === "Enter" && filtered[active]) choose(filtered[active]);
              }}
              placeholder="Search pages, projects, links…"
              className="w-full border-b border-line bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted"
            />
            <ul className="max-h-72 overflow-y-auto p-1.5 text-sm">
              {filtered.length === 0 && <li className="px-3 py-2 text-muted">No results</li>}
              {filtered.map((i, idx) => (
                <li key={i.label}>
                  <button
                    onMouseEnter={() => setActive(idx)}
                    onClick={() => choose(i)}
                    className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left ${idx === active ? "bg-line" : ""}`}
                  >
                    <span>{i.label}</span>
                    <span className="text-xs text-muted">{i.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
