"use client";

import { Grid2X2, List } from "lucide-react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { ViewMode } from "@/hooks/use-view-mode";

interface ViewToggleProps {
  value: ViewMode;
  onChange: (value: ViewMode) => void;
}

/**
 * Grid/list view switcher. Built on the shadcn `ToggleGroup` primitive,
 * which models pressed state as an array -- we always keep exactly one
 * value pressed (radio-like), ignoring clicks that would clear the
 * selection entirely.
 */
export function ViewToggle({ value, onChange }: ViewToggleProps) {
  return (
    <ToggleGroup
      variant="outline"
      value={[value]}
      onValueChange={(next) => {
        const nextValue = next[next.length - 1] as ViewMode | undefined;
        if (nextValue) onChange(nextValue);
      }}
      aria-label="Alternar entre grade e lista"
    >
      <ToggleGroupItem value="grid" aria-label="Visualização em grade">
        <Grid2X2 />
      </ToggleGroupItem>
      <ToggleGroupItem value="list" aria-label="Visualização em lista">
        <List />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
