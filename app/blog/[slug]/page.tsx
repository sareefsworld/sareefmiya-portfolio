import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  return { title: post ? `${post.title} — Sareef Miya` : "Blog — Sareef Miya" };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="container-1200 pb-16 pt-[140px] md:pb-24">
      <h1 className="text-display mb-6">{post.title}</h1>
      <p className="text-body-20 max-w-2xl text-body">{post.paragraph}</p>
    </div>
  );
}
