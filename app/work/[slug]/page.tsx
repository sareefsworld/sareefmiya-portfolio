import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { workPosts } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return workPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = workPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Work" };

  return {
    title: post.title,
    description: post.paragraph,
    alternates: { canonical: `https://sareefmiya.com/work/${post.slug}` },
    openGraph: {
      title: `${post.title} — Sareef Miya`,
      description: post.paragraph,
      url: `https://sareefmiya.com/work/${post.slug}`,
      siteName: "Sareef Miya",
      type: "article",
      images: [{ url: post.image }],
    },
  };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = workPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="pt-[140px]">
      <div className="container-1200 pb-10">
        <Link
          href="/#work"
          data-cursor-hover
          className="group inline-flex items-center gap-1 text-body-14 text-body transition hover:text-ink"
        >
          <span className="transition-transform duration-300 group-hover:-translate-x-1">
            &larr;
          </span>
          Back to work
        </Link>
        <Reveal className="mt-4 flex flex-wrap items-baseline gap-4">
          <span className="text-body-14 text-body">{post.number}</span>
          <h1 className="text-display">{post.title}</h1>
        </Reveal>
        <p className="text-body-14 mt-2 uppercase tracking-wide text-body">
          {post.category}
        </p>
      </div>

      <Reveal delay={0.1} className="container-1200 pb-16">
        {post.beforeImage ? (
          <>
            <BeforeAfterSlider before={post.beforeImage} after={post.image} alt={post.title} />
            <p className="text-body-14 mt-3 text-body">
              Drag the handle to compare the early sketch with the final design.
            </p>
          </>
        ) : (
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-panel">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="1200px"
              className="object-cover"
            />
          </div>
        )}
      </Reveal>

      <div className="container-1200 pb-16 md:pb-24">
        <p className="text-body-20 max-w-2xl text-body">{post.paragraph}</p>
      </div>
    </div>
  );
}
