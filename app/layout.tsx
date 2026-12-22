import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { site, socials } from "@/lib/data";
import CommandMenu from "@/components/command-menu";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: "Software engineer building AI agents that hold up in production.",
};

const nav = [
  { href: "/", label: "home" },
  { href: "/projects", label: "projects" },
  { href: "/blog", label: "blog" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="font-sans">
        <div className="mx-auto max-w-4xl px-6 py-12 sm:py-20">
          <header className="mb-14 flex items-center justify-between text-sm">
            <nav className="flex gap-5">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="text-muted transition-colors hover:text-foreground">
                  {n.label}
                </Link>
              ))}
            </nav>
            <CommandMenu />
          </header>
          <main>{children}</main>
          <footer className="mt-20 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                {...(s.label === "email" ? {} : { target: "_blank", rel: "noreferrer" })}
                className="hover:text-foreground"
              >
                {s.label}
              </a>
            ))}
          </footer>
        </div>
      </body>
    </html>
  );
}
