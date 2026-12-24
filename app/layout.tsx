import type { Metadata } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import "./globals.css";
import { projects, site, socials } from "@/lib/data";

// The width axis lets a project's name stretch when it is picked.
const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const description = "Vishal Yadav builds AI agents, desktop apps and games. Try them on the page.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description,
  openGraph: { title: site.name, description, url: site.url, images: ["/share.jpg"], type: "website" },
  twitter: { card: "summary_large_image" },
};

const first = { "--world-bg": projects[0].world.bg, "--world-ink": projects[0].world.ink } as React.CSSProperties;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${geistMono.variable} antialiased`} style={first} suppressHydrationWarning>
      <body className="font-sans">
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <h2>Have something you want built?</h2>
            <a className="footer-mail" href={site.links.email}>{site.links.email.replace("mailto:", "")}</a>
            <ul>
              {socials.filter((social) => social.label !== "Email").map((social) => (
                <li key={social.label}><a href={social.href} target="_blank" rel="noreferrer">{social.label}</a></li>
              ))}
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
