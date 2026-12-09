"use client";
import { useState } from "react";
import { TerminalSquare } from "lucide-react";
const sessions = [
  { label: "Data Engineering", location: "~/pipelines", lines: [
    ["cmd", "python pipeline.py --validate"], ["plain", "[extract] 12,480 source records"], ["plain", "[transform] schema: valid · null checks: pass"], ["success", "[validate] 12,480 / 12,480 rows reconciled"], ["muted", "Completed without errors in 2.41s"], ["cmd", "clickhouse-client --query 'SELECT count() FROM events'"], ["plain", "12480"],
  ] },
  { label: "DevOps", location: "~/infra", lines: [
    ["cmd", "kubectl get pods -n production"], ["muted", "NAME                       READY   STATUS    RESTARTS"], ["plain", "api-7f8b5d4c9c-2h9kw       1/1     Running   0"], ["plain", "worker-6c49bbd4fc-9j8zv    1/1     Running   0"], ["cmd", "docker compose ps"], ["muted", "NAME         SERVICE       STATUS"], ["success", "local-db     postgres      Up (healthy)"],
  ] },
  { label: "Development", location: "~/vector", lines: [
    ["cmd", "git status --short"], ["plain", " M native/main.c"], ["cmd", "meson compile -C build-native"], ["muted", "ninja: Entering directory `build-native'"], ["plain", "[1/2] Compiling C object vector.p/main.c.o"], ["success", "[2/2] Linking target vector"], ["cmd", "git diff --stat"], ["plain", " native/main.c | 8 +++++---"],
  ] },
  { label: "Remote Sessions", location: "~", lines: [
    ["cmd", "ssh engineer@server"], ["muted", "Last login: Wed Dec 9 from 10.0.0.24"], ["plain", "Linux worker-02 6.12.0 x86_64"], ["cmd", "uptime"], ["plain", " 21:14:07 up 14 days, 3:18, 2 users, load average: 0.18, 0.24, 0.20"], ["cmd", "df -h /data"], ["plain", "/dev/nvme0n1  450G  218G  209G  52% /data"],
  ] },
] as const;
export function TerminalDemo() {
  const [active, setActive] = useState(0);
  const session = sessions[active];
  return <div className="terminal-showcase"><div className="demo-tabs" role="tablist" aria-label="Example terminal workflows">{sessions.map((s, i) => <button key={s.label} type="button" role="tab" aria-selected={active === i} tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)} onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); const next = (i + (e.key === "ArrowRight" ? 1 : -1) + sessions.length) % sessions.length; setActive(next); (e.currentTarget.parentElement?.children[next] as HTMLElement)?.focus(); } }}>{s.label}</button>)}</div><div className="terminal-window"><div className="terminal-top"><span className="terminal-app"><TerminalSquare size={15}/> vector</span><span className="terminal-title">{session.location} — bash</span><span className="linux-controls"><i aria-hidden="true">−</i><i aria-hidden="true">□</i><i aria-hidden="true">×</i></span></div><div className="terminal-tabbar"><span><TerminalSquare size={12}/> {session.location}</span><span className="terminal-tabplus">+</span></div><div className="terminal-output" role="tabpanel" aria-label={`${session.label} example output`}>{session.lines.map(([kind, line], i) => <div className={`terminal-line term-${kind}`} key={`${i}-${line}`}>{kind === "cmd" && <span className="term-prompt">➜ <span>{session.location}</span> <b>❯</b> </span>}{line}</div>)}<div className="terminal-line"><span className="term-prompt">➜ <span>{session.location}</span> <b>❯</b> </span><span className="cursor" aria-label="cursor"/></div></div><div className="terminal-status"><span>bash</span><span>UTF-8</span></div></div><p className="demo-disclaimer">Illustrative terminal output, not an application screenshot. Commands run through your installed tools and shell.</p></div>;
}
