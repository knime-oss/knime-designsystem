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
          "Use `KdsEmptyState` to communicate that a view has *no content to show yet* (e.g. an empty list, nothing selected yet). Optionally provide up to two buttons with actions (like adding something) or links to documentation.",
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
      description: "Main headline text displayed in the empty state.",
      table: { category: "props" },
    },
    description: {
      control: "text",
      description: "Optional description text displayed below the headline.",
      table: { category: "props" },
    },
    button: {
      control: "object",
      description:
        "Primary action button. Pass `KdsButtonProps` for an action button or `KdsLinkButtonProps` (with `to`) for a link button.",
      table: { category: "props" },
    },
    secondaryButton: {
      control: "object",
      description:
        "Optional secondary button. Pass `KdsButtonProps` for an action button or `KdsLinkButtonProps` (with `to`) for a link button. Only renders when `button` is also provided.",
      table: { category: "props" },
    },
    loadingSpinner: {
      control: "boolean",
      description:
        "Shows a loading spinner above the headline to indicate loading state.",
      table: { category: "props" },
    },
    disabled: {
      control: "boolean",
      description:
        "Visually dims all content to indicate a disabled state. Also disables configured buttons.",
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

export const WithSecondaryButton: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Provide a secondary action alongside the primary button for additional user options. " +
          "Use a lower-emphasis variant to maintain proper visual hierarchy. " +
          "Setting `to` in `secondaryButton` renders a link button instead of an action button.",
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
      label: "Learn more",
      variant: "transparent",
      size: "small",
      to: "#learn-more",
    },
    onButtonClick: fn(),
    onSecondaryButtonClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    // primary button and secondary link button should be rendered
    const primaryButton = canvas.getByRole("button", { name: "Create action" });
    const secondaryLinkButton = canvas.getByRole("link", {
      name: "Learn more",
    });
    await expect(primaryButton).toBeInTheDocument();
    await expect(secondaryLinkButton).toBeInTheDocument();

    // prevent actual navigation in the test environment
    secondaryLinkButton.addEventListener("click", (event) => {
      event.preventDefault();
    });

    // mouse click on secondary link button emits secondaryButtonClick
    await user.click(secondaryLinkButton);
    await expect(args.onSecondaryButtonClick).toHaveBeenCalledTimes(1);
    await expect(args.onButtonClick).not.toHaveBeenCalled();

    // keyboard interaction on secondary link button
    secondaryLinkButton.focus();
    await user.keyboard("{Enter}");
    await expect(args.onSecondaryButtonClick).toHaveBeenCalledTimes(2);
    await expect(args.onButtonClick).not.toHaveBeenCalled();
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
    secondaryButton: {
      label: "Learn more",
      variant: "transparent",
      size: "small",
      to: "https://example.com",
    },
    loadingSpinner: true,
  },
};

export const DesignComparator: Story = buildDesignComparatorStory({
  component: KdsEmptyState,
  wrapperStyle: { width: "200px", display: "flex", justifyContent: "center" },
  designsToCompare: {
    Variants: {
      props: {
        headline: "No {entries in this list}.",
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=23585-428444":
          {},
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=24055-287892":
          {
            button: {
              label: "{Label}",
              variant: "outlined",
              size: "small",
            },
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=23585-428445":
          {
            description: "Here is a smaller description of the state.",
            button: {
              label: "{Label}",
              variant: "outlined",
              size: "small",
            },
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=23585-428447":
          {
            description: "Here is a smaller description of the state.",
            button: {
              label: "{Label}",
              variant: "outlined",
              size: "small",
            },
            loadingSpinner: true,
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=23585-428448":
          {
            description: "Here is a smaller description of the state.",
            button: {
              label: "{Label}",
              variant: "filled",
              size: "small",
            },
            secondaryButton: {
              label: "{Label}",
              variant: "outlined",
              size: "small",
            },
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=23585-428449":
          {
            description: "Here is a smaller description of the state.",
            button: {
              label: "{Label}",
              variant: "filled",
              size: "small",
            },
            secondaryButton: {
              label: "{Label}",
              variant: "transparent",
              size: "small",
            },
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=23585-428450":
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
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=23585-428451":
          {
            description: "Here is a smaller description of the state.",
            button: {
              label: "{Label}",
              variant: "filled",
              size: "small",
            },
            secondaryButton: {
              label: "External Link",
              variant: "transparent",
              size: "small",
              to: "https://knime.com",
            },
          },
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=23585-428452":
          {
            description: "Here is a smaller description of the state.",
            button: {
              label: "{Label}",
              variant: "outlined",
              size: "small",
            },
            secondaryButton: {
              label: "External Link",
              variant: "transparent",
              size: "small",
              to: "https://knime.com",
            },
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
          button: [{ label: "Learn More", variant, to: "https://example.com" }],
          secondaryButton: secondaryButtons,
        },
      ];
    }),
  ],
});
