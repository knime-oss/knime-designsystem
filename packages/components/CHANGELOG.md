# @knime/kds-components

## 0.23.1

### Patch Changes

- 95a7bcb: `KdsMultiSelectDropdown`: hide search when there are less than 12 items
- 999bf3f: KDS-828: Do not shrink list items
- 29f0609: KDS-825: Add disabled state support to KdsEmptyState component
- 44d71b8: add secondary button to `KdsEmptyState`
- 7ef48e2: `KdsMultiSelectDropdown`: placeholder hint about the possibility to add values if `allowNewValues` is enabled
  - @knime/kds-styles@0.23.1

## 0.23.0

### Minor Changes

- 2baec11: BREAKING CHANGES in `KdsSplitButton`:
  - rename prop `alternativeActions` to `items`
  - rename event `clickItem` to `itemClick`

### Patch Changes

- 6d65dfc: Add KdsPanelHeader
- 3b5af0a: Add KdsPanelButtonBar
- ee5dd66: Add `KdsResponsiveButtonGroup`
  - @knime/kds-styles@0.23.0

## 0.22.3

### Patch Changes

- c29a731: Add alpha support to color picker
- 5db8e0a: Add KdsSortableListBox
- adbdbde: Remove `KdsMultiSelectListBox` from public exports (internal use only)
  - @knime/kds-styles@0.22.3

## 0.22.2

### Patch Changes

- 9c0a790: KDS-808: Fix multi-selection preservation in CEF 128 Shadow DOM blur→re-focus cycle
- 14a8b70: KDS-810: Implement deduplication for list items in KdsListContainer
  - @knime/kds-styles@0.22.2

## 0.22.1

### Patch Changes

- 360e7fe: KDS-804: Hide search field in dropdowns with fewer than 12 options
- 38c334e: KDS-812: Add min-height to ListItem to ensure consistent item sizing
- 6918fb7: KDS-819: Close dropdown on item selection
  - @knime/kds-styles@0.22.1

## 0.22.0

### Minor Changes

- 179febb: BREAKING CHANGE: Change KdsPatternInput so its v-model keeps the visible pattern text and the compiled regex string is emitted via the `update:regex` event.

  Migrate v-model="regex" to @update:regex="regex = $event".

### Patch Changes

- dcd74a8: Added KdsSplitButton component
- 3398e4e: Add `KdsLoadingSkeleton`
- a6aeb00: Fix KdsMenuButton keyboard focus handling and add a reusable internal menu container.
- 27e5a9a: Set download prop default to undefined
- 01f666c: SearchInput results popover width matches the input width
- 179febb: Add KdsTwinList component
  - @knime/kds-styles@0.22.0

## 0.21.0

### Minor Changes

- 78beddc: Add `KdsLink`.

  Also narrow `KdsLinkButton` navigation typing to string `to` values.

### Patch Changes

- @knime/kds-styles@0.21.0

## 0.20.1

### Patch Changes

- f61036d: Deprecate use of internal KdsLabel and KdsSubText, use fieldset for CheckboxGroup, RadioGroup and ValueSwitch components
- c4364a1: Add suggestions headline to KdsTextInput
  - @knime/kds-styles@0.20.1

## 0.20.0

### Minor Changes

- b441b9b: BREAKING CHANGE: Fix type emissions, this might surface previously hidden type errors for consumers

### Patch Changes

- 072cb40: Add KdsMultiSelectListBox component
  - @knime/kds-styles@0.20.0

## 0.19.0

### Minor Changes

- 4f46db6: Add KdsTabBar component for horizontal tab navigation with icon hiding on overflow

### Patch Changes

- Updated dependencies [a6ff5a2]
- Updated dependencies [2448ae0]
  - @knime/kds-styles@0.19.0

## 0.18.4

### Patch Changes

- Updated dependencies [d24f2f9]
  - @knime/kds-styles@0.18.4

## 0.18.3

### Patch Changes

- c7e51c8: VariablePopover: Limit height
- Updated dependencies [522fb56]
  - @knime/kds-styles@0.18.3

## 0.18.2

### Patch Changes

- 34d9375: Allow empty values in KdsDropdown and KdsMultiSelectDropdown
- 4634bd0: KdsLabel: Clicking between the label and input is now treated as a click on the label, avoiding an unclickable gap.
- f3abe32: KDS-805: useIcon: change from try/catch to .catch to avoid uncaught AbortError of import()
- c4e2073: KdsTextInput: Extend props by suggestions prop to have auto completion
  - @knime/kds-styles@0.18.2

## 0.18.1

### Patch Changes

- 920024a: Add UsernameInput and PasswordInput components
  - @knime/kds-styles@0.18.1

## 0.18.0

### Minor Changes

- 7ddea9a: BREAKING CHANGE: KdsSearchInput: Emit result-click with undefined when no result value is selected

### Patch Changes

- fdf7787: KDS-768: Enhance KdsNumberInput component with pointer events for step buttons and keyboard support
  - @knime/kds-styles@0.18.0

## 0.17.2

### Patch Changes

- f74783c: Add `results` and `resultsMaxHeight` props to `KdsSearchInput`
  - @knime/kds-styles@0.17.2

## 0.17.1

### Patch Changes

- b426967: Export DateInput
- bf0687a: KdsMultiSelectDropdown: Show label when only one was selected
  - @knime/kds-styles@0.17.1

## 0.17.0

### Minor Changes

- 4dc910c: BREAKING CHANGE: KdsDropdown now treats empty string as unselected instead of null.

### Patch Changes

- a13647a: Add KdsDateTimeFormatInput component
- 7a27ed8: add KdsDateInput
- 1877bdd: Add new `KdsMultiSelectDropdown` form component.
- f421a2c: Kds 790 improve colors of live status
- Updated dependencies [f421a2c]
  - @knime/kds-styles@0.17.0

## 0.16.1

### Patch Changes

- a0f4960: Add KdsMenuButton
- 7cec5ea: Allow opening the color picker by clicking the color swatch
- Updated dependencies [a0f4960]
  - @knime/kds-styles@0.16.1

## 0.16.0

### Minor Changes

- ddc7917: Apply consistent naming convention for component props.

  BREAKING CHANGE: The following component props have been renamed:
  - `KdsBadge`: `icon` → `leadingIcon`
  - `KdsInlineMessage`: `title` → `headline`
  - `KdsInlineMessage`: `message` → `description`
  - `KdsModal`: `icon` → `leadingIcon`
  - `KdsModal`: `title` → `headline`

### Patch Changes

- 38660e2: KdsEmptyState: Add loading spinner support
- 240843d: KdsDropdown, KdsListContainer: Add loading state
  - @knime/kds-styles@0.16.0

## 0.15.1

### Patch Changes

- e324127: Add KdsInlineMessage
  - @knime/kds-styles@0.15.1

## 0.15.0

### Minor Changes

- 8546ad7: BREAKING CHANGE: Removed required, readonly, and name props from all input fields

### Patch Changes

- c054e1c: Add `disabled` prop to `KdsDataType` and `KdsIcon` components
- be6e1c5: Add KdsDropdown component
- 940ee0f: Fix slight misalignment of color swatch in color input
  - @knime/kds-styles@0.15.0

## 0.14.0

### Minor Changes

- 89d3eb1: Add KDSColorInput with ColorPicker functionality

### Patch Changes

- @knime/kds-styles@0.14.0

## 0.13.2

### Patch Changes

- Updated dependencies [3d9c68c]
  - @knime/kds-styles@0.13.2

## 0.13.1

### Patch Changes

- 85b57f8: Add KdsBadge
  - @knime/kds-styles@0.13.1

## 0.13.0

### Minor Changes

- 208eb81: Add kds.color.TextHighlight.background.default token

### Patch Changes

- Updated dependencies [208eb81]
  - @knime/kds-styles@0.13.0

## 0.12.0

### Minor Changes

- def0784: BREAKING CHANGE: KdsPopover is no longer exported

### Patch Changes

- @knime/kds-styles@0.12.0

## 0.11.0

### Minor Changes

- f6168a5: BREAKING CHANGE: KdsEmptyState grouped button props. Previously, the component exposed multiple prefixed button props (for example `buttonVariant`, `buttonSize`, `buttonDisabled`, `buttonLeadingIcon`, `buttonTrailingIcon`, `buttonAriaLabel`, `buttonLabel`, `buttonTo`, `buttonTitle`, `buttonDestructive`, `buttonTarget`, `buttonRel`, `buttonDownload`). To migrate, replace these props with the new nested `button` prop as follows:
  - `buttonVariant` → `button.variant`
  - `buttonSize` → `button.size`
  - `buttonDisabled` → `button.disabled`
  - `buttonLeadingIcon` → `button.leadingIcon`
  - `buttonTrailingIcon` → `button.trailingIcon`
  - `buttonAriaLabel` → `button.ariaLabel`
  - `buttonLabel` → `button.label`
  - `buttonTo` → `button.to`
  - `buttonTitle` → `button.title`
  - `buttonDestructive` → `button.destructive`
  - `buttonTarget` → `button.target`
  - `buttonRel` → `button.rel`
  - `buttonDownload` → `button.download`

  Additionally, the helper types `PrefixedKdsButtonProps*` and `PrefixedKdsLinkButtonProps*` are no longer exported; if you relied on them, please inline the corresponding props in your own types or migrate to the new `KdsEmptyState` button prop shape.

- f7a8ce8: BREAKING CHANGE: Rename KdsCard to KdsCardClickable

### Patch Changes

- a1ffdb4: KDS-659: Let the KdsModal body grow to fix modal full size does not take up all space
  - @knime/kds-styles@0.11.0

## 0.10.0

### Minor Changes

- b2f685c: BREAKING CHANGE: KdsPopover needs an accessible name. Prop popoverAriaLabel is required

### Patch Changes

- b2f685c: InfoPopover: Remove unintended line break rendering
- 5a8d642: KdsCheckbox and KdsRadioButton: Remove unwanted padding to align control with text
  - @knime/kds-styles@0.10.0

## 0.9.1

### Patch Changes

- b999539: supply timeout for modal to clear active config on closed
  - @knime/kds-styles@0.9.1

## 0.9.0

### Minor Changes

- 284f899: BREAKING CHANGES: Remove native (UA) default styling from `KdsPopover` so it is a purely positioned container. Swapped right and left `placement` values to align with other frameworks.
  - When using the `content` prop, default KDS surface styling (background, radius, shadow, padding) is applied automatically.
  - When using the default slot, no styling is applied - wrap your content with your own styled container.
  - The `placement` prop values for right and left are swapped to be more intuitive. For example, old `bottom-right` becomes `bottom-left` and old `bottom-left` becomes `bottom-right`.

### Patch Changes

- 72fbdc8: Expose focus for all input fields
- 284f899: KdsLabel: Add optional description prop
- 284f899: Wire `KdsVariableToggleButton` to open a flow-variable popover and add internal `VariablePopover` building block.
  - @knime/kds-styles@0.9.0

## 0.8.0

### Minor Changes

- 8c5a7a8: KdsNumberInput: Hardcode en-US as locale to avoid localization problems
- 521d7f6: add KdsCard component

### Patch Changes

- c47c4fb: Add KdsLiveStatus component
- 9fd5725: Export enums
  - @knime/kds-styles@0.8.0

## 0.7.0

### Minor Changes

- 17173f0: Remove the KdsPopover built-in padding and the `paddingSize` prop (including its padding variants). KdsPopover now renders without padding by default; add any required padding via your own content or wrapper element.
- dd3ec59: KdsLoadingSpinner: rename style prop to variant

### Patch Changes

- edd5591: Add KdsPopover component
- 28d3e52: Add KdsTextarea component
- 4e8626e: KdsSearchInput: expose focus method
- d91ed13: Add KdsColorSwatch and KdsAvatar components
  - @knime/kds-styles@0.7.0

## 0.6.7

### Patch Changes

- 81dfa5a: Add KdsTextInput, KdsSearchInput, KdsNumberInput, KdsPatternInput
- Updated dependencies [22a6cad]
  - @knime/kds-styles@0.6.7

## 0.6.6

### Patch Changes

- Updated dependencies [0454c56]
  - @knime/kds-styles@0.6.6

## 0.6.5

### Patch Changes

- 2d2c5ec: KdsCheckboxGroup: Add error prop
  - @knime/kds-styles@0.6.5

## 0.6.4

### Patch Changes

- Updated dependencies [73b16d3]
  - @knime/kds-styles@0.6.4

## 0.6.3

### Patch Changes

- d6f2baa: Add KdsEmptyState component
  - @knime/kds-styles@0.6.3

## 0.6.2

### Patch Changes

- 27f4733: Fix Checkbox taking unnecessary space when subtext is absent
  - @knime/kds-styles@0.6.2

## 0.6.1

### Patch Changes

- 44d9726: Readd missing KdsDataType export
  - @knime/kds-styles@0.6.1

## 0.6.0

### Minor Changes

- b92aa44: KdsCheckbox: Require title when no label is set
- b92aa44: Renamed ConfirmModalConfig doNotAskAgain helperText to subText and removed title

### Patch Changes

- 8b25fa3: Add KdsInfoToggleButton component
- 8b25fa3: Add KdsVariableToggleButton
- e851b0c: Fix rendering of xsmall icons on non-HiDPI screens
- b92aa44: Add KdsCheckboxGroup component
- 810302b: Add KdsProgressButton component
  - @knime/kds-styles@0.6.0

## 0.5.10

### Patch Changes

- 382c8d0: Remove undefined from RadioButtonGroup and ValueSwitch model emissions
  - @knime/kds-styles@0.5.10

## 0.5.9

### Patch Changes

- a49aa87: Fix border for KdsValueSwitch
- Updated dependencies [a49aa87]
  - @knime/kds-styles@0.5.9

## 0.5.8

### Patch Changes

- Updated dependencies [904359b]
  - @knime/kds-styles@0.5.8

## 0.5.7

### Patch Changes

- 1bf37b9: Add KdsValueSwitch component
  - @knime/kds-styles@0.5.7

## 0.5.6

### Patch Changes

- ca85c24: KDS-659: change kds modal body from grid to flex to avoid safari always full height bug
- Updated dependencies [80de341]
- Updated dependencies [eccfa4f]
  - @knime/kds-styles@0.5.6

## 0.5.5

### Patch Changes

- c81ec62: Use default cursor for disabled states
- c69baf5: Add KdsRadioButton and KdsRadioButtonGroup components
  - @knime/kds-styles@0.5.5

## 0.5.4

### Patch Changes

- cea2454: KDS-433: loading spinner add missing export
  - @knime/kds-styles@0.5.4

## 0.5.3

### Patch Changes

- b18e89a: KDS-433: add LoadingSpinner
- Updated dependencies [b54fab7]
  - @knime/kds-styles@0.5.3

## 0.5.2

### Patch Changes

- 345ee08: Require aria-labels for icon only buttons, add title as optional prop
  - @knime/kds-styles@0.5.2

## 0.5.1

### Patch Changes

- fc72a47: Extend KdsModal API
  - add overflow prop to KdsModal
  - changed name of variant from default to padded
  - allow update configuration from within a component passed to showByTemplate()
  - add a context prop to config to send external data to the component rendered by showByTemplate()
  - @knime/kds-styles@0.5.1

## 0.5.0

### Minor Changes

- 2224c3e: KDS-545: Add KdsToggleButton

### Patch Changes

- @knime/kds-styles@0.5.0

## 0.4.2

### Patch Changes

- 80eb6aa: NXT-4191: KdsModal: use font-base-body-small instead of medium
  - @knime/kds-styles@0.4.2

## 0.4.1

### Patch Changes

- 8a22ca1: Add show and hide animations to KdsModal
  - @knime/kds-styles@0.4.1

## 0.4.0

### Patch Changes

- Updated dependencies [5bed877]
  - @knime/kds-styles@0.4.0

## 0.3.2

### Patch Changes

- 437a201: fix build output missing types for useKdsDynamicModal
  - @knime/kds-styles@0.3.2

## 0.3.1

### Patch Changes

- 9d430e5: KdsCheckbox: improve types by removing `generic="UNUSED"` as it caused issues with e.g. vue-test-utils
  - @knime/kds-styles@0.3.1

## 0.3.0

### Minor Changes

- 02bba28: Improve dialog api for dynamic/programmatic dialog creation.

  BREAKING CHANGE:
  - KdsModal now has a `body` slot that is what before was the `default` slot. The new `default` is replacing everything so use `body` now.
  - `useKdsConfirmDialog` has been renamed to `useKdsDynamicModal` and the `KdsConfirmDialog` became `KdsDynamicModalProvider`.

### Patch Changes

- @knime/kds-styles@0.3.0

## 0.2.1

### Patch Changes

- a9d7db4: KdsModal: fix double close event
  - @knime/kds-styles@0.2.1

## 0.2.0

### Minor Changes

- f5d429e: Add KdsModal components.

### Patch Changes

- @knime/kds-styles@0.2.0

## 0.1.1

### Patch Changes

- Updated dependencies [e381c07]
  - @knime/kds-styles@0.1.1

## 0.1.0

### Minor Changes

- 7531e8d: Renamed components, exported types and constants with a 'Kds' prefix.

  In particular the following mapping needs to be made to update to this version:

  ### Components:
  - Button -> KdsButton
  - LinkButton -> KdsLinkButton
  - Checkbox -> KdsCheckbox
  - Icon -> KdsIcon
  - DataType -> KdsDataType

  ### Utils:
  - useDarkMode -> useKdsDarkMode
  - useLegacyMode -> useKdsLegacyMode

  ### Constants:
  - sizes -> kdsSizes
  - buttonVariants -> kdsButtonVariants
  - iconSizes -> kdsIconSizes
  - dataTypeSizes -> kdsDataTypeSizes
  - iconNames -> kdsIconNames
  - typeIconNames -> kdsTypeIconNames
  - DARK_MODE_STORAGE_KEY -> KDS_DARK_MODE_STORAGE_KEY

  ### Types:
  - Size -> KdsSize
  - ButtonVariant -> KdsButtonVariant
  - ButtonProps -> KdsButtonProps
  - LinkButtonProps -> KdsLinkButtonProps
  - CheckboxProps -> KdsCheckboxProps
  - IconSize -> KdsIconSize
  - DataTypeSize -> KdsDataTypeSize
  - IconName -> KdsIconName
  - TypeIconName -> KdsTypeIconName
  - DarkModeType -> KdsDarkModeType

### Patch Changes

- @knime/kds-styles@0.1.0

## 0.0.16

### Patch Changes

- Updated dependencies [f43d7c8]
  - @knime/kds-styles@0.0.16

## 0.0.15

### Patch Changes

- Updated dependencies [6273d5e]
  - @knime/kds-styles@0.0.15

## 0.0.14

### Patch Changes

- 515b814: Add Checkbox component
- Updated dependencies [8469844]
  - @knime/kds-styles@0.0.14

## 0.0.13

### Patch Changes

- Updated dependencies [a277ce1]
  - @knime/kds-styles@0.0.13

## 0.0.12

### Patch Changes

- Updated dependencies [3c052ec]
  - @knime/kds-styles@0.0.12

## 0.0.11

### Patch Changes

- Updated dependencies [9575244]
  - @knime/kds-styles@0.0.11

## 0.0.10

### Patch Changes

- 16dfcf7: Improve button component API:
  - Remove `icon` prop in favor of `leadingIcon`. Makes prop combinations of Button
    easier to reason about.

- Updated dependencies [91a23d0]
  - @knime/kds-styles@0.0.10

## 0.0.9

### Patch Changes

- 6dff857: Improved tokens
- Updated dependencies [6dff857]
  - @knime/kds-styles@0.0.9
