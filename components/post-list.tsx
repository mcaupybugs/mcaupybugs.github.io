import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="posts">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`}><strong>{post.title}</strong><span>{formatDate(post.date)}</span></Link>
        </li>
      ))}
    </ul>
  );
}
