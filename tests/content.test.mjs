import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
const root = process.cwd();
test("documentation pages all have titles and content", () => {
  const docs = readdirSync(join(root,"src/content/docs")).filter(n=>n.endsWith(".mdx"));
  assert.equal(docs.length,6);
  for(const file of docs){const text=readFileSync(join(root,"src/content/docs",file),"utf8");assert.match(text,/^---\ntitle: /); assert.match(text,/\n# /);}
});
test("site does not advertise prebuilt packages or falsely claim GPU native renderer",()=>{
  const home=readFileSync(join(root,"src/app/page.tsx"),"utf8");
  assert.match(home,/not the renderer used by the native app/);
  const download=readFileSync(join(root,"src/app/download/page.tsx"),"utf8");
  assert.match(download,/No stable binary distribution/);
});
