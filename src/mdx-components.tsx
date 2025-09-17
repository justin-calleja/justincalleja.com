import type { MDXComponents } from "mdx/types";
import H1 from "./components/H1";

export function useMDXComponents(components: MDXComponents): MDXComponents {
    return {
        h1: (props: any) => <H1 {...props} />,
        ...components,
    };
}
