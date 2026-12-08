import type { MDXComponents } from "mdx/types";

// Required by @next/mdx in the App Router. Components listed here are used
// for every .md/.mdx file in the app.
const components: MDXComponents = {
  // Wraps each MDX page so @tailwindcss/typography styles headings, lists, code, etc.
  wrapper: ({ children }) => (
    <article className="prose dark:prose-invert max-w-none">{children}</article>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
