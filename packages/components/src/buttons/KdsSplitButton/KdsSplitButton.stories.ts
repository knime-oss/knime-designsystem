import type { FunctionalComponent } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { kdsIconNames } from "../../accessories";
import {
  buildAllCombinationsStory,
  buildDesignComparatorStory,
  buildTextOverflowStory,
} from "../../test-utils/storybook";
import { kdsButtonSizes, kdsButtonVariants } from "../enums";

import KdsSplitButton from "./KdsSplitButton.vue";

const meta: Meta<typeof KdsSplitButton> = {
  title: "Buttons/SplitButton",
  component: KdsSplitButton as unknown as FunctionalComponent,
  tags: ["autodocs"],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=1329-5891",
    },
    docs: {
      description: {
        component:
          "`KdsSplitButton` combines a primary action button with a dropdown for alternative actions.",
      },
    },
  },
  argTypes: {
    size: {
      control: { type: "select" },
      options: kdsButtonSizes,
      table: { category: "props" },
    },
    variant: {
      control: { type: "select" },
      options: kdsButtonVariants,
      table: { category: "props" },
    },
    disabled: {
      control: "boolean",
      table: { category: "props" },
    },
    label: {
      control: "text",
      table: { category: "props" },
    },
    leadingIcon: {
      control: { type: "select" },
      options: kdsIconNames,
      table: { category: "props" },
    },
    alternativeActions: {
      control: "object",
      table: { category: "props" },
    },
    menuMaxHeight: {
      control: "text",
      table: { category: "props" },
    },
    onClick: { table: { disable: true } },
    onItemClick: { table: { disable: true } },
  },
  args: {
    size: "medium",
    variant: "filled",
    disabled: false,
    label: "{Label}",
    leadingIcon: undefined,
    menuMaxHeight: undefined,
    onClick: fn(),
    onItemClick: fn(),
    alternativeActions: [
      { id: "duplicate", text: "Duplicate" },
      { id: "rename", text: "Rename" },
      {
        id: "delete",
        text: "Delete",
        accessory: { type: "icon", name: "trash" },
      },
    ],
  },
};
export default meta;

type Story = StoryObj<typeof KdsSplitButton>;

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Primary action with a dropdown for alternative actions. Tests both mouse and keyboard interaction.",
      },
    },
  },
  args: {
    variant: "filled",
    size: "medium",
    label: "Save",
    alternativeActions: [
      { id: "save-as", text: "Save as" },
      { id: "save-all", text: "Save all" },
      {
        id: "export",
        text: "Export",
        accessory: { type: "icon", name: "file-export" },
      },
    ],
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    // --- Mouse interaction ---

    // Click primary button
    const primaryButton = canvas.getByRole("button", { name: "Save" });
    await user.click(primaryButton);
    await expect(args.onClick).toHaveBeenCalledOnce();

    // Open menu via mouse click on secondary button
    const secondaryButton = canvas.getByRole("button", {
      name: "More options",
    });
    await user.click(secondaryButton);
    const menu = await canvas.findByRole("menu");
    await expect(menu).toBeVisible();

    // Select an item via mouse
    const saveAsItem = await canvas.findByRole("menuitem", {
      name: "Save as",
    });
    await user.click(saveAsItem);
    await expect(args.onItemClick).toHaveBeenCalledWith("save-as");

    // Menu should close after selection
    await expect(canvas.queryByRole("menu")).not.toBeInTheDocument();

    // --- Keyboard interaction ---

    // After menu close, focus returns to secondary button
    await expect(secondaryButton).toHaveFocus();
    await user.keyboard("{Enter}");
    const keyboardMenu = await canvas.findByRole("menu");
    await expect(keyboardMenu).toBeVisible();

    // Navigate down and select with keyboard
    await user.keyboard("{ArrowDown}");
    await user.keyboard("{Enter}");
    await expect(canvas.queryByRole("menu")).not.toBeInTheDocument();

    // Open menu with Space key
    await expect(secondaryButton).toHaveFocus();
    await user.keyboard(" ");
    const spaceMenu = await canvas.findByRole("menu");
    await expect(spaceMenu).toBeVisible();

    // Escape closes menu
    await user.keyboard("{Escape}");
    await expect(canvas.queryByRole("menu")).not.toBeInTheDocument();

    // Open menu again, navigate up with ArrowUp and select
    await user.keyboard("{Enter}");
    await canvas.findByRole("menu");
    await user.keyboard("{ArrowUp}");
    await user.keyboard("{Enter}");
    await expect(canvas.queryByRole("menu")).not.toBeInTheDocument();

    // Tab from primary to secondary button
    primaryButton.focus();
    await user.tab();
    await expect(secondaryButton).toHaveFocus();
  },
};

export const WithIcon: Story = {
  parameters: {
    docs: {
      description: {
        story: "A split button with a leading icon in the primary part.",
      },
    },
  },
  args: {
    variant: "filled",
    size: "medium",
    label: "{Label}",
    leadingIcon: "placeholder",
  },
};

export const Disabled: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Both the primary and secondary buttons are disabled. Neither fires events nor opens the menu.",
      },
    },
  },
  args: {
    variant: "outlined",
    size: "medium",
    label: "{Label}",
    disabled: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    const primaryButton = canvas.getByRole("button", { name: "{Label}" });
    const secondaryButton = canvas.getByRole("button", {
      name: "More options",
    });

    // Both buttons should be disabled
    await expect(primaryButton).toBeDisabled();
    await expect(secondaryButton).toBeDisabled();

    // Clicking primary should not fire event
    await user.click(primaryButton);
    await expect(args.onClick).not.toHaveBeenCalled();

    // Clicking secondary should not open menu
    await user.click(secondaryButton);
    await expect(canvas.queryByRole("menu")).not.toBeInTheDocument();
  },
};

export const Sizes: Story = {
  parameters: {
    docs: {
      description: {
        story: "All available size variants side by side.",
      },
    },
  },
  render: (args) => ({
    components: { KdsSplitButton },
    setup() {
      return { args, sizes: kdsButtonSizes };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 10px;">
        <KdsSplitButton
          v-for="size in sizes"
          :key="size"
          v-bind="args"
          :size="size"
        />
      </div>
    `,
  }),
  args: {
    variant: "filled",
    label: "{Label}",
  },
};

export const Variants: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "All visual variants (filled, outlined, transparent) side by side.",
      },
    },
  },
  render: (args) => ({
    components: { KdsSplitButton },
    setup() {
      return { args, variants: kdsButtonVariants };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 10px;">
        <KdsSplitButton
          v-for="variant in variants"
          :key="variant"
          v-bind="args"
          :variant="variant"
        />
      </div>
    `,
  }),
  args: {
    size: "medium",
    label: "{Label}",
  },
};

export const TextOverflow: Story = {
  ...buildTextOverflowStory({
    component: KdsSplitButton,
  }),
  args: {
    variant: "filled",
    size: "medium",
    label:
      "Split button with veeery loooong label text to test overflow behavior",
    leadingIcon: "placeholder",
    menuMaxHeight: "150px",
    alternativeActions: [
      { id: "option-1", text: "Option 1" },
      { id: "option-2", text: "Option 2" },
      { id: "option-3", text: "Option 3" },
      { id: "option-4", text: "Option 4" },
      { id: "option-5", text: "Option 5" },
      { id: "option-6", text: "Option 6" },
      { id: "option-7", text: "Option 7" },
      { id: "option-8", text: "Option 8" },
      { id: "option-9", text: "Option 9" },
      { id: "option-10", text: "Option 10" },
    ],
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const unrestricted = within(canvas.getByTestId("unrestricted"));
    const user = userEvent.setup();

    // Open menu
    const secondaryButton = unrestricted.getByRole("button", {
      name: "More options",
    });
    await user.click(secondaryButton);
    const menu = await canvas.findByRole("menu");
    await expect(menu).toBeVisible();

    // All items should be rendered
    const items = canvas.getAllByRole("menuitem");
    await expect(items).toHaveLength(10);

    // Navigate to last item with ArrowUp (wraps around) and select
    await user.keyboard("{ArrowUp}");
    await user.keyboard("{Enter}");
    await expect(args.onItemClick).toHaveBeenCalledWith("option-10");
    await expect(canvas.queryByRole("menu")).not.toBeInTheDocument();
  },
};

export const DesignComparator: Story = buildDesignComparatorStory({
  component: KdsSplitButton,
  designsToCompare: {
    filled: {
      props: {
        variant: "filled",
        label: "{Label}",
        alternativeActions: [],
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=602:20866":
          {
            size: "large",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=2344:9030":
          {
            size: "medium",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=2271:52937":
          {
            size: "small",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=14441:56046":
          {
            size: "xsmall",
          },
      },
    },
    filledWithIcon: {
      props: {
        variant: "filled",
        label: "{Label}",
        leadingIcon: "placeholder",
        alternativeActions: [],
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=602:20866":
          {
            size: "large",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=2344:9030":
          {
            size: "medium",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=2271:52937":
          {
            size: "small",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=14441:56046":
          {
            size: "xsmall",
          },
      },
    },
    outlined: {
      props: {
        variant: "outlined",
        label: "{Label}",
        alternativeActions: [],
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=640:3564":
          {
            size: "large",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=2344:9060":
          {
            size: "medium",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=2271:53033":
          {
            size: "small",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=14441:56138":
          {
            size: "xsmall",
          },
      },
    },
    transparent: {
      props: {
        variant: "transparent",
        label: "{Label}",
        alternativeActions: [],
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=12719:33967":
          {
            size: "large",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=12719:47473":
          {
            size: "medium",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=12719:47801":
          {
            size: "small",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=14441:56147":
          {
            size: "xsmall",
          },
      },
    },
    disabled: {
      props: {
        variant: "filled",
        label: "{Label}",
        disabled: true,
        alternativeActions: [],
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=2271:52722":
          {
            size: "large",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=2344:8994":
          {
            size: "medium",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=2271:52953":
          {
            size: "small",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=14441:56062":
          {
            size: "xsmall",
          },
      },
    },
  },
});

export const AllCombinations: Story = buildAllCombinationsStory({
  component: KdsSplitButton,
  combinationsProps: [
    {
      size: kdsButtonSizes,
      variant: kdsButtonVariants,
      disabled: [false, true],
      label: ["Button"],
      leadingIcon: [undefined],
      alternativeActions: [[]],
    },
    {
      size: kdsButtonSizes,
      variant: kdsButtonVariants,
      disabled: [false, true],
      label: ["Button"],
      leadingIcon: ["placeholder"],
      alternativeActions: [[]],
    },
  ],
  pseudoStates: ["hover", "active", "focus-visible"],
});
