"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type DashboardPromptCollapseToggleProps = {
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
};

export function DashboardPromptCollapseToggle({
  collapsed,
  onCollapsedChange,
}: DashboardPromptCollapseToggleProps) {
  const label = collapsed ? "Expand question" : "Collapse question";

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-expanded={!collapsed}
            aria-label={label}
            onClick={() => onCollapsedChange(!collapsed)}
          />
        }
      >
        {collapsed ? <ChevronDown /> : <ChevronUp />}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
