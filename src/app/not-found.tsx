import Link from "next/link";
export default function NotFound() {return <div className="not-found"><span className="eyebrow">404 / NOT FOUND</span><h1 className="page-title">Command not found.</h1><p className="muted">This page does not exist or has moved.</p><Link className="btn btn-primary" href="/">Return home →</Link></div>}
