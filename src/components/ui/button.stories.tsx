import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "./button";

/**
 * Smoke-test story for the shadcn/ui Button primitive. Confirms that
 * Storybook picks up the project's Tailwind setup (src/app/globals.css)
 * so components render with the real black & white, rounded BusinessOS
 * design tokens instead of unstyled HTML.
 */
const meta = {
  title: "ui/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "outline",
        "secondary",
        "ghost",
        "destructive",
        "link",
      ],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Button",
    variant: "default",
  },
};

export const Outline: Story = {
  args: {
    children: "Button",
    variant: "outline",
  },
};

export const Secondary: Story = {
  args: {
    children: "Button",
    variant: "secondary",
  },
};
