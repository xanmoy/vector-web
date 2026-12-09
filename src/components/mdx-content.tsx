import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import type { ReactNode } from "react";
function slugify(s:string) {return s.toLowerCase().replace(/[^a-z0-9 -]/g,"").trim().replace(/\s+/g,"-");}
function headingText(children:ReactNode):string {return typeof children === "string" ? children : Array.isArray(children) ? children.map(headingText).join("") : "";}
const components = {
 h2: ({children}: {children:ReactNode}) => <h2 id={slugify(headingText(children))}>{children}</h2>,
 h3: ({children}: {children:ReactNode}) => <h3 id={slugify(headingText(children))}>{children}</h3>,
 pre: ({children}: {children: ReactNode}) => {
   const element = children as {props?: {children?: ReactNode; className?: string}};
   const source = String(element?.props?.children ?? "").trimEnd();
   const lang = element?.props?.className?.replace("language-", "") ?? "text";
   return <div className="command-block"><div className="command-bar"><span className="mono tiny">{lang.toUpperCase()}</span></div><pre><code>{source}</code></pre></div>;
 },

};
export function MdxContent({ source }: {source:string}) {return <div className="prose"><MDXRemote source={source} options={{mdxOptions:{remarkPlugins:[remarkGfm]}}} components={components}/></div>}
