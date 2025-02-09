import H1 from "@/components/H1";
import { getPosts } from "@/lib/posts";
import Link from "next/link";

export default async function BlogPostsPage() {
  const posts = await getPosts();

  return (
    <>
      <H1>Recent Posts</H1>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="text-2xl font-semibold text-gray-800 dark:text-gray-200"
            >
              {post.frontmatter.title}
            </Link>
            <div className="text-gray-400 text-sm mt-2">
              {post.frontmatter.date}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
