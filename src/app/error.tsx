"use client";
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {return <div className="not-found"><span className="eyebrow">Unexpected error</span><h1 className="page-title">Something went wrong.</h1><p className="muted">The page could not be displayed.</p><button className="btn btn-primary" onClick={reset}>Try again</button></div>}
