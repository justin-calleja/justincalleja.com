import { cache } from "react";
import { notFound } from "next/navigation";
import { getPost as getPostNotCached } from "@/lib/posts";

const getPost = cache(async (slug: string) => await getPostNotCached(slug));

// @ts-ignore
export async function generateMetadata({ params }) {
  const { slug } = await params;

  try {
    const { frontmatter } = await getPost(slug);
    return frontmatter;
  } catch (e) {}
}

// @ts-ignore
export default async function BlogPage({ params }) {
  const { slug } = await params;
  let post: Awaited<ReturnType<typeof getPost>>;

  try {
    post = await getPost(slug);
  } catch (e) {
    notFound();
  }

  return <article className="prose dark:prose-invert">{post.content}</article>;
}
