import { ref, watchEffect } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { useArgs } from "storybook/preview-api";
import { expect, userEvent, within } from "storybook/test";

import {
  buildAllCombinationsStory,
  buildDesignComparatorStory,
  buildTextOverflowStory,
} from "../../../test-utils/storybook";

import KdsSortableListBox from "./KdsSortableListBox.vue";
import type { KdsSortableListBoxOption } from "./types";

type Story = StoryObj<typeof KdsSortableListBox>;

const baseOptions: KdsSortableListBoxOption[] = [
  {
    id: "col-name",
    text: "Name",
    accessory: { type: "dataType", name: "string-datatype" },
  },
  {
    id: "col-age",
    text: "Age",
    accessory: { type: "dataType", name: "number-integer-datatype" },
  },
  {
    id: "col-city",
    text: "City",
    accessory: { type: "dataType", name: "string-datatype" },
  },
  {
    id: "col-email",
    text: "Email",
    accessory: { type: "dataType", name: "string-datatype" },
  },
  {
    id: "col-score",
    text: "Score",
    accessory: { type: "dataType", name: "number-double-datatype" },
  },
  {
    id: "col-date",
    text: "Date",
    accessory: { type: "dataType", name: "date-datatype" },
  },
  {
    id: "col-active",
    text: "Active",
    accessory: { type: "dataType", name: "boolean-datatype" },
  },
  {
    id: "col-rating",
    text: "Rating",
    accessory: { type: "dataType", name: "number-double-datatype" },
  },
];

const baseOrder = baseOptions.map((o) => o.id);

const meta: Meta<typeof KdsSortableListBox> = {
  title: "Form Fields/SortableListBox",
  component: KdsSortableListBox as Meta<typeof KdsSortableListBox>["component"],
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A sortable list box for ordering columns or values. The v-model represents " +
          "the ordered list of item IDs. Selection is handled internally for reordering. " +
          "Supports multi-selection with Ctrl+Click, Shift+Click, and keyboard navigation. " +
          "Provides sort (A-Z / Z-A), reset, and move (Top / Bottom / Up / Down) buttons.",
      },
    },
    design: {
      type: "figma",
      url: "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=5539-13714",
    },
  },
  argTypes: {
    modelValue: {
      control: "object",
      description: "Ordered array of all item IDs",
      table: { category: "model" },
    },
    possibleValues: {
      control: "object",
      table: { category: "props" },
    },
    label: {
      control: "text",
      table: { category: "props" },
    },
    ariaLabel: {
      control: "text",
      table: { category: "props" },
    },
    description: {
      control: "text",
      table: { category: "props" },
    },
    subText: {
      control: "text",
      table: { category: "props" },
    },
    error: {
      control: "boolean",
      table: { category: "props" },
    },
    validating: {
      control: "boolean",
      table: { category: "props" },
    },
    preserveSubTextSpace: {
      control: "boolean",
      table: { category: "props" },
    },
    disabled: {
      control: "boolean",
      table: { category: "props" },
    },
  },
  args: {
    modelValue: baseOrder,
    possibleValues: baseOptions,
    label: "Columns",
    ariaLabel: undefined,
    description: undefined,
    subText: "",
    error: false,
    validating: false,
    preserveSubTextSpace: false,
    disabled: false,
  },
  render: (args) => {
    const [, updateArgs] = useArgs();
    return {
      components: { KdsSortableListBox },
      setup() {
        const modelValue = ref(args.modelValue);
        watchEffect(() => (modelValue.value = args.modelValue));
        watchEffect(() => updateArgs({ modelValue: modelValue.value }));
        return { args, modelValue };
      },
      template: '<KdsSortableListBox v-bind="args" v-model="modelValue" />',
    };
  },
};

export default meta;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    const getOptionLabels = () =>
      canvas.getAllByRole("option").map((el) => el.textContent?.trim() ?? "");

    // --- Selection behaviour (mouse & keyboard) ---

    // Mouse: Click to select Name
    const nameOption = canvas.getByRole("option", { name: "Name" });
    await user.click(nameOption);
    await expect(nameOption).toHaveAttribute("aria-selected", "true");

    // Mouse: Click another item replaces selection
    const ageOption = canvas.getByRole("option", { name: "Age" });
    await user.click(ageOption);
    await expect(ageOption).toHaveAttribute("aria-selected", "true");
    await expect(nameOption).toHaveAttribute("aria-selected", "false");

    // Keyboard: Focus and use ArrowDown
    const listbox = canvas.getByRole("listbox", { name: "Columns" });
    listbox.focus();
    await user.keyboard("{ArrowDown}");
    const cityOption = canvas.getByRole("option", { name: "City" });
    await expect(cityOption).toHaveAttribute("aria-selected", "true");

    // Keyboard: ArrowUp
    await user.keyboard("{ArrowUp}");
    await expect(ageOption).toHaveAttribute("aria-selected", "true");

    // Mouse: Shift click to select range
    await user.click(nameOption);
    await user.keyboard("{Shift>}");
    await user.click(cityOption);
    await user.keyboard("{/Shift}");
    await expect(nameOption).toHaveAttribute("aria-selected", "true");
    await expect(ageOption).toHaveAttribute("aria-selected", "true");
    await expect(cityOption).toHaveAttribute("aria-selected", "true");

    // Keyboard: Ctrl+A to select all
    listbox.focus();
    await user.keyboard("{Control>}a{/Control}");
    for (const option of baseOptions) {
      await expect(
        canvas.getByRole("option", { name: option.text }),
      ).toHaveAttribute("aria-selected", "true");
    }

    // Reset selection: click Name only
    await user.click(nameOption);
    await expect(nameOption).toHaveAttribute("aria-selected", "true");
    await expect(ageOption).toHaveAttribute("aria-selected", "false");

    // --- Sort buttons ---

    // A-Z: click sorts alphabetically ascending
    await user.click(canvas.getByRole("button", { name: "A – Z" }));
    const azOrder = getOptionLabels();
    await expect(azOrder[0]).toBe("Active");
    await expect(azOrder[1]).toBe("Age");
    await expect(azOrder[azOrder.length - 1]).toBe("Score");

    // Z-A: click sorts alphabetically descending
    await user.click(canvas.getByRole("button", { name: "Z – A" }));
    const zaOrder = getOptionLabels();
    await expect(zaOrder[0]).toBe("Score");
    await expect(zaOrder[zaOrder.length - 1]).toBe("Active");

    // Reset all: restores possibleValues order / removes potential missing values
    await user.click(canvas.getByRole("button", { name: "Reset all" }));
    const resetOrder = getOptionLabels();
    const originalOrder = baseOptions.map((o) => o.text);
    await expect(resetOrder).toEqual(originalOrder);

    // --- Move buttons ---

    // Sort A-Z first so we have a known order starting with "Active"
    await user.click(canvas.getByRole("button", { name: "A – Z" }));

    // Select "Active" (first item) and move it Down
    const activeOption = canvas.getByRole("option", { name: "Active" });
    await user.click(activeOption);
    await user.click(canvas.getByRole("button", { name: "Down" }));
    const afterDown = getOptionLabels();
    await expect(afterDown[0]).not.toBe("Active");
    await expect(afterDown[1]).toBe("Active");

    // Move it back Up
    await user.click(canvas.getByRole("button", { name: "Up" }));
    const afterUp = getOptionLabels();
    await expect(afterUp[0]).toBe("Active");

    // Move to Bottom
    await user.click(canvas.getByRole("button", { name: "Bottom" }));
    const afterBottom = getOptionLabels();
    await expect(afterBottom[afterBottom.length - 1]).toBe("Active");

    // Move to Top
    await user.click(canvas.getByRole("button", { name: "Top" }));
    const afterTop = getOptionLabels();
    await expect(afterTop[0]).toBe("Active");

    // --- Multi-selection move (contiguous Shift+Click) ---

    // Current order after A-Z + move Active to top:
    // Active, Age, City, Date, Email, Name, Rating, Score
    // Select City through Email (indices 2–4) via Shift+Click
    const cityOpt = canvas.getByRole("option", { name: "City" });
    const emailOpt = canvas.getByRole("option", { name: "Email" });
    await user.click(cityOpt);
    await user.keyboard("{Shift>}");
    await user.click(emailOpt);
    await user.keyboard("{/Shift}");
    await expect(cityOpt).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("option", { name: "Date" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(emailOpt).toHaveAttribute("aria-selected", "true");

    // Move selection Down
    await user.click(canvas.getByRole("button", { name: "Down" }));
    const afterMultiDown = getOptionLabels();
    // City(2),Date(3),Email(4) → indices 3,4,5
    await expect(afterMultiDown[3]).toBe("City");
    await expect(afterMultiDown[4]).toBe("Date");
    await expect(afterMultiDown[5]).toBe("Email");

    // Move them Up to restore
    await user.click(canvas.getByRole("button", { name: "Up" }));
    const afterMultiUp = getOptionLabels();
    await expect(afterMultiUp[2]).toBe("City");
    await expect(afterMultiUp[3]).toBe("Date");
    await expect(afterMultiUp[4]).toBe("Email");

    // Move to Top — all three should be at the start
    await user.click(canvas.getByRole("button", { name: "Top" }));
    const afterMultiTop = getOptionLabels();
    await expect(afterMultiTop[0]).toBe("City");
    await expect(afterMultiTop[1]).toBe("Date");
    await expect(afterMultiTop[2]).toBe("Email");

    // Move to Bottom — all three should be at the end
    await user.click(canvas.getByRole("button", { name: "Bottom" }));
    const afterMultiBottom = getOptionLabels();
    await expect(afterMultiBottom[afterMultiBottom.length - 3]).toBe("City");
    await expect(afterMultiBottom[afterMultiBottom.length - 2]).toBe("Date");
    await expect(afterMultiBottom[afterMultiBottom.length - 1]).toBe("Email");

    // --- Non-contiguous multi-selection move (Meta+Click) ---

    // Reset to known order first
    await user.click(canvas.getByRole("button", { name: "A – Z" }));
    // Order: Active, Age, City, Date, Email, Name, Rating, Score

    // Select "Age" (index 1), then Meta+Click "Name" (index 5)
    const ageOpt = canvas.getByRole("option", { name: "Age" });
    const nameOpt = canvas.getByRole("option", { name: "Name" });
    await user.click(ageOpt);
    await user.keyboard("{Meta>}");
    await user.click(nameOpt);
    await user.keyboard("{/Meta}");

    // Meta+Click is debounced — findByRole auto-waits for selected state
    await canvas.findByRole("option", { name: "Age", selected: true });
    await canvas.findByRole("option", { name: "Name", selected: true });

    // Move to Top
    await user.click(canvas.getByRole("button", { name: "Top" }));
    const afterNcTop = getOptionLabels();
    await expect(afterNcTop[0]).toBe("Age");
    await expect(afterNcTop[1]).toBe("Name");
  },
};

export const WithSpecialItem: Story = {
  args: {
    possibleValues: [
      ...baseOptions,
      {
        id: "any-unknown",
        text: "Any unknown columns",
        accessory: { type: "dataType", name: "unknown-datatype" },
        special: true,
      },
    ],
    modelValue: [...baseOrder, "any-unknown"],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    const getOptionLabels = () =>
      canvas.getAllByRole("option").map((el) => el.textContent?.trim() ?? "");

    const anyUnknown = canvas.getByRole("option", {
      name: "Any unknown columns",
    });
    await expect(anyUnknown).toBeInTheDocument();

    // Select it and move to top
    await user.click(anyUnknown);
    await expect(anyUnknown).toHaveAttribute("aria-selected", "true");
    await user.click(canvas.getByRole("button", { name: "Top" }));
    const afterTop = getOptionLabels();
    await expect(afterTop[0]).toBe("Any unknown columns");

    // Move it back to bottom
    await user.click(canvas.getByRole("button", { name: "Bottom" }));
    const afterBottom = getOptionLabels();
    await expect(afterBottom[afterBottom.length - 1]).toBe(
      "Any unknown columns",
    );
  },
};

export const EmptyList: Story = {
  args: {
    possibleValues: [],
    modelValue: [],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText("No entries in this list"),
    ).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const listbox = canvas.getByRole("listbox");
    await expect(listbox).toHaveAttribute("aria-disabled", "true");

    // All move buttons should be disabled
    const topButton = canvas.getByRole("button", { name: "Top" });
    await expect(topButton).toBeDisabled();
    const bottomButton = canvas.getByRole("button", { name: "Bottom" });
    await expect(bottomButton).toBeDisabled();
    const upButton = canvas.getByRole("button", { name: "Up" });
    await expect(upButton).toBeDisabled();
    const downButton = canvas.getByRole("button", { name: "Down" });
    await expect(downButton).toBeDisabled();

    // Sort buttons should be disabled
    await expect(canvas.getByRole("button", { name: "A – Z" })).toBeDisabled();
    await expect(
      canvas.getByRole("button", { name: "Reset all" }),
    ).toBeDisabled();
  },
};

export const Error: Story = {
  args: {
    error: true,
    subText: "Please select at least one column",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const listbox = canvas.getByRole("listbox");
    await expect(listbox).toHaveAttribute("aria-invalid", "true");
  },
};

export const MissingValues: Story = {
  args: {
    possibleValues: baseOptions.slice(0, 5),
    modelValue: [
      ...baseOptions.slice(0, 5).map((o) => o.id),
      "col-removed",
      "col-deleted",
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const user = userEvent.setup();

    const getOptionLabels = () =>
      canvas.getAllByRole("option").map((el) => el.textContent?.trim() ?? "");

    // Missing items should appear in the list with "(Missing)" prefix
    const missingOption = canvas.getByRole("option", {
      name: /\(Missing\)col-removed/,
    });
    await expect(missingOption).toBeInTheDocument();
    await expect(
      canvas.getByRole("option", { name: /\(Missing\)col-deleted/ }),
    ).toBeInTheDocument();

    // Missing items can be selected and moved
    await user.click(missingOption);
    await expect(missingOption).toHaveAttribute("aria-selected", "true");
    await user.click(canvas.getByRole("button", { name: "Top" }));

    const labels = getOptionLabels();
    await expect(labels[0]).toContain("col-removed");

    // Sort A-Z to change order
    await user.click(canvas.getByRole("button", { name: "A – Z" }));

    // Reset restores possibleValues order (missing IDs are dropped)
    await user.click(canvas.getByRole("button", { name: "Reset all" }));
    const afterReset = getOptionLabels();
    const possibleLabels = baseOptions.slice(0, 5).map((o) => o.text);
    await expect(afterReset).toEqual(possibleLabels);
  },
};

export const TextOverflow: Story = {
  ...buildTextOverflowStory({
    component: KdsSortableListBox,
    width: 300,
  }),
  args: {
    possibleValues: [
      {
        id: "long",
        text: "A very long column name that should overflow and be truncated properly",
        accessory: { type: "dataType", name: "string-datatype" },
      },
      ...baseOptions,
    ],
    modelValue: ["long", ...baseOrder],
    label: "Columns with a very long label that should overflow",
  },
};

const designComparatorOptions: KdsSortableListBoxOption[] = [
  ...Array.from(
    { length: 12 },
    (_, i): KdsSortableListBoxOption => ({
      id: `col-${i + 1}`,
      text: "Column",
      accessory: { type: "dataType", name: "string-datatype" },
    }),
  ),
  {
    id: "any-unknown",
    text: "Any unknown columns",
    accessory: { type: "dataType", name: "unknown-datatype" },
    special: true,
  },
];

export const DesignComparator: Story = buildDesignComparatorStory({
  component: KdsSortableListBox,
  wrapperStyle: { width: "300px" },
  designsToCompare: {
    Default: {
      props: {
        possibleValues: designComparatorOptions,
        modelValue: designComparatorOptions.map((o) => o.id),
        label: "{Label}",
        description: "Info",
      },
      variants: {
        // Figma design includes drag handles (not yet implemented), shifting content ~12px right
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=22585-106304":
          { parameters: { figmaOffset: { x: -12 } } },
      },
    },
  },
});

export const AllCombinations: Story = buildAllCombinationsStory({
  component: KdsSortableListBox,
  combinationsProps: [
    {
      possibleValues: [baseOptions],
      modelValue: [baseOrder],
      label: ["Columns"],
      disabled: [false, true],
      error: [false, true],
    },
  ],
  pseudoStates: ["hover", "focus-visible"],
  columns: 2,
  parameters: {
    a11y: {
      config: {
        rules: [{ id: "scrollable-region-focusable", enabled: false }],
      },
    },
  },
});
