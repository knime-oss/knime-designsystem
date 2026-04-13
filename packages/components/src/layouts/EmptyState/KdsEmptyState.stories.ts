import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { type KdsButtonProps, kdsButtonVariants } from "../../buttons";
import {
  buildAllCombinationsStory,
  buildDesignComparatorStory,
  buildTextOverflowStory,
} from "../../test-utils/storybook";

import KdsEmptyState from "./KdsEmptyState.vue";
import type { KdsEmptyStateProps } from "./types";

type Story = StoryObj<typeof KdsEmptyState>;

const meta: Meta<typeof KdsEmptyState> = {
  component: KdsEmptyState,
  title: "Layouts/EmptyState",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Use `KdsEmptyState` to communicate that a view has *no content to show yet* (e.g. an empty list, nothing selected yet).\n\n" +
          "**How it works**\n" +
          "- Provide a `headline` (required) and optionally a `description`.\n" +
          "- Enable `loadingSpinner` to show a large loading spinner above the headline while content is being prepared.\n" +
          "- Optionally provide a primary action via the `button` prop, which accepts either `KdsButtonProps` or `KdsLinkButtonProps`.\n" +
          "  - If the `button` object contains a `to` property, the component renders a link button; otherwise it renders an action button.\n" +
          "  - In both cases it emits `buttonClick` when the button is clicked.\n" +
          "- Optionally provide a secondary action next to the primary button (only renders if `button` is also provided). This action can either be a button or a link:\n" +
          "  - Use `secondaryButton` for a button accepting `KdsButtonProps` or `KdsLinkButtonProps`\n" +
          "    - If the `secondaryButton` object contains a `to` property, the component renders a link button; otherwise it renders an action button.\n" +
          "    - In both cases it emits `secondaryButtonClick` when the button is clicked.\n" +
          "    - **Visual hierarchy guideline:** Use a variant with lower emphasis than the primary button:\n" +
          "      - Primary filled → Secondary outlined or transparent\n" +
          "      - Primary outlined → Secondary transparent\n" +
          "  - Use `secondaryLink` for a text link (`KdsLinkProps`)\n" +
          "  - `secondaryButton` and `secondaryLink` are mutually exclusive. If `secondaryButton` is provided `secondaryLink` will not be rendered.\n\n" +
          "- Set `disabled` to visually dim all content and disable all configured actions. Buttons become non-interactive and action events (`buttonClick`, `secondaryButtonClick`) are not emitted.\n\n" +
          "**Example**\n" +
          "```vue\n" +
          "<KdsEmptyState\n" +
          '  headline="No entries in this list."\n' +
          '  description="Create your first item to get started."\n' +
          '  :loading-spinner="true"\n' +
          "  :button=\"{ label: 'Create item', variant: 'outlined' }\"\n" +
          "  :secondary-button=\"{ label: 'Open modal', variant: 'transparent' }\"\n" +
          '  @button-click="onCreate"\n' +
          '  @secondary-button-click="onOpenModal"\n' +
          "/>\n" +
          "```\n",
      },
    },
    design: {
      type: "figma",
      url: "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=6088-32811",
    },
  },
  argTypes: {
    headline: {
      control: "text",
      table: { category: "props" },
    },
    description: {
      control: "text",
      table: { category: "props" },
    },
    button: {
      control: "object",
      table: { category: "props" },
    },
    secondaryButton: {
      control: "object",
      description:
        "Optional secondary button. Pass `KdsButtonProps` for an action button or `KdsLinkButtonProps` (with `to`) for a link button. Only renders when `button` is also provided. Mutually exclusive with `secondaryLink`.",
      table: {
        category: "props",
      },
    },
    secondaryLink: {
      control: "object",
      description:
        "Optional secondary text link. Pass `KdsLinkProps` (with `label` and `to`). Only renders when `button` is also provided. Mutually exclusive with `secondaryButton`.",
      table: {
        category: "props",
      },
    },
    loadingSpinner: {
      control: "boolean",
      table: { category: "props" },
    },
    disabled: {
      control: "boolean",
      table: { category: "props" },
    },
    onButtonClick: {
      table: { disable: true },
    },
    onSecondaryButtonClick: {
      table: { disable: true },
    },
  },
  args: {
    onButtonClick: fn(),
    onSecondaryButtonClick: fn(),
  },
};

export default meta;

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Use when the empty state is self-explanatory and requires no user action (e.g. list that is often empty).",
      },
    },
  },
  args: {
    headline: "No entries in this list.",
    description: "",
    button: undefined,
    secondaryButton: undefined,
    secondaryLink: undefined,
    loadingSpinner: false,
    disabled: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(
      canvas.getByText("No entries in this list."),
    ).toBeInTheDocument();

    // description should not be rendered
    await expect(
      canvas.queryByText("Here is a smaller description of the state."),
    ).not.toBeInTheDocument();

    // button should not be rendered
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
  },
};

export const WithDescription: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Use when users may need context to understand why the list is empty or what kind of content will appear here.",
      },
    },
  },
  args: {
    headline: "No entries in this list.",
    description: "Here is a smaller description of the state.",
  },
};

export const WithActionButton: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Use when the empty state should guide the user toward a next step, such as creating, adding, or configuring something.",
      },
    },
  },
  args: {
    headline: "No entries in this list.",
    description: "Here is a smaller description of the state.",
    button: { label: "Create Item", variant: "outlined" },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    const user = userEvent.setup();
    // description should be rendered
    await expect(
      canvas.getByText("Here is a smaller description of the state."),
    ).toBeInTheDocument();

    // renders a button (not a link)
    const button = canvas.getByRole("button", { name: "Create Item" });
    await expect(button).toBeInTheDocument();

    // mouse click emits buttonClick
    await user.click(button);
    await expect(args.onButtonClick).toHaveBeenCalledTimes(1);

    // keyboard interaction
    button.focus();
    await user.keyboard("{Enter}");
    await expect(args.onButtonClick).toHaveBeenCalledTimes(2);
  },
};

export const WithLoadingSpinner: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Use when data is still loading and no empty-state content can be shown yet.",
      },
    },
  },
  args: {
    headline: "No entries in this list.",
    description: "Here is a smaller description of the state.",
    button: { label: "{Label}", variant: "outlined", size: "small" },
    loadingSpinner: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const spinner = await canvas.findByTestId("loading-spinner");
    await expect(spinner).toBeInTheDocument();
  },
};

export const WithLinkButton: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Use a link button for navigation by setting `to` in the button prop (e.g. to a documentation page or another view).",
      },
    },
  },
  args: {
    headline: "No entries in this list.",
    description: "Here is a smaller description of the state.",
    button: {
      label: "Learn More",
      variant: "outlined",
      to: "https://example.com",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // renders a link (not a plain button)
    const link = canvas.getByRole("link", { name: "Learn More" });
    await expect(link).toBeInTheDocument();
    await expect(link).toHaveAttribute("href", "https://example.com");
  },
};

export const LinkButtonOnly: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Render a link button without description to keep the focus on the primary next step.",
      },
    },
  },
  args: {
    headline: "No entries in this list.",
    button: {
      label: "Learn More",
      variant: "outlined",
      to: "https://example.com",
    },
  },
};

export const WithSecondaryAction: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Provide a secondary action alongside the primary button for additional user options (e.g., opening a modal, navigating to documentation). Use a lower-emphasis variant to maintain proper visual hierarchy.",
      },
    },
  },
  args: {
    headline: "No entries in this list.",
    button: {
      label: "Create action",
      size: "small",
    },
    secondaryButton: {
      label: "Secondary action",
      variant: "outlined",
      size: "small",
    },
    onButtonClick: fn(),
    onSecondaryButtonClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    // both buttons should be rendered
    const primaryButton = canvas.getByRole("button", { name: "Create action" });
    const secondaryButton = canvas.getByRole("button", {
      name: "Secondary action",
    });
    await expect(primaryButton).toBeInTheDocument();
    await expect(secondaryButton).toBeInTheDocument();

    // mouse click on secondary button emits secondaryButtonClick
    await user.click(secondaryButton);
    await expect(args.onSecondaryButtonClick).toHaveBeenCalledTimes(1);
    await expect(args.onButtonClick).not.toHaveBeenCalled();

    // keyboard interaction on secondary button
    secondaryButton.focus();
    await user.keyboard("{Enter}");
    await expect(args.onSecondaryButtonClick).toHaveBeenCalledTimes(2);
    await expect(args.onButtonClick).not.toHaveBeenCalled();
  },
};

export const WithSecondaryLink: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Provide a secondary action alongside the primary button for additional user options (e.g., opening a modal, navigating to documentation). Use a lower-emphasis variant to maintain proper visual hierarchy.",
      },
    },
  },
  args: {
    headline: "No entries in this list.",
    button: {
      label: "Create action",
      size: "small",
    },
    secondaryLink: {
      label: "Secondary link",
      to: "https://knime.com",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // one button and one link should be rendered
    const primaryButton = canvas.getByRole("button", { name: "Create action" });
    const secondaryLink = canvas.getByRole("link", {
      name: "Secondary link",
    });
    await expect(primaryButton).toBeInTheDocument();
    await expect(secondaryLink).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Visually dims all content to indicate the surrounding component is disabled. Both buttons are disabled and do not emit events.",
      },
    },
  },
  args: {
    headline: "No entries in this list.",
    description: "Here is a smaller description of the state.",
    button: { label: "Create Item", variant: "outlined" },
    secondaryButton: { label: "Open modal", variant: "transparent" },
    disabled: true,
    onButtonClick: fn(),
    onSecondaryButtonClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    const headline = canvas.getByText("No entries in this list.");
    await expect(headline).toBeInTheDocument();

    // button should be disabled
    const button = canvas.getByRole("button", { name: "Create Item" });
    await expect(button).toBeDisabled();

    // clicking disabled button should not emit
    await user.click(button);
    await expect(args.onButtonClick).not.toHaveBeenCalled();

    // secondary button should also be disabled
    const secondaryButton = canvas.getByRole("button", {
      name: "Open modal",
    });
    await expect(secondaryButton).toBeDisabled();

    // clicking disabled secondary button should not emit
    await user.click(secondaryButton);
    await expect(args.onSecondaryButtonClick).not.toHaveBeenCalled();
  },
};

export const TextOverflow: Story = {
  ...buildTextOverflowStory({
    component: KdsEmptyState,
    width: 180,
  }),
  args: {
    headline:
      "This is a very long headline text that should overflow and wrap properly when the container is too narrow for all the text to fit",
    description:
      "This is a very long helper text that should also overflow and wrap properly when there is not enough space available for the content",
    button: { label: "Create Item", variant: "outlined" },
    secondaryLink: { label: "Learn more", to: "https://example.com" },
    loadingSpinner: true,
  },
};

export const DesignComparator: Story = buildDesignComparatorStory({
  component: KdsEmptyState,
  wrapperStyle: { width: "205px", display: "flex", justifyContent: "center" },
  designsToCompare: {
    Variants: {
      props: {
        headline: "No {entries in this list}.",
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=7118-357843":
          {},
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=7118-357848":
          {
            description: "Here is a smaller description of the state.",
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=7118-357853":
          {
            description: "Here is a smaller description of the state.",
            button: {
              label: "{Label}",
              variant: "outlined",
              size: "small",
            },
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=19417-80603":
          {
            description: "Here is a smaller description of the state.",
            button: {
              label: "{Label}",
              variant: "outlined",
              size: "small",
            },
            loadingSpinner: true,
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=23399-186508":
          {
            description: "Here is a smaller description of the state.",
            button: {
              label: "{Label}",
              variant: "outlined",
              size: "small",
            },
            secondaryButton: {
              label: "{Label}",
              variant: "transparent",
              size: "small",
            },
            loadingSpinner: true,
          },
      },
    },
  },
});

const secondaryVariantsByPrimary = {
  filled: ["outlined", "transparent"],
  outlined: ["transparent"],
  transparent: [],
};
export const AllCombinations: Story = buildAllCombinationsStory({
  component: KdsEmptyState,
  combinationsProps: [
    {
      headline: ["No entries in this list."],
      description: [undefined, "Here is a smaller description of the state."],
      loadingSpinner: [false, true],
      disabled: [false, true],
    },
    ...kdsButtonVariants.flatMap((variant) => {
      // build only secondary button variants we want to allow even if it is not enforced in code
      const secondaryVariants = secondaryVariantsByPrimary[variant] ?? [];

      const buildSecondaryButton = (
        secondaryVariant: string,
      ): KdsButtonProps => ({
        label: "Open modal",
        variant: secondaryVariant as KdsButtonProps["variant"],
      });

      const buildSecondaryLinkButton = (
        secondaryVariant: string,
      ): NonNullable<KdsEmptyStateProps["secondaryButton"]> => ({
        label: "Learn More",
        variant: secondaryVariant as KdsButtonProps["variant"],
        to: "https://example.com",
      });

      const secondaryButtons = [
        undefined,
        ...secondaryVariants.map(buildSecondaryButton),
        ...secondaryVariants.map(buildSecondaryLinkButton),
      ];

      const secondaryLink: KdsEmptyStateProps["secondaryLink"] = {
        label: "Learn More",
        to: "https://example.com",
      };

      const baseProps = {
        headline: ["No entries in this list."],
        description: [undefined, "Here is a smaller description of the state."],
        loadingSpinner: [false, true],
        disabled: [false, true],
      };

      return [
        {
          ...baseProps,
          button: [{ label: "Create Item", variant }],
          secondaryButton: secondaryButtons,
        },
        {
          ...baseProps,
          button: [{ label: "Create Item", variant }],
          secondaryLink: [undefined, secondaryLink],
        },
        {
          ...baseProps,
          button: [{ label: "Learn More", variant, to: "https://example.com" }],
          secondaryButton: secondaryButtons,
        },
        {
          ...baseProps,
          button: [{ label: "Learn More", variant, to: "https://example.com" }],
          secondaryLink: [undefined, secondaryLink],
        },
      ];
    }),
  ],
});
