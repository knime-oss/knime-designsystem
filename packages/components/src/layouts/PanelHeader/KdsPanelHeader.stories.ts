import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import {
  buildAllCombinationsStory,
  buildDesignComparatorStory,
  buildTextOverflowStory,
} from "../../test-utils/storybook";

import KdsPanelHeader from "./KdsPanelHeader.vue";

type Story = StoryObj<typeof KdsPanelHeader>;

const meta: Meta<typeof KdsPanelHeader> = {
  component: KdsPanelHeader,
  title: "Layouts/PanelHeader",
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=13781-3950",
    },
    docs: {
      description: {
        component:
          "Use `KdsPanelHeader` to display a headline with a close button at the top of a panel or sidebar.",
      },
    },
  },
  argTypes: {
    headline: {
      control: "text",
      table: { category: "props" },
    },
    onClose: {
      table: { disable: true },
    },
  },
  args: {
    headline: "Headline",
    onClose: fn(),
  },
};

export default meta;

export const Default: Story = {
  args: {
    headline: "Headline",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    // Headline should be rendered
    const headline = canvas.getByRole("heading", { name: "Headline" });
    await expect(headline).toBeInTheDocument();

    // Close button should be rendered
    const closeButton = canvas.getByRole("button", {
      name: "Close panel",
    });
    await expect(closeButton).toBeInTheDocument();

    // Mouse interaction - click close button
    await user.click(closeButton);
    await expect(args.onClose).toHaveBeenCalledTimes(1);

    // Keyboard interaction - focus and press Enter
    closeButton.blur();
    await user.tab();
    await expect(closeButton).toHaveFocus();
    await user.keyboard("{Enter}");
    await expect(args.onClose).toHaveBeenCalledTimes(2);

    // Keyboard interaction - press Space
    await user.keyboard(" ");
    await expect(args.onClose).toHaveBeenCalledTimes(3);
  },
};

export const TextOverflow: Story = {
  ...buildTextOverflowStory({
    component: KdsPanelHeader,
    width: 300,
  }),
  args: {
    headline:
      "This is a very long headline text that should overflow and be truncated when the container is too narrow for all the text to fit in a single line",
  },
};

export const DesignComparator: Story = buildDesignComparatorStory({
  component: KdsPanelHeader,
  wrapperStyle: "width: 412px",
  designsToCompare: {
    default: {
      props: {
        headline: "Headline",
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=10970-288334":
          {},
      },
    },
  },
});

export const AllCombinations: Story = buildAllCombinationsStory({
  component: KdsPanelHeader,
  combinationsProps: [
    {
      headline: ["Panel Header", "A longer panel header text"],
    },
  ],
  pseudoStates: ["hover", "active", "focus-visible"],
});
