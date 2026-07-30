import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/content";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      data-cursor-hover
      className="group block overflow-hidden rounded-2xl bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-page">
        {post.image && (
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <div className="p-6">
        <span className="text-body-14 uppercase tracking-wide text-body">
          {post.category}
        </span>
        <h3 className="text-h4 mt-1 transition group-hover:text-accent">{post.title}</h3>
        <p className="text-body-16 mt-2 text-body">{post.paragraph}</p>
      </div>
    </Link>
  );
}
