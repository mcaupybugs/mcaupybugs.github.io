import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/header";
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
    <>
      <Header />
      <article className="wrap inner post">
        <Link className="more" href="/blog">All posts</Link>
        <h1 className="title">{post.title}</h1>
        <p className="post-date">{formatDate(post.date)}</p>
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
    </>
  );
}
