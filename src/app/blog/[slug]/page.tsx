import { notFound } from "next/navigation";
import { getPost } from "@/lib/posts";

// @ts-ignore
export async function generateMetadata({ params }) {
  try {
    const { frontmatter } = await getPost(params.slug);
    return frontmatter;
  } catch (e) {}
}

// @ts-ignore
export default async function BlogPage({ params }) {
  let post: Awaited<ReturnType<typeof getPost>>;

  try {
    post = await getPost(params.slug);
  } catch (e) {
    notFound();
  }

  return <article className="prose dark:prose-invert">{post.content}</article>;
}
