import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import {
  buildAllCombinationsStory,
  buildDesignComparatorStory,
  buildTextOverflowStory,
} from "../../test-utils/storybook";

import KdsPanelButtonBar from "./KdsPanelButtonBar.vue";

type Story = StoryObj<typeof KdsPanelButtonBar>;

const meta: Meta<typeof KdsPanelButtonBar> = {
  component: KdsPanelButtonBar,
  title: "Layouts/PanelButtonBar",
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=13781-3950",
    },
    docs: {
      description: {
        component:
          "Use `KdsPanelButtonBar` to display action buttons at the bottom of a panel or dialog. It provides a consistent layout with Cancel and Apply buttons.",
      },
    },
  },
  argTypes: {
    cancelLabel: {
      control: "text",
      table: { category: "props" },
    },
    applyLabel: {
      control: "text",
      table: { category: "props" },
    },
    disabled: {
      control: "boolean",
      table: { category: "props" },
    },
  },
  args: {
    cancelLabel: "Cancel",
    applyLabel: "Apply",
    disabled: false,
    onCancel: fn(),
    onApply: fn(),
  },
};

export default meta;

export const Default: Story = {
  args: {
    cancelLabel: "Cancel",
    applyLabel: "Apply",
    disabled: false,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    // Both buttons should be rendered
    const cancelButton = canvas.getByRole("button", { name: "Cancel" });
    const applyButton = canvas.getByRole("button", { name: "Apply" });
    await expect(cancelButton).toBeInTheDocument();
    await expect(applyButton).toBeInTheDocument();

    // Mouse interaction - click cancel button
    await user.click(cancelButton);
    await expect(args.onCancel).toHaveBeenCalledTimes(1);

    // Mouse interaction - click apply button
    await user.click(applyButton);
    await expect(args.onApply).toHaveBeenCalledTimes(1);

    // Keyboard interaction - focus cancel button and press Enter
    applyButton.blur();
    await user.tab();
    await expect(cancelButton).toHaveFocus();
    await user.keyboard("{Enter}");
    await expect(args.onCancel).toHaveBeenCalledTimes(2);

    // Keyboard interaction - tab to apply button and press Space
    await user.tab();
    await expect(applyButton).toHaveFocus();
    await user.keyboard(" ");
    await expect(args.onApply).toHaveBeenCalledTimes(2);
  },
};

export const Disabled: Story = {
  args: {
    cancelLabel: "Cancel",
    applyLabel: "Apply",
    disabled: true,
    onCancel: fn(),
    onApply: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    // Both buttons should be disabled
    const cancelButton = canvas.getByRole("button", { name: "Cancel" });
    const applyButton = canvas.getByRole("button", { name: "Apply" });
    await expect(cancelButton).toBeDisabled();
    await expect(applyButton).toBeDisabled();

    // Click should not trigger events
    await user.click(cancelButton);
    await user.click(applyButton);
    await expect(args.onCancel).not.toHaveBeenCalled();
    await expect(args.onApply).not.toHaveBeenCalled();
  },
};

export const CustomLabels: Story = {
  args: {
    cancelLabel: "Discard",
    applyLabel: "Save Changes",
    disabled: false,
  },
};

export const TextOverflow: Story = {
  ...buildTextOverflowStory({
    component: KdsPanelButtonBar,
    width: 300,
  }),
  args: {
    cancelLabel: "This is a very long cancel button label that should overflow",
    applyLabel:
      "This is a very long apply button label that should also overflow",
  },
};

export const DesignComparator: Story = buildDesignComparatorStory({
  component: KdsPanelButtonBar,
  designsToCompare: {
    default: {
      props: {
        cancelLabel: "Cancel",
        applyLabel: "Apply",
        disabled: false,
      },
      variants: {
        "https://www.figma.com/design/U0Zeeyyhum7oH2qOL7igas/%F0%9F%93%90-kds-Templates?node-id=2003-5495":
          {},
      },
    },
    disabled: {
      props: {
        cancelLabel: "Cancel",
        applyLabel: "Apply",
        disabled: true,
      },
      variants: {
        "https://www.figma.com/design/U0Zeeyyhum7oH2qOL7igas/%F0%9F%93%90-kds-Templates?node-id=2003-5495":
          { disabled: true },
      },
    },
  },
});

export const AllCombinations: Story = buildAllCombinationsStory({
  component: KdsPanelButtonBar,
  combinationsProps: [
    {
      cancelLabel: ["Cancel", "Custom Cancel"],
      applyLabel: ["Apply", "Custom Apply"],
      disabled: [false, true],
    },
  ],
  pseudoStates: ["hover", "active", "focus-visible"],
});
