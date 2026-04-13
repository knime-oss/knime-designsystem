import type { Meta, StoryObj } from "@storybook/vue3-vite";

import {
  buildAllCombinationsStory,
  buildDesignComparatorStory,
  buildTextOverflowStory,
} from "../../../test-utils/storybook.ts";

import DateTimeFormatPopover from "./DateTimeFormatPopover.vue";
import type { KdsDateTimeFormatEntry, KdsTemporalType } from "./types";

type Story = StoryObj<typeof DateTimeFormatPopover>;

const sampleDefaultFormats: KdsDateTimeFormatEntry[] = [
  {
    format: "yyyy-MM-dd",
    temporalType: "DATE",
    category: "STANDARD",
    example: "2025-08-30",
  },
  {
    format: "MM/dd/yyyy",
    temporalType: "DATE",
    category: "STANDARD",
    example: "08/30/2025",
  },
  {
    format: "dd.M.yy",
    temporalType: "DATE",
    category: "STANDARD",
    example: "30.8.25",
  },
  {
    format: "{Format}",
    temporalType: "DATE",
    category: "STANDARD",
    example: "{Example of today's date}",
  },
  {
    format: "yyyy-MM-dd HH:mm",
    temporalType: "DATE_TIME",
    category: "STANDARD",
    example: "2025-08-30 14:05",
  },
  {
    format: "HH:mm",
    temporalType: "TIME",
    category: "STANDARD",
    example: "14:05",
  },
  {
    format: "yyyy-MM-dd HH:mm XXX",
    temporalType: "ZONED_DATE_TIME",
    category: "STANDARD",
    example: "2025-08-30 14:05 +02:00",
  },
  {
    format: "dd.MM.yyyy",
    temporalType: "DATE",
    category: "EUROPEAN",
    example: "30.08.2025",
  },
  {
    format: "MM-dd-yyyy",
    temporalType: "DATE",
    category: "AMERICAN",
    example: "08-30-2025",
  },
];

const onlyDateAllowedFormats: KdsTemporalType[] = ["DATE"];

const meta: Meta<typeof DateTimeFormatPopover> = {
  title: "Form Fields/DateTimeFormatInput/DateTimeFormatPopover",
  component: DateTimeFormatPopover,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Popover content that lists available date and time formats and allows switching temporal type and locale/category.",
      },
    },
    design: {
      type: "figma",
      url: "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=6203-37391",
    },
  },
  argTypes: {
    selection: {
      control: "text",
      table: { category: "model" },
      description: "Currently selected format string.",
    },
    allowedFormats: {
      control: "object",
      table: { category: "props" },
      description:
        "Optional list of allowed temporal types (DATE, TIME, DATE_TIME, ZONED_DATE_TIME). If omitted, there are no restrictions.",
    },
    allDefaultFormats: {
      control: "object",
      table: { category: "props" },
    },
  },
  args: {
    selection: "MM/dd/yyyy",
    allowedFormats: undefined,
    allDefaultFormats: sampleDefaultFormats,
  },
};

export default meta;

export const Default: Story = {};

export const TextOverflow: Story = {
  ...buildTextOverflowStory({
    component: DateTimeFormatPopover,
    width: 260,
  }),
  args: {
    selection:
      "EEEE, MMMM dd, yyyy 'at' HH:mm:ss.SSS ZZZZ '('VV')'  [very-long-custom-suffix]",
    allDefaultFormats: [
      {
        format:
          "EEEE, MMMM dd, yyyy 'at' HH:mm:ss.SSS ZZZZ '('VV')'  [very-long-custom-suffix]",
        temporalType: "ZONED_DATE_TIME",
        category: "STANDARD",
        example:
          "Wednesday, September 30, 2025 at 14:05:09.123 Central European Summer Time (Europe/Berlin)  [very-long-custom-suffix]",
      },
      {
        format: "yyyy-MM-dd'T'HH:mm:ss.SSSSSSSSS OOOO '['VV']' GGGG cccc LLLL",
        temporalType: "ZONED_DATE_TIME",
        category: "STANDARD",
        example:
          "2025-09-30T14:05:09.123456789 GMT+02:00 [Europe/Berlin] Anno Domini Wednesday September",
      },
      {
        format: "EEEE, MMMM dd, yyyy 'at' HH:mm:ss.SSS ZZZZ '('VV')'",
        temporalType: "ZONED_DATE_TIME",
        category: "STANDARD",
        example:
          "Wednesday, September 30, 2025 at 14:05:09.123 Central European Summer Time (Europe/Berlin)",
      },
      {
        format: "yyyy-MM-dd'T'HH:mm:ss.SSSSSSSSS OOOO '['VV']' GGGG cccc",
        temporalType: "ZONED_DATE_TIME",
        category: "STANDARD",
        example:
          "2025-09-30T14:05:09.123456789 GMT+02:00 [Europe/Berlin] Anno Domini Wednesday",
      },
      {
        format:
          "EEEE, MMMM dd, yyyy 'at' HH:mm:ss.SSS ZZZZ  [very-long-custom-suffix]",
        temporalType: "ZONED_DATE_TIME",
        category: "STANDARD",
        example:
          "Wednesday, September 30, 2025 at 14:05:09.123 Central European Summer Time  [very-long-custom-suffix]",
      },
      {
        format: "yyyy-MM-dd'T'HH:mm:ss.SSSSSSSSS OOOO '['VV']' GGGG LLLL",
        temporalType: "ZONED_DATE_TIME",
        category: "STANDARD",
        example:
          "2025-09-30T14:05:09.123456789 GMT+02:00 [Europe/Berlin] Anno Domini September",
      },
      {
        format:
          "EEEE, MMMM dd, yyyy 'at' HH:mm:ss.SSS ZZZZ '('VV')' [very-long-custom-suffix]",
        temporalType: "ZONED_DATE_TIME",
        category: "STANDARD",
        example:
          "Wednesday, September 30, 2025 at 14:05:09.123 Central European Summer Time (Europe/Berlin) [very-long-custom-suffix]",
      },
      {
        format: "yyyy-MM-dd'T'HH:mm:ss.SSSSSSSSS OOOO '['VV']' cccc LLLL",
        temporalType: "ZONED_DATE_TIME",
        category: "STANDARD",
        example:
          "2025-09-30T14:05:09.123456789 GMT+02:00 [Europe/Berlin] Wednesday September",
      },
      {
        format:
          "EEEE, MMMM dd, yyyy 'at' HH:mm:ss.SSS ZZZZ '('VV')'   [very-long-custom-suffix]",
        temporalType: "ZONED_DATE_TIME",
        category: "STANDARD",
        example:
          "Wednesday, September 30, 2025 at 14:05:09.123 Central European Summer Time (Europe/Berlin)   [very-long-custom-suffix]",
      },
      {
        format: "yyyy-MM-dd'T'HH:mm:ss.SSSSSSSSS OOOO '['VV']' GGGG cccc LLLL",
        temporalType: "ZONED_DATE_TIME",
        category: "STANDARD",
        example:
          "2025-09-30T14:05:09.123456789 GMT+02:00 [Europe/Berlin] Anno Domini Wednesday September",
      },
      {
        format: "EEEE, dd. MMMM yyyy 'um' HH:mm:ss 'Uhr' ZZZZ",
        temporalType: "DATE_TIME",
        category: "EUROPEAN",
        example:
          "Mittwoch, 30. September 2025 um 14:05:09 Uhr Mitteleuropäische Sommerzeit",
      },
      {
        format:
          "cccc, LLLL dd, yyyy hh:mm:ss.SSSSSSSSS a OOOO '['VV']' long-overflow-text",
        temporalType: "DATE_TIME",
        category: "AMERICAN",
        example:
          "Wednesday, September 30, 2025 02:05:09.123456789 PM GMT+02:00 [Europe/Berlin] long-overflow-text",
      },
      {
        format: "EEEE, dd MMMM yyyy GGGG 'extended date with era'",
        temporalType: "DATE",
        category: "EUROPEAN",
        example:
          "Wednesday, 30 September 2025 Anno Domini extended date with era",
      },
      {
        format: "HH:mm:ss.SSSSSSSSS OOOO '(nanosecond precision)'",
        temporalType: "TIME",
        category: "STANDARD",
        example: "14:05:09.123456789 GMT+02:00 (nanosecond precision)",
      },
    ],
  },
};

export const DesignComparator: StoryObj<typeof DateTimeFormatPopover> =
  buildDesignComparatorStory({
    component: DateTimeFormatPopover,
    designsToCompare: {
      DateTimeFormatPopover: {
        props: {
          allDefaultFormats: sampleDefaultFormats,
        },
        variants: {
          "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=6203-37302":
            {
              selection: "MM/dd/yyyy",
              parameters: { figmaOffset: { x: -20, y: -20 } },
            },
          "https://www.figma.com/design/AqT6Q5R4KyYqUb6n5uO2XE/%F0%9F%A7%A9-kds-Components?node-id=6203-37392":
            {
              selection: "",
              parameters: { figmaOffset: { x: -20, y: -20 } },
            },
        },
      },
    },
  });

export const AllCombinations: Story = buildAllCombinationsStory({
  component: DateTimeFormatPopover,
  columns: 3,
  combinationsProps: {
    default: {
      allDefaultFormats: [sampleDefaultFormats],
      allowedFormats: [undefined, onlyDateAllowedFormats],
      selection: ["", "MM/dd/yyyy"],
    },
    combinations: [],
  },
  pseudoStates: ["hover", "focus-visible"],
});
