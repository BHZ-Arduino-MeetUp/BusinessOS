import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { ViewToggle } from "./view-toggle";
import type { ViewMode } from "@/hooks/use-view-mode";

/**
 * Grid/list view switcher, built on shadcn's `ToggleGroup`. Fully
 * controlled, so each story wraps it with local state to stay interactive
 * in the Storybook canvas.
 */
const meta = {
  title: "ui/ViewToggle",
  component: ViewToggle,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ViewToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

function ControlledViewToggle({ initial }: { initial: ViewMode }) {
  const [value, setValue] = useState<ViewMode>(initial);
  return <ViewToggle value={value} onChange={setValue} />;
}

export const GridSelected: Story = {
  args: {
    value: "grid",
    onChange: () => {},
  },
  render: () => <ControlledViewToggle initial="grid" />,
};

export const ListSelected: Story = {
  args: {
    value: "list",
    onChange: () => {},
  },
  render: () => <ControlledViewToggle initial="list" />,
};
