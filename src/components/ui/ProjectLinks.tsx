import { ExternalLink } from "lucide-react";
import type { Project } from "@/data/types";
import { hasValue, cn } from "@/lib/utils";
import { GitHubIcon } from "./icons";

/** Repo / demo links. Hidden when empty or TODO. */
export function ProjectLinks({ project, className }: { project: Project; className?: string }) {
  const links = [
    { label: "Code", href: project.links.repo, icon: <GitHubIcon className="size-3.5" /> },
    { label: project.links.demoLabel ?? "Live demo", href: project.links.demo, icon: <ExternalLink className="size-3.5" aria-hidden="true" /> },
  ].filter((l) => hasValue(l.href));
  if (!links.length) return null;

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${l.label}: ${project.title} (opens in a new tab)`}
          className="relative z-10 inline-flex items-center gap-2 rounded-md border border-line px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-accent/60 hover:text-accent"
        >
          {l.icon}
          {l.label}
        </a>
      ))}
    </div>
  );
}
