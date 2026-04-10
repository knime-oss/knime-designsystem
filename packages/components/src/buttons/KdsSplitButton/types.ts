import type { KdsMenuItem } from "../KdsMenuButton/types";
import type { KdsButtonCommonProps, WithLabelAndIcons } from "../types";

/**
 * KdsSplitButton component props
 */
export type KdsSplitButtonProps = KdsButtonCommonProps &
  WithLabelAndIcons & {
    /**
     * Items rendered in the menu.
     * Every item is dispatched through the `itemClick` event.
     */
    items: KdsMenuItem[];

    /**
     * Maximum height for the menu (CSS value, e.g. "200px").
     */
    menuMaxHeight?: string;
  };

/**
 * Testers
 */

// minimal: just a label and one item
propTypeTester<KdsSplitButtonProps>({
  label: "Save",
  items: [{ id: "save-as", text: "Save as" }],
});

// icon-only primary button
propTypeTester<KdsSplitButtonProps>({
  leadingIcon: "placeholder",
  ariaLabel: "Save",
  items: [{ id: "save-as", text: "Save as" }],
});

// with all optional props (no href/to allowed)
propTypeTester<KdsSplitButtonProps>({
  label: "Save",
  variant: "outlined",
  size: "large",
  disabled: true,
  leadingIcon: "placeholder",
  items: [
    { id: "save-as", text: "Save as" },
    { id: "export", text: "Export" },
  ],
  menuMaxHeight: "200px",
});

// @ts-expect-error - label or leadingIcon+ariaLabel is required
propTypeTester<KdsSplitButtonProps>({
  items: [],
});
