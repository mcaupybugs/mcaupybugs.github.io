import type { Metadata } from "next";
import { getPosts } from "@/lib/posts";
import PostList from "@/components/post-list";

export const metadata: Metadata = { title: "Blog" };

export default function Blog() {
  return (
    <>
      <h1 className="mb-10 text-2xl font-semibold tracking-tight sm:text-3xl">Blog</h1>
      <PostList posts={getPosts()} />
    </>
  );
}
