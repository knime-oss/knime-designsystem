import type { KdsFormFieldProps } from "../../types";
import type { KdsMultiSelectListBoxOption } from "../MultiSelectListBox/types";

export type KdsSortableListBoxOption = KdsMultiSelectListBoxOption;

export type KdsSortableListBoxProps = {
  /** All available options with their metadata. The display order is determined by the v-model. */
  possibleValues: KdsSortableListBoxOption[];
  /** Whether the list box is disabled */
  disabled?: boolean;
} & KdsFormFieldProps;
