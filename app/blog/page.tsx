import type { Metadata } from "next";
import Header from "@/components/header";
import PostList from "@/components/post-list";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = { title: "Blog" };

export default function Blog() {
  return (
    <>
      <Header />
      <div className="wrap inner">
        <h1 className="title">Blog</h1>
        <PostList posts={getPosts()} />
      </div>
    </>
  );
}
