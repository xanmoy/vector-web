"use client";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
export function CopyCommand({ command, label }: { command: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() { try { await navigator.clipboard.writeText(command); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); } }
  return <div className="command-block"><div className="command-bar"><span className="mono tiny">{label || "TERMINAL / BASH"}</span><button onClick={copy} type="button" aria-label={copied ? "Copied" : "Copy command"}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? "Copied" : "Copy"}</button></div><pre><code>{command}</code></pre></div>;
}
