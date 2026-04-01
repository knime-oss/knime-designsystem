import { ref, watchEffect } from "vue";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { useArgs } from "storybook/preview-api";
import { expect, userEvent, within } from "storybook/test";

import {
  buildAllCombinationsStory,
  buildDesignComparatorStory,
  buildTextOverflowStory,
} from "../../../../test-utils/storybook.ts";

import ColorPicker from "./ColorPicker.vue";

type Story = StoryObj<typeof ColorPicker>;

const meta: Meta<typeof ColorPicker> = {
  title: "Form Fields/ColorInput/ColorPicker",
  component: ColorPicker,
  tags: ["autodocs"],
  argTypes: {
    modelValue: {
      control: { type: "text" },
      description:
        "The selected color as a hex string (e.g. #5148E5 or #5148E5CC)",
      table: { category: "model" },
    },
  },
  args: {
    modelValue: "#5148E5",
  },
};

export default meta;

export const Default: Story = {
  render: (args) => {
    const [, updateArgs] = useArgs();
    return {
      components: { ColorPicker },
      setup() {
        const modelValue = ref(args.modelValue);
        watchEffect(() => (modelValue.value = args.modelValue));
        watchEffect(() => updateArgs({ modelValue: modelValue.value }));
        return { args, modelValue };
      },
      template: '<ColorPicker v-bind="args" v-model="modelValue" />',
    };
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    const user = userEvent.setup();
    const colorspaceSlider = canvas.getByRole("slider", {
      name: "Color selection",
    });
    const hueSlider = canvas.getByRole("slider", { name: "Hue" });
    const alphaSlider = canvas.getByRole("slider", { name: "Alpha" });
    const textInput = canvas.getByRole("textbox", {
      name: "Color hex value",
    });
    const alphaNumberInput = canvas.getByRole("spinbutton", {
      name: "Alpha percentage",
    });

    await step(
      "Keyboard: adjust colorspace saturation and brightness",
      async () => {
        colorspaceSlider.focus();
        await expect(colorspaceSlider).toHaveFocus();

        const initialValueText =
          colorspaceSlider.getAttribute("aria-valuetext")!;

        await user.keyboard("{ArrowRight}");
        await expect(colorspaceSlider.getAttribute("aria-valuetext")).not.toBe(
          initialValueText,
        );

        await user.keyboard("{ArrowDown}");
        await expect(colorspaceSlider.getAttribute("aria-valuetext")).not.toBe(
          initialValueText,
        );
      },
    );

    await step("Keyboard: adjust hue", async () => {
      hueSlider.focus();
      await expect(hueSlider).toHaveFocus();

      const initialHue = Number(hueSlider.getAttribute("aria-valuenow"));

      await user.keyboard("{ArrowRight}");
      const updatedHue = Number(hueSlider.getAttribute("aria-valuenow"));
      expect(updatedHue).toBe(initialHue + 1);

      await user.keyboard("{ArrowLeft}");
      const restoredHue = Number(hueSlider.getAttribute("aria-valuenow"));
      expect(restoredHue).toBe(initialHue);
    });

    await step("Mouse: click on colorspace slider", async () => {
      const valueBefore = colorspaceSlider.getAttribute("aria-valuetext")!;

      await user.click(colorspaceSlider);

      await expect(colorspaceSlider.getAttribute("aria-valuetext")).not.toBe(
        valueBefore,
      );
    });

    await step("Mouse: click on hue slider", async () => {
      const hueBefore = Number(hueSlider.getAttribute("aria-valuenow"));

      await user.click(hueSlider);

      const hueAfter = Number(hueSlider.getAttribute("aria-valuenow"));
      expect(hueAfter).not.toBe(hueBefore);
    });

    await step("Keyboard: adjust alpha", async () => {
      alphaSlider.focus();
      await expect(alphaSlider).toHaveFocus();

      const initialAlpha = Number(alphaSlider.getAttribute("aria-valuenow"));

      await user.keyboard("{ArrowLeft}");
      const updatedAlpha = Number(alphaSlider.getAttribute("aria-valuenow"));
      expect(updatedAlpha).toBe(Math.max(initialAlpha - 1, 0));

      await user.keyboard("{ArrowRight}");
      const restoredAlpha = Number(alphaSlider.getAttribute("aria-valuenow"));
      expect(restoredAlpha).toBe(initialAlpha);
    });

    await step("Mouse: click on alpha slider", async () => {
      const alphaBefore = Number(alphaSlider.getAttribute("aria-valuenow"));

      await user.click(alphaSlider);

      const alphaAfter = Number(alphaSlider.getAttribute("aria-valuenow"));
      expect(alphaAfter).not.toBe(alphaBefore);
    });

    await step(
      "Mouse: type an 8-digit hex value into the text input",
      async () => {
        await user.click(textInput);
        await user.clear(textInput);
        await user.type(textInput, "#FF660080");

        // The text input is RGB-only; alpha is controlled via the numeric input and directly converted.
        await expect(textInput).toHaveValue("#FF6600");
      },
    );

    await step("Mouse: update alpha via percentage input", async () => {
      await user.click(alphaNumberInput);
      await user.clear(alphaNumberInput);
      await user.type(alphaNumberInput, "25");

      await expect(alphaNumberInput).toHaveValue("25");
      await expect(alphaSlider.getAttribute("aria-valuenow")).toBe("25");
    });

    await step("Keyboard: increase alpha via percentage input", async () => {
      alphaNumberInput.focus();
      await expect(alphaNumberInput).toHaveFocus();

      await user.keyboard("{ArrowUp}");
      await expect(alphaNumberInput).toHaveValue("26");
      await expect(alphaSlider.getAttribute("aria-valuenow")).toBe("26");
    });

    await step(
      "Mouse: type a 6-digit hex value into the text input",
      async () => {
        await user.click(textInput);
        await user.clear(textInput);
        await user.type(textInput, "#00CCAA");
        await expect(textInput).toHaveValue("#00CCAA");
      },
    );
  },
};

export const TextOverflow: Story = {
  ...buildTextOverflowStory({
    component: ColorPicker,
    width: 150,
  }),
  args: {
    modelValue: "#5148E5",
  },
};

export const DesignComparator: Story = buildDesignComparatorStory({
  component: ColorPicker,
  wrapperStyle: "width: 230px",
  designsToCompare: {
    ".ColorPicker": {
      props: {},
      variants: {
        "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=15831-421352":
          {
            modelValue: "#5148E5",
            parameters: {
              figmaOffset: { x: -20, y: -20 },
            },
          },
      },
    },
  },
});

export const AllCombinations: Story = buildAllCombinationsStory({
  component: ColorPicker,
  combinationsProps: [
    {
      modelValue: ["#FF0000", "#00FF0080", "#0000FF1A", ""],
    },
  ],
  pseudoStates: ["hover", "focus"],
});
