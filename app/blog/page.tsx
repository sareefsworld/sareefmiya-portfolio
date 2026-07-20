import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import BlogCard from "@/components/BlogCard";
import { blogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog — Sareef Miya",
  description: "Writing on content strategy, social growth, and design.",
};

export default function BlogPage() {
  return (
    <div className="pt-[140px]">
      <div className="container-1200 pb-14">
        <Reveal className="text-display">Blog</Reveal>
      </div>

      <div className="container-1200 pb-16 md:pb-24">
        {blogPosts.length === 0 ? (
          <Reveal delay={0.15} className="rounded-2xl border border-hairline bg-surface p-10 text-center">
            <p className="text-h4 mb-2">No posts published yet</p>
            <p className="text-body-16 mx-auto max-w-md text-body">
              Nothing real to show here yet — this page will list posts as
              soon as there&apos;s real writing to publish.
            </p>
          </Reveal>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
