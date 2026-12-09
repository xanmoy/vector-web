import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeShiki from "@shikijs/rehype";
import remarkGfm from "remark-gfm";
import { isValidElement, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { CopyButton } from "./copy-button";

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9 -]/g, "").trim().replace(/\s+/g, "-");
}

function plainText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plainText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return plainText(node.props.children);
  return "";
}

const components = {
  h2: ({ children, ...props }: ComponentPropsWithoutRef<"h2">) =>
    <h2 {...props} id={slugify(plainText(children))}>{children}</h2>,
  h3: ({ children, ...props }: ComponentPropsWithoutRef<"h3">) =>
    <h3 {...props} id={slugify(plainText(children))}>{children}</h3>,
  pre: ({ children, ...props }: ComponentPropsWithoutRef<"pre">) => {
    const text = plainText(children).trimEnd();
    return <div className="command-block highlighted-code">
      <div className="command-bar"><span className="mono tiny">CODE</span><CopyButton text={text} /></div>
      <pre {...props}>{children}</pre>
    </div>;
  },
};

export function MdxContent({ source }: { source: string }) {
  return <div className="prose"><MDXRemote source={source} options={{ mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [[rehypeShiki, { theme: "github-dark" }]],
  } }} components={components} /></div>;
}
