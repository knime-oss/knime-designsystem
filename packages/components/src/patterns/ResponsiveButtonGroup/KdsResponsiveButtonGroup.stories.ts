import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { buildTextOverflowStory } from "../../test-utils/storybook";

import KdsResponsiveButtonGroup from "./KdsResponsiveButtonGroup.vue";
import { kdsResponsiveButtonGroupAlignments } from "./enums";

const meta: Meta<typeof KdsResponsiveButtonGroup> = {
  title: "Patterns/ResponsiveButtonGroup",
  component: KdsResponsiveButtonGroup,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Renders a row of buttons. When the container is too narrow, excess " +
          'buttons automatically collapse into a "More" menu.\n\n' +
          "**How it works**\n" +
          "- Provide an array of `buttons`.\n" +
          "- Clicking any button emits an `buttonClick` event with the button's `id`.",
      },
    },
  },
  argTypes: {
    buttons: {
      control: "object",
      table: { category: "props" },
    },
    alignment: {
      control: { type: "select" },
      options: kdsResponsiveButtonGroupAlignments,
      table: { category: "props" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof KdsResponsiveButtonGroup>;

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Default configuration with a few buttons that all fit within the container. " +
          "All buttons are visible and clicking one emits an `buttonClick` event.",
      },
    },
  },
  args: {
    buttons: [
      { id: "save", label: "Save", variant: "filled" },
      { id: "edit", label: "Edit" },
      { id: "duplicate", label: "Duplicate" },
    ],
    alignment: "left",
    onButtonClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    const saveButton = await canvas.findByRole("button", { name: "Save" });
    const editButton = canvas.getByRole("button", { name: "Edit" });
    const duplicateButton = canvas.getByRole("button", { name: "Duplicate" });

    await expect(saveButton).toBeVisible();
    await expect(editButton).toBeVisible();
    await expect(duplicateButton).toBeVisible();

    await expect(
      canvas.queryByRole("button", { name: "More actions" }),
    ).not.toBeInTheDocument();

    await user.click(saveButton);
    await expect(args.onButtonClick).toHaveBeenCalledWith("save");

    await user.click(duplicateButton);
    await expect(args.onButtonClick).toHaveBeenCalledWith("duplicate");
  },
};

export const WithOverflow: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'When the container is too narrow, excess buttons collapse into a "More" menu. ' +
          "Both mouse and keyboard interactions are supported.",
      },
    },
  },
  decorators: [
    (story) => ({
      components: { story },
      template: '<div style="width: 200px;"><story /></div>',
    }),
  ],
  args: {
    buttons: [
      { id: "save", label: "Save", variant: "filled" },
      { id: "edit", label: "Edit" },
      { id: "duplicate", label: "Duplicate" },
      { id: "rename", label: "Rename" },
      {
        id: "export",
        label: "Export",
        leadingIcon: "file-export",
      },
      { id: "delete", label: "Delete", destructive: true },
    ],
    onButtonClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    const moreButton = await canvas.findByRole("button", {
      name: "More actions",
    });
    await expect(moreButton).toBeVisible();

    await user.click(moreButton);
    const menu = await canvas.findByRole("menu");
    await expect(menu).toBeVisible();

    const menuItems = canvas.getAllByRole("menuitem");
    await expect(menuItems.length).toBeGreaterThan(0);

    await user.click(menuItems[0]);
    await expect(canvas.queryByRole("menu")).not.toBeInTheDocument();
    await expect(args.onButtonClick).toHaveBeenCalled();

    await user.click(moreButton);
    await canvas.findByRole("menu");
    await user.keyboard("{ArrowDown}");
    await user.keyboard("{Enter}");
    await expect(canvas.queryByRole("menu")).not.toBeInTheDocument();
  },
};

export const WithRightAlignment: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Buttons can be aligned to the right via the `alignment` property.",
      },
    },
  },
  args: {
    buttons: [
      { id: "save", label: "Save", variant: "filled" },
      { id: "edit", label: "Edit" },
      { id: "duplicate", label: "Duplicate" },
    ],
    alignment: "right",
    onButtonClick: fn(),
  },
};

export const WithIcons: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Buttons can display a leading icon via the `leadingIcon` property.",
      },
    },
  },
  args: {
    buttons: [
      {
        id: "add",
        label: "Add",
        variant: "filled",
        leadingIcon: "plus",
      },
      {
        id: "settings",
        label: "Settings",
        leadingIcon: "settings",
      },
      {
        id: "export",
        label: "Export",
        leadingIcon: "file-export",
      },
      {
        id: "delete",
        label: "Delete",
        leadingIcon: "trash",
        destructive: true,
      },
    ],
    onButtonClick: fn(),
  },
};

export const WithDisabledButtons: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Individual buttons can be disabled. Disabled buttons are non-interactive and visually muted.",
      },
    },
  },
  args: {
    buttons: [
      { id: "save", label: "Save", variant: "filled" },
      { id: "edit", label: "Edit", disabled: true },
      {
        id: "delete",
        label: "Delete",
        disabled: true,
        destructive: true,
      },
    ],
    onButtonClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    const saveButton = await canvas.findByRole("button", { name: "Save" });
    const editButton = canvas.getByRole("button", { name: "Edit" });
    const deleteButton = canvas.getByRole("button", { name: "Delete" });

    await expect(editButton).toBeDisabled();
    await expect(deleteButton).toBeDisabled();

    await user.click(editButton);
    await expect(args.onButtonClick).not.toHaveBeenCalled();

    await user.click(saveButton);
    await expect(args.onButtonClick).toHaveBeenCalledWith("save");
  },
};

export const MixedVariants: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Buttons support different variants: `filled`, `outlined` (default), and `transparent`.",
      },
    },
  },
  args: {
    buttons: [
      {
        id: "primary",
        label: "Primary",
        variant: "filled",
      },
      {
        id: "secondary",
        label: "Secondary",
        variant: "outlined",
      },
      {
        id: "tertiary",
        label: "Tertiary",
        variant: "transparent",
      },
    ],
    onButtonClick: fn(),
  },
};

export const WithDestructive: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "An button marked as `destructive` visually signals a dangerous or irreversible operation.",
      },
    },
  },
  args: {
    buttons: [
      { id: "save", label: "Save", variant: "filled" },
      { id: "edit", label: "Edit" },
      { id: "delete", label: "Delete", destructive: true },
    ],
    onButtonClick: fn(),
  },
};

export const WithTooltips: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Buttons can have a `title` to show a native browser tooltip on hover.",
      },
    },
  },
  args: {
    buttons: [
      {
        id: "save",
        label: "Save",
        variant: "filled",
        title: "Save the current document",
      },
      {
        id: "export",
        label: "Export",
        title: "Export to a file",
        leadingIcon: "file-export",
      },
      {
        id: "delete",
        label: "Delete",
        destructive: true,
        title: "Permanently delete this item",
      },
    ],
    onButtonClick: fn(),
  },
};

export const TextOverflow: Story = {
  ...buildTextOverflowStory({
    component: KdsResponsiveButtonGroup,
  }),
  args: {
    buttons: [
      {
        id: "very-long",
        label: "Button with a very long label text to test overflow",
        variant: "filled",
      },
      {
        id: "another-long",
        label: "Another button with an equally long label text",
      },
      { id: "short", label: "Short" },
    ],
    onButtonClick: fn(),
  },
};
