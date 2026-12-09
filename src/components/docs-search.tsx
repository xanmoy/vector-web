"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type SearchEntry = {slug: string; title: string; description: string; body: string};
export function DocsSearch({ index }: { index: SearchEntry[] }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        input.current?.focus();
      }
      if (event.key === "Escape" && document.activeElement === input.current) {
        setQuery("");
        input.current?.blur();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const term = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!term) return [];
    const words = term.split(/\s+/);
    return index.filter(item => {
      const text = `${item.title} ${item.description} ${item.body}`.toLowerCase();
      return words.every(word => text.includes(word));
    });
  }, [index, term]);

  return <div className="docs-search"><label className="search-field"><Search size={15} aria-hidden="true"/>
    <input ref={input} value={query} onChange={event => setQuery(event.target.value)}
      placeholder="Search documentation…" aria-label="Search documentation" aria-controls={term ? "docs-search-results" : undefined} />
    <kbd aria-hidden="true">Ctrl K</kbd>
  </label>
  {term && <div className="search-results" id="docs-search-results" >
    <p className="sr-only" role="status">{results.length} matching documents</p>
    {results.length ? results.map(result => <Link key={result.slug} href={`/docs/${result.slug}`} onClick={() => setQuery("")}>
      <strong>{result.title}</strong><span>{result.description}</span>
    </Link>) : <div style={{padding:12,fontSize:12}}>No matching documents.</div>}
  </div>}</div>;
}
