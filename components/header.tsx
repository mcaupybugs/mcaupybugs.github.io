import Link from "next/link";
import CommandMenu from "@/components/command-menu";
import { site } from "@/lib/data";

const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/#work", label: "Work" },
  { href: "/blog", label: "Blog" },
];

export default function Header() {
  return (
    <header className="wrap site-header">
      <Link href="/" className="site-name">{site.name}</Link>
      <nav aria-label="Main">
        {nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <Link href="/#videos" className="watch">
        <svg viewBox="0 0 10 12" aria-hidden><path d="M0 0v12l10-6z" /></svg>
        <span>Watch McaupyGrinds</span><span>Videos</span>
      </Link>
      <CommandMenu />
    </header>
  );
}
