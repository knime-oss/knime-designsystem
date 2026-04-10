import type { KdsMenuItem } from "../../forms/_helper/MenuContainer/types";
import type { KdsToggleButtonProps } from "../KdsToggleButton";

export type { KdsMenuItem } from "../../forms/_helper/MenuContainer/types";

export type KdsMenuButtonProps = KdsToggleButtonProps & {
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
