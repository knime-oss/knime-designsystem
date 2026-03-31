import { ref, watchEffect } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { useArgs } from "storybook/preview-api";
import { expect, userEvent, within } from "storybook/test";

import {
  kdsColorSwatchTypes,
  kdsIconNames,
  kdsLiveStatusStatuses,
  kdsTypeIconNames,
} from "../../../accessories";
import {
  buildAllCombinationsStory,
  buildDesignComparatorStory,
  buildTextOverflowStory,
} from "../../../test-utils/storybook";

import DropdownContainer from "./DropdownContainer.vue";
import { DROPDOWN_SEARCH_THRESHOLD } from "./constants";
import type { KdsDropdownOption } from "./types";

type Story = StoryObj<typeof DropdownContainer>;

function options(
  length: number,
  generator: (idx: number) => Partial<KdsDropdownOption>,
): KdsDropdownOption[] {
  return Array.from({ length }, (_, idx) => ({
    id: `option-id-${idx + 1}`,
    text: `Label ${idx + 1}`,
    ...generator(idx),
  }));
}

const meta: Meta<typeof DropdownContainer> = {
  title: "Form Fields/Dropdown/DropdownContainer",
  component: DropdownContainer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The internal dropdown list panel used by `KdsDropdown`. " +
          "It provides search and list rendering with optional accessories and subtext.",
      },
    },
    design: {
      type: "figma",
      url: "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=8379-28006",
    },
    a11y: {
      config: {
        rules: [
          // List is scrollable but intentionally not focusable — controlled via search input
          { id: "scrollable-region-focusable", enabled: false },
        ],
      },
    },
  },
  argTypes: {
    modelValue: {
      control: "text",
      table: { category: "model" },
    },
    possibleValues: {
      control: "object",
      table: { category: "props" },
    },
    loading: {
      control: "boolean",
      table: { category: "props" },
    },
    emptyText: {
      control: "text",
      table: { category: "props" },
    },
  },
  args: {
    modelValue: "",
    possibleValues: options(DROPDOWN_SEARCH_THRESHOLD + 3, () => ({})),
    loading: false,
    emptyText: "No entries found",
  },
  render: (args) => {
    const [, updateArgs] = useArgs();

    return {
      components: { DropdownContainer },
      setup() {
        const modelValue = ref<string>(args.modelValue ?? "");
        watchEffect(() => (modelValue.value = args.modelValue ?? ""));
        watchEffect(() => updateArgs({ modelValue: modelValue.value }));
        return { args, modelValue };
      },
      template: '<DropdownContainer v-bind="args" v-model="modelValue" />',
    };
  },
};

export default meta;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const user = userEvent.setup();
    // --- Mouse: click selects the first option ---
    const firstOption = canvas.getByRole("option", { name: "Label 1" });
    await user.click(firstOption);
    await expect(firstOption).toHaveAttribute("aria-selected", "true");

    // Click same option again — stays selected
    await user.click(firstOption);
    await expect(firstOption).toHaveAttribute("aria-selected", "true");

    // --- Keyboard: ArrowDown + Enter selects ---
    const filterInput = canvas.getByRole("searchbox", {
      name: "Filter options",
    });
    await user.click(filterInput);
    await expect(filterInput).toHaveFocus();

    await user.keyboard("{ArrowDown}{Enter}");
    const secondOption = canvas.getByRole("option", { name: "Label 2" });
    await expect(secondOption).toHaveAttribute("aria-selected", "true");

    // --- Search filtering ---
    await user.clear(filterInput);
    await user.type(filterInput, "Label 3");

    // Only "Label 3" should be visible
    await expect(canvas.getByRole("option", { name: "Label 3" })).toBeVisible();
    await expect(
      canvas.queryByRole("option", { name: "Label 1" }),
    ).not.toBeInTheDocument();

    // --- No entries text ---
    await user.clear(filterInput);
    await user.type(filterInput, "zzz");
    await expect(canvas.getByText("No entries found")).toBeVisible();

    // Clear search to restore all options
    await user.clear(filterInput);
    await expect(canvas.getAllByRole("option")).toHaveLength(
      DROPDOWN_SEARCH_THRESHOLD + 3,
    );
  },
};

export const WithValue: Story = {
  args: {
    modelValue: "option-id-2",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // option-id-2 should be selected on initial render
    const selectedOption = canvas.getByRole("option", { name: "Label 2" });
    await expect(selectedOption).toHaveAttribute("aria-selected", "true");

    // Other options should not be selected
    await expect(
      canvas.getByRole("option", { name: "Label 1" }),
    ).toHaveAttribute("aria-selected", "false");
  },
};

export const FewOptions: Story = {
  args: {
    possibleValues: options(DROPDOWN_SEARCH_THRESHOLD - 1, () => ({})),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Below threshold, the search field is hidden
    await expect(canvas.queryByRole("searchbox")).not.toBeInTheDocument();

    // The list is directly focusable
    const list = canvas.getByRole("listbox");
    await expect(list).toHaveAttribute("tabindex", "0");
  },
};

export const NoEntriesText: Story = {
  args: {
    possibleValues: [],
    emptyText: "Nothing matches",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Nothing matches")).toBeVisible();
  },
};

export const Loading: Story = {
  args: {
    loading: true,
    possibleValues: [],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await expect(canvas.getByText("Loading entries")).toBeVisible();
    await expect(canvas.queryByRole("option", { name: "Label 1" })).toBeNull();
  },
};

export const ManyOptions: Story = {
  args: {
    possibleValues: options(100, () => ({})),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const list = canvas.getByRole("listbox");

    // List height is capped (single-line: 192px) and scrolls independently
    await expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);
    await expect(list.clientHeight).toBeLessThanOrEqual(192);

    // Navigate to a far item via keyboard — it should scroll into view
    const filterInput = canvas.getByRole("searchbox", {
      name: "Filter options",
    });
    await user.click(filterInput);

    for (let i = 0; i < 20; i++) {
      await user.keyboard("{ArrowDown}");
    }

    const activeOption = canvas.getByRole("option", { name: "Label 21" });
    const listRect = list.getBoundingClientRect();
    const itemRect = activeOption.getBoundingClientRect();
    await expect(itemRect.bottom).toBeLessThanOrEqual(listRect.bottom + 1);
    await expect(itemRect.top).toBeGreaterThanOrEqual(listRect.top - 1);

    // Click an item to select it
    await user.click(canvas.getByRole("option", { name: "Label 5" }));
    await expect(
      canvas.getByRole("option", { name: "Label 5" }),
    ).toHaveAttribute("aria-selected", "true");

    // Re-focus search and verify keyboard navigation still works.
    await user.click(filterInput);
    await user.keyboard("{Home}{ArrowDown}{Enter}");
    await expect(
      canvas.getByRole("option", { name: "Label 2" }),
    ).toHaveAttribute("aria-selected", "true");
  },
};

export const ManyMultilineOptions: Story = {
  args: {
    possibleValues: options(100, (idx) => ({
      subText: `Description for item ${idx + 1}`,
    })),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();
    const list = canvas.getByRole("listbox");

    // List height is capped (multiline: 320px) and scrolls independently
    await expect(list.scrollHeight).toBeGreaterThan(list.clientHeight);
    await expect(list.clientHeight).toBeLessThanOrEqual(320);

    // Navigate to a far item via keyboard — it should scroll into view
    const filterInput = canvas.getByRole("searchbox", {
      name: "Filter options",
    });
    await user.click(filterInput);

    for (let i = 0; i < 20; i++) {
      await user.keyboard("{ArrowDown}");
    }

    const activeOption = canvas.getByRole("option", {
      name: /^Label 21\b/,
    });
    const listRect = list.getBoundingClientRect();
    const itemRect = activeOption.getBoundingClientRect();
    await expect(itemRect.bottom).toBeLessThanOrEqual(listRect.bottom + 1);
    await expect(itemRect.top).toBeGreaterThanOrEqual(listRect.top - 1);
  },
};

export const MissingValue: Story = {
  args: {
    modelValue: "missing",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const missingOption = canvas.getByRole("option", {
      name: /\(Missing\)\s*missing/i,
    });
    await expect(missingOption).toHaveAttribute("aria-disabled", "true");
  },
};

export const WithDisabledOptions: Story = {
  args: {
    possibleValues: [
      { id: "1", text: "Disabled option", disabled: true },
      { id: "2", text: "Enabled option" },
      { id: "3", text: "Another enabled option" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const user = userEvent.setup();
    // Disabled option should have aria-disabled
    const disabledOption = canvas.getByRole("option", {
      name: "Disabled option",
    });
    await expect(disabledOption).toHaveAttribute("aria-disabled", "true");

    // Clicking a disabled option should not select it
    await user.click(disabledOption);
    await expect(disabledOption).toHaveAttribute("aria-selected", "false");

    // Clicking an enabled option should select it
    const enabledOption = canvas.getByRole("option", {
      name: "Enabled option",
    });
    await user.click(enabledOption);
    await expect(enabledOption).toHaveAttribute("aria-selected", "true");

    // Keyboard navigation skips the disabled option: ArrowDown from first enabled → second enabled
    const list = canvas.getByRole("listbox");
    list.focus();
    await user.keyboard("{ArrowDown}{Enter}");
    const thirdOption = canvas.getByRole("option", {
      name: "Another enabled option",
    });
    await expect(thirdOption).toHaveAttribute("aria-selected", "true");
  },
};

export const TextOverflow: Story = {
  ...buildTextOverflowStory({
    component: DropdownContainer,
    width: 200,
  }),
  args: {
    possibleValues: [
      {
        id: "long",
        text: "A very very very very very long option label that should overflow",
        accessory: { type: "dataType", name: "string-datatype" },
      },
      {
        id: "short",
        text: "A short label",
        accessory: { type: "dataType", name: "string-datatype" },
      },
    ],
    emptyText: "No entries found",
  },
};

export const DesignComparator: Story = buildDesignComparatorStory({
  component: DropdownContainer,
  wrapperStyle: {
    width: "213px",
  },
  designsToCompare: {
    "Content=Label": {
      props: {
        emptyText: "No entries found",
        possibleValues: options(6, () => ({ text: "Label" })),
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=12016-39111":
          {
            parameters: { figmaOffset: { x: -20, y: -20 } },
          },
      },
    },
    "Content=Columns": {
      props: {
        emptyText: "No entries found",
        possibleValues: options(6, () => ({
          text: "Label",
          accessory: { type: "dataType", name: "string-datatype" },
        })),
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=6011-442435":
          {
            parameters: { figmaOffset: { x: -20, y: -20 } },
          },
      },
    },
    "Content=Color swatch": {
      props: {
        emptyText: "No entries found",
        possibleValues: options(13, () => ({
          text: "Color",
          accessory: { type: "colorSwatch", color: "#FFF" },
        })),
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=15625-75490":
          {
            parameters: { figmaOffset: { x: -20, y: -20 } },
          },
      },
    },
    "Content=ColorGradient": {
      props: {
        emptyText: "No entries found",
        possibleValues: options(7, () => ({})),
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=15631-134134":
          {
            parameters: { figmaOffset: { x: -20, y: -20 } },
          },
      },
    },
    "Content=Color palette": {
      props: {
        emptyText: "No entries found",
        possibleValues: options(7, () => ({})),
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=15634-51078":
          {
            parameters: { figmaOffset: { x: -20, y: -20 } },
          },
      },
    },
    "Content=User": {
      props: {
        emptyText: "No entries found",
        possibleValues: options(6, () => ({
          text: "Username",
          subText: "user.name@mail.com",
          accessory: { type: "avatar", initials: "FV" },
        })),
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=15406-68752":
          {
            parameters: { figmaOffset: { x: -20, y: -20 } },
          },
      },
    },
    "Content=Label with subtext": {
      props: {
        emptyText: "No entries found",
        possibleValues: options(7, () => ({
          text: "Label",
          subText: "Short description mix max 2 lines",
        })),
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=15406-69501":
          {
            parameters: { figmaOffset: { x: -20, y: -20 } },
          },
      },
    },
    "Content=Icon with label and subtext": {
      props: {
        emptyText: "No entries found",
        possibleValues: options(7, () => ({
          text: "Label",
          subText: "Short description mix max 2 lines",
          accessory: { type: "icon", name: "placeholder" },
        })),
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=15752-52963":
          {
            parameters: { figmaOffset: { x: -20, y: -20 } },
          },
      },
    },
    "Content=Live status": {
      props: {
        emptyText: "No entries found",
        possibleValues: options(7, () => ({
          text: "Label",
          subText: "Short description mix max 2 lines",
          accessory: { type: "liveStatus", status: "green" },
        })),
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=16542-99195":
          {
            parameters: { figmaOffset: { x: -20, y: -20 } },
          },
      },
    },
    "Content=Loading": {
      props: {
        loading: true,
        emptyText: "No entries found",
        possibleValues: [],
      },
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=6016-530816":
          {
            parameters: { figmaOffset: { x: -20, y: -20 } },
          },
      },
    },
  },
});

export const AllCombinations: Story = buildAllCombinationsStory({
  component: DropdownContainer,
  combinationsProps: {
    default: {
      modelValue: [],
      emptyText: ["No entries found"],
      possibleValues: [[]],
      loading: [false],
    },
    combinations: [
      { modelValue: [""], loading: [true] },
      {
        modelValue: ["", "option-id-1", "missing"],
        possibleValues: [
          options(3, () => ({})),
          options(3, (idx) => ({
            accessory: { type: "dataType", name: kdsTypeIconNames[idx] },
          })),
          options(3, () => ({ special: true })),
          options(3, (idx) => ({
            accessory: { type: "colorSwatch", color: kdsColorSwatchTypes[idx] },
          })),
          options(3, (idx) => ({
            subText: `Subtext ${idx + 1}`,
          })),
          options(3, (idx) => ({
            accessory: { type: "icon", name: kdsIconNames[idx] },
            subText: `Subtext ${idx + 1}`,
          })),
          options(3, (idx) => ({
            accessory: {
              type: "liveStatus",
              status: kdsLiveStatusStatuses[idx],
            },
          })),
        ],
      },
    ],
  },
  pseudoStates: ["hover", "focus"],
});
