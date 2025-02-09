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
	return await compileMDX({ source, options: { parseFrontmatter: true } });
};
