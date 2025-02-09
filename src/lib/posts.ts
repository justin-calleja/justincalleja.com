import { compileMDX } from "next-mdx-remote/rsc";
import fs from "node:fs";
import path from "node:path";

export const loadPost = (slug: string) => {
	const fileName = slug.endsWith(".mdx") ? slug : `${slug}.mdx`;

	return fs
		.readFileSync(path.join(process.cwd(), "content", fileName))
		.toString();
};

export const getPost = async (slug: string) => {
	const source = loadPost(slug);
	return await compileMDX<Record<string, string>>({
		source,
		options: { parseFrontmatter: true },
	});
};

export const getPosts = async () => {
	const files = fs.readdirSync(path.join(process.cwd(), "content"));

	return await Promise.all(
		files.map(async (fileName) => {
			const { frontmatter } = await getPost(fileName);
			const slug = fileName.replace(".mdx", "");

			return {
				frontmatter,
				slug,
			};
		}),
	);
};
