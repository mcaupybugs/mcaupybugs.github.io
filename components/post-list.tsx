import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {posts.map((p) => (
        <li key={p.slug}>
          <Link href={`/blog/${p.slug}`} className="group flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
            <span className="w-28 shrink-0 font-mono text-xs text-muted tabular-nums">{formatDate(p.date)}</span>
            <span className="underline-offset-4 group-hover:underline">{p.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
