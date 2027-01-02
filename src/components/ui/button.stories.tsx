import { expect, fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "./button";

const meta = preview.meta({ component: Button, tags: ["ai-generated"] });

export const Primary = meta.story({
  args: {
    children: "Save changes",
  },
});

export const Outline = meta.story({
  args: {
    children: "Cancel",
    variant: "outline",
  },
});

export const Disabled = meta.story({
  args: {
    children: "Unavailable",
    disabled: true,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Unavailable" }),
    ).toBeDisabled();
  },
});

export const Clickable = meta.story({
  args: {
    children: "Continue",
    onClick: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Continue" }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
});

export const CssCheck = meta.story({
  args: {
    children: "Rounded button",
  },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button", { name: "Rounded button" });
    await expect(window.getComputedStyle(button).borderRadius).toBe("8px");
  },
});
