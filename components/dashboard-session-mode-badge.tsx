"use client";

import { pressStart2P } from "@/lib/fonts/press-start-2p";
import type { SessionMode } from "@/lib/session/mode";
import { cn } from "@/lib/utils";

const MODE_LABELS: Record<SessionMode, string> = {
  practice: "Practice Mode",
  challenge: "Challenge Mode",
};

type DashboardSessionModeBadgeProps = {
  mode: SessionMode;
  className?: string;
};

export function DashboardSessionModeBadge({
  mode,
  className,
}: DashboardSessionModeBadgeProps) {
  return (
    <span
      className={cn(
        pressStart2P.className,
        "inline-flex shrink-0 items-center text-[10px] leading-relaxed text-muted-foreground",
        className,
      )}
    >
      {MODE_LABELS[mode]}
    </span>
  );
}
