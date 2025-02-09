import { getPost } from "@/lib/posts";
import fs from "node:fs";
import path from "node:path";

export default async function BlogPostsPage() {
  const files = fs.readdirSync(path.join(process.cwd(), "content"));

  const posts = await Promise.all(
    files.map(async (fileName) => {
      const { frontmatter } = await getPost(fileName);
      const slug = fileName.replace(".mdx", "");

      return {
        frontmatter,
        slug,
      };
    })
  );
  console.log(posts)

  return <h1>Recent Posts</h1>;
}
