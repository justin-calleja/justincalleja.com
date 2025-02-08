import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
	/* config options here */
	pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
};

// https://nextjs.org/docs/app/building-your-application/configuring/mdx
const withMDX = createMDX({
	// Add markdown plugins here, as desired
});

export default withMDX(nextConfig);
