import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getPost, getPosts } from "@/lib/posts";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return (
    <article className="max-w-2xl">
      <Link href="/blog" className="text-sm text-muted hover:text-foreground">← Blog</Link>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">{post.title}</h1>
      <p className="mt-2 font-mono text-xs text-muted">{formatDate(post.date)}</p>
      <div className="prose mt-8" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  );
}
