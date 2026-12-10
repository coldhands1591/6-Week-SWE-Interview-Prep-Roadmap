"use client";

import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Difficulty, TaskLink } from "@/data/roadmap";

const DIFFICULTY_VARIANT: Record<Difficulty, "success" | "warning" | "destructive"> = {
  Easy: "success",
  Medium: "warning",
  Hard: "destructive",
};

interface TaskLinksProps {
  links?: TaskLink[];
}

export function TaskLinks({ links }: TaskLinksProps) {
  if (!links || links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 mt-2">
      {links.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-surface-950 hover:bg-surface-800 text-zinc-200 hover:text-gold border border-border hover:border-gold-border transition-colors"
        >
          <span>{link.title}</span>
          <Badge
            variant={DIFFICULTY_VARIANT[link.difficulty]}
            className="text-[10px] px-1.5 py-0"
          >
            {link.difficulty}
          </Badge>
          <ExternalLink className="size-3 opacity-70" />
        </a>
      ))}
    </div>
  );
}
