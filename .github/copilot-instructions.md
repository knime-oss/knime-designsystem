## Project Overview

The KNIME Design System is a Vue3 TypeScript monorepo providing design tokens, icons, and reusable components for KNIME applications. It includes 3 packages: @knime/kds-styles (tokens/icons), @knime/kds-components (Vue components), and @knime/kds-documentation (Storybook docs).

**Trust these instructions** - only search/explore if information is incomplete or contradicts your findings.

## Important commands

1. **Setup (required first time)**: `pnpm install` (takes ~7s, creates node_modules + installs packages)
2. **Build**: `pnpm build` (takes ~3s)
3. **Type check**: `pnpm type-check` (runs TypeScript type checks)
4. **Linting**: `pnpm lint` (runs ESLint + Stylelint with --fix, may show warnings about TODO comments)
5. **Linting JS**: `pnpm lint:js --fix` (runs only ESLint with --fix)
6. **Linting CSS**: `pnpm lint:css --fix` (runs only Stylelint with --fix)
7. **Testing**: `pnpm test:unit` (runs Vitest unit tests)
8. **Storybook play tests**: `pnpm test:storybook` (runs Storybook interaction tests via Vitest, takes several minutes)
9. **Formatting**: `pnpm format` (runs Prettier with --write)

**ALWAYS UPDATE DOCUMENTATION AND RUN TYPE CHECKS, LINTING, UNIT TESTS AND FORMATTING AFTER EACH CHANGE!**

**ALWAYS RUN STORYBOOK PLAY TESTS** when creating or changing story files, or when modifying components/composables that have corresponding story files. Run from the `documentation/` directory with a file filter to avoid long wait times: `cd documentation && pnpm exec vitest --project storybook run ComponentName` (e.g. `cd documentation && pnpm exec vitest --project storybook run KdsButton`). Note: `pnpm --filter ... test:storybook -- ComponentName` does **not** pass the filter through because the npm script uses `&&`.

In case you cannot see the terminal output, stop and ask the user to clear the terminal buffer (e.g. by closing the copilot terminal and opening a new one) and run the command again.

### Type safety note (Vue SFC templates)

- Many component props are intentionally typed as string unions (e.g. `KdsLoadingSpinner` `style` = `"onPrimary" | "onSurface"`).
- It's OK to pass these as **inline string literals** in templates.
- If an invalid literal is used, `vue-tsc` will report it and the CI checks will fail (typically via `pnpm type-check` and often also `pnpm build`).

### Event naming note

- Follow the [Subject][Action] pattern, e.g. `itemClick` (and not `clickItem` or `itemClicked`).
- Vue SFC templates accept both `@update:modelValue` and `@update:model-value` for the same event.
- Our formatter may rewrite camelCase to kebab-case; this is expected and valid.

**Common Build Issues & Solutions:**

- Stylelint can't find CSS custom properties → Run `pnpm install` to build @knime/kds-styles first

### d.ts verification

After implementing or changing a component, always verify that the generated d.ts files are correct:

1. Run `pnpm build` (this includes `vue-tsc --build` type-checking and `vite build` with `vite-plugin-dts`)
2. Check the generated `.vue.d.ts` file in `packages/components/dist/src/` for the component — it must declare `DefineComponent<...>` with the actual prop types, **not** `DefineSetupFnComponent<Record<string, any>>`.
3. If you see `DefineSetupFnComponent` or `Record<string, any>`, the component likely still uses `withDefaults` — convert it to the destructured `defineProps` pattern described below.

### Versioning & Changesets

- Use Changesets for user-facing changes.
- While the major version is `0.x.y`, we use **minor** changesets for breaking changes and **patch** changesets for the rest.

## Project Architecture & Key Locations

### Monorepo Structure

```
documentation/    # Storybook instance
    └── .storybook/   # Storybook configuration
packages/
├── styles/           # Design tokens, icons, CSS variables
│   ├── src/tokens/   # Token definitions (input)
│   ├── dist/tokens/css/_variables.css  # Generated CSS variables (output)
│   └── dist/img/icons/ # SVG icons + def.ts manifest
└── components/       # Vue 3 components with TypeScript
    ├── src/
    │   ├── ComponentCategory/           # Category folder (e.g., buttons/, overlays/)
    │   │   ├── KdsComponent/            # Component subfolder
    │   │   │   ├── KdsComponent.vue     # Component file
    │   │   │   ├── KdsComponent.stories.ts  # Storybook story
    │   │   │   ├── enums.ts             # Component enums (if applicable)
    │   │   │   ├── types.ts             # Component props types
    │   │   │   └── index.ts             # Component exports
    │   │   ├── enums.ts                 # Shared enums (if used by multiple components in category)
    │   │   ├── types.ts                 # Shared types (if used by multiple components in category)
    │   │   └── index.ts                 # Category exports
    │   └── index.ts                     # Component exports
```

**Note:** The package enforces exports from the root `index.ts` - only publicly exported components, types, enums, and composables can be imported by consumers. All internal/helper components (e.g., components in `_helper/` folders, `Base*` components) are hidden and cannot be imported externally.

### Design Token System

- Generated CSS variables in `packages/styles/dist/tokens/css/_variables.css` (= `@knime/kds-styles/kds-variables.css`)
- Light/dark mode support with merged tokens (`light-dark()` function)
- Icon definitions auto-generated in `packages/styles/dist/img/icons/def.ts` (= `@knime/kds-styles/img/icons/def.ts`)

## Example implementations

- Component: see `packages/components/src/buttons/KdsButton/KdsButton.vue`
- Storybook story: see `packages/components/src/buttons/KdsButton/KdsButton.stories.ts`
- Component-specific enums: see `packages/components/src/buttons/KdsToggleButton/enums.ts`
- Shared enums (category-level): see `packages/components/src/buttons/enums.ts`

## Development Rules & Conventions

### Component Development

- All publicly exported components must be prefixed with `Kds` (e.g., `KdsButton`, `KdsIcon`)
- All publicly exported types must be prefixed with `Kds` (e.g., `KdsButtonProps`)
- All publicly exported composables must be prefixed with `useKds` (e.g., `useKdsTheme`)
- i18n is currently not planned in this repo. Hardcoded English strings are OK (e.g., labels, aria-labels, titles, helper texts).
- Prefer using well-known utilities from `@vueuse/core` over custom implementations (e.g. timers via `useTimeoutFn`, debouncing/throttling via `watchDebounced` / `refDebounced`, observers via `useResizeObserver`, etc.). This improves consistency and reduces the risk of missing cleanup on unmount.
- Use Composition API with `<script setup lang="ts">`
- IMPORTANT: Do NOT use `withDefaults(defineProps<T>(), {})` — it causes `vue-tsc` to emit `DefineSetupFnComponent<Record<string, any>>` instead of proper `DefineComponent<ActualProps>` in d.ts files when the prop type contains a discriminated union. Instead, use **destructured `defineProps` with inline defaults**:
  ```ts
  const {
    disabled = false,
    error = false,
    ...props // rest preserves union type correlation
  } = defineProps<MyComponentProps>();
  ```
  In templates, pass the rest object via `v-bind="props"` and reference destructured props directly by name (e.g. `:disabled="disabled"`).
  When passing props from the rest to a child that also has a discriminated union, always use `v-bind="props"` (not individual `:label="props.label"` / `:ariaLabel="props.ariaLabel"`).
  Note: our ESLint config has an exception for `ariaLabel` in `vue/attribute-hyphenation` because it must be passed as the Vue prop name (not `aria-label`) to satisfy the discriminated union type check.
  **Boolean prop coercion caveat:** Vue coerces optional boolean props (`prop?: boolean`) to `false` when no default is given. For props where `undefined` has different semantics than `false` (e.g. ARIA attributes like `ariaExpanded`, `ariaInvalid` — where `undefined` means "attribute absent" vs `false` means `aria-expanded="false"`), you must explicitly destructure them with `= undefined`:
  ```ts
  const {
    disabled = false,
    ariaExpanded = undefined, // keep absent when not set
    ...props
  } = defineProps<MyComponentProps>();
  ```
- Type all emits with `defineEmits<T>()`
- Use `defineModel()` for v-model bindings - do NOT manually emit `update:modelValue` events or include `modelValue` in props
- Use `type` instead of `interface`
- Keep TypeScript types out of `.vue` files: put prop/emits/helper types into a `types.ts` (preferably next to the component), even if they are only used by that component. If types are public, export them from `packages/components/src/index.ts`. Don't export types from `.vue` files. Use globally defined [propTypeTester](../packages/components/globals.d.ts) for static type checks.
- IMPORTANT: Define component prop types in the co-located `types.ts` and reference them directly from the `.vue` file (no local/"internal" `*InternalProps` types in `.vue`). If a component needs additional values, model them as real props in `types.ts` or compute them inside the component. Add prop description via JSDoc comments in `types.ts` (not in the story file).
- Prefix style classes with `kds-` (e.g. `kds-list-item`)
- Use `<style scoped>` - do NOT use `lang="postcss"`
- IMPORTANT: Don't use BEM! Use CSS nesting to NOT duplicate selectors.
- IMPORTANT: Don't use `:deep()` selectors. Prefer styling via dedicated wrapper elements, component props, or slots.
- IMPORTANT! If an element has a border and padding, set the padding as follows as otherwise it doesn't match the Figma design: `padding: calc(var(--kds-spacing-…) - var(--kds-core-border-width-xs));`
- Style ONLY with CSS custom properties from design tokens - never hardcode colors/spacing/typography!
- Export components and types in `packages/components/src/index.ts`
- Follow WCAG accessibility requirements
- Write all comments in English
- Prefer **derived state** (`computed`) over syncing state via `watch()`.
  - If a value can be calculated from props/model/other state, make it a `computed`.
  - Avoid bidirectional "mirror" refs that need watchers to stay in sync.
  - Use `watch()` only when you need a **side effect** (DOM/IO, focusing, timers, analytics, imperative API calls) or when you must bridge to a non-reactive API.
  - For components that need both:
    - keep a small _user-driven_ ref for input (e.g. a manual selection),
    - and a `computed` "effective" value that prefers the model/props and falls back to the manual value.
- Inline single-line `computed` properties in the template for better readability.
- Inline one-line functions in the template for better readability.
- Use composable `useTemplateRef` for type safety when accessing template refs in the script. Then types will be inferred automatically.
- Prefer [v-bind() in CSS](https://vuejs.org/api/sfc-css-features.html#v-bind-in-css) over inline `:style` bindings for component-owned styling. This keeps all styling in the `<style>` block and improves readability.
- Don't use both `class` and `:class` on the same element. Merge them into a single `:class` binding (e.g. `:class="['kds-my-class', { conditional: flag }]"`).
- The Popover API automatically restores focus to the controlling element when the popover is closed. Do NOT manually implement focus restoration for components using `KdsPopover` — it is handled natively.

### Enums & Constants

For constant values that represent a fixed set of options, use the enum pattern with exports split between `enums.ts` and `types.ts`:

**In `enums.ts`:**

1. **Enum object** (`kdsXxx`): A const object with uppercase keys mapping to string values
2. **Values array** (`kdsXxxs`): An array of all values via `Object.values()`

**In `types.ts`:** 3. **Type** (`KdsXxx`): A union type derived from the enum (import enum, define type)

**Example** (`enums.ts`):

```typescript
export const kdsButtonVariant = {
  FILLED: "filled",
  OUTLINED: "outlined",
  TRANSPARENT: "transparent",
} as const;

export const kdsButtonVariants = Object.values(kdsButtonVariant);
```

**Example** (`types.ts`):

```typescript
import { kdsButtonVariant } from "./enums";

export type KdsButtonVariant =
  (typeof kdsButtonVariant)[keyof typeof kdsButtonVariant];
```

### Naming Conventions for component props

- Use `modelValue` for v-model bindings (e.g. `KdsToggleButton`, `KdsSelect`)
- Use `disabled` for disabled state (boolean)
- Use `variant` for visual variants (string union, e.g. `KdsButton`)
- Use `size` for size variants (string union, e.g. `KdsAvatar`)
- Use `label` for the main label of an input component (string)
- Use `subText` for the secondary text of an input component (string)
- Use `headline` for the main text of a non-input component (string)
- Use `description` for the secondary text of a non-input component (string)
- Always use `leadingIcon` and `trailingIcon` props for icons of components (don't use single `icon` prop).
- Use `accessory` for interchangeable supporting content (e.g. avatar or icon in a list item)
- Only use `title` prop for tooltips and similar content that appears on hover/focus, never for main labels or headlines.

### Component Folder Structure

- Each component should be in its own subfolder: `ComponentCategory/KdsComponent/`
- The subfolder contains: `KdsComponent.vue`, `KdsComponent.stories.ts`, `types.ts`, and `index.ts`
- Component-specific `enums.ts` lives in the component subfolder (if the component has enums)
- Shared types/enums used by multiple components in a category stay in the category folder (e.g., `buttons/types.ts`, `buttons/enums.ts`)

**Index file pattern:**

- Each component folder must have an `index.ts` that exports the component and types
- Parent folders re-export from subfolder index files using `export * from "./Subfolder"`

**Example** (`KdsButton/index.ts`):

```typescript
export { default as KdsButton } from "./KdsButton.vue";
export type * from "./types";
```

**Example** (`buttons/index.ts`):

```typescript
export * from "./KdsButton";
export * from "./KdsToggleButton";
// ... other button components

export { kdsButtonVariant, kdsButtonVariants } from "./enums";
export type { KdsButtonVariant } from "./types";
```

### Icons & Components

- Use `KdsIcon` component for all icons (never inline SVGs)
- Available icons listed in `packages/styles/dist/img/icons/def.ts` (always read the whole file, it's not big)
- For links, use `KdsLinkButton` component
- Reuse existing components instead of duplicating functionality

### Storybook Stories

- Add a story file for each exported KdsComponent in the same folder as the component, named `KdsComponent.stories.ts`
- Describe the behavior of the component with important key details. Often in Figma key aspects are described in notes.
- Include Figma design URL in story parameters
- Define modelValues for all v-model bindings in stories as category "model". Handle model syncing in the `render` function using a local `ref` bound via `v-model` (for reactive DOM updates in play tests) and a `watchEffect` to sync back to Storybook controls via `useArgs()` from `storybook/preview-api`. Do NOT call `useArgs()` inside `args` callbacks — it throws "hooks can only be called inside decorators". Call `useArgs()` in the `render` function scope (not inside Vue's `setup()`):
  ```typescript
  argTypes: {
    modelValue: {
      control: { type: "..." },
      table: { category: "model" },
    },
  },
  args: {
    modelValue: "...",
  },
  render: (args) => {
    const [, updateArgs] = useArgs();
    return {
      components: { KdsMyComponent },
      setup() {
        const modelValue = ref(args.modelValue);
        watchEffect(() => (modelValue.value = args.modelValue));
        watchEffect(() => updateArgs({ modelValue: modelValue.value }));
        return { args, modelValue };
      },
      template: '<KdsMyComponent v-bind="args" v-model="modelValue" />',
    };
  },
  ```
- Define all props in stories as category "props" ordered by importance for users and similar to other stories.
- Remove `description` for props in `argTypes` -> rely on the generated docs based on the component's JSDoc comments.
- Provide arg values for all props, e.g. false for boolean and "" for string props in the same order.
- Hide all `on*` event args (e.g. `onClick`, `onClose`, `onButtonClick`) from the Storybook controls panel via `table: { disable: true }` in `argTypes`. Provide their `fn()` spy in the meta-level `args` so play tests can assert on them. Be aware that a meta-level spy can be reused across stories in the same file, which means its call history may leak between stories. If a story relies on a fresh mock state for assertions such as `toHaveBeenCalledTimes(...)` or `not.toHaveBeenCalled()`, override that spy in the story-level `args` or clear it at the start of the `play` function before asserting on call counts.
- Provide stories for important prop combinations in the same order (if possible).
- Test the desired behavior (e.g. disabled state) via storybook play function.
- Always test **both mouse and keyboard interaction** in the **Default story's** play test. Only split mouse and keyboard into separate stories when the component cannot be reset to its initial state after one interaction method (e.g. a radio button that cannot be unselected).
- Do not allow stories witch violate accessibility rules. Rewrite the story accordingly (e.g. no label story -> use a custom label story).
- Always add the following three stories **last** (in this order):
  1. **TextOverflow** (third-to-last): Use `buildTextOverflowStory()` from `test-utils/storybook` and provide long text to test text overflow behavior. You can omit with a comment `// TextOverflow story does not apply here` when no text or layout is involved.
  2. **DesignComparator** (second-to-last): Use `buildDesignComparatorStory()` from `test-utils/storybook` with Figma URLs + node IDs. Each group in `designsToCompare` **must** include a `props` field (base props shared by all variants in that group) and a `variants` record mapping Figma URLs to per-variant prop overrides. Make sure to include all variants shown in Figma. Use the node id of the exact component usage (without potential wrapping explanations). Also include variants for different states (hover, focus, disabled) if applicable via `parameters: { pseudo: { hover: true } }`.
  3. **AllCombinations** (last): Use `buildAllCombinationsStory()` from `test-utils/storybook`. Also pseudo states via `pseudoStates: ('hover' | 'active' | 'focus' | 'focus-visible')[]` as variants if applicable. `hover` should be applicable to all components. `active` can only be applied to elements that perform actions like buttons. Always add some kind of focus pseudo class to test outline visibility - use `focus` instead of `focus-visible` if the component shows focus for mouse interactions (e.g. inputs). If the total number of combinations becomes too large (e.g. it would create too many Chromatic snapshots), split it into multiple stories (for example `AllCombinationsPart1` / `AllCombinationsPart2`) with smaller combination sets.
- Remove `&p=f&m=dev` from all Figma URLs

#### Storybook Play Test Auto-Waiting

Use proper auto-waiting in Storybook play tests. **Never** use manual `setTimeout`, polling loops, or `waitFor` unless absolutely necessary.

**Imports**: Use `import { expect, userEvent, within } from "storybook/test";`

**Always use `userEvent.setup()` to create a session** — this ensures modifier key state (Ctrl, Shift, etc.) is maintained across `keyboard()` and `click()` calls. Without a session, holding a modifier via `keyboard("{Control>}")` and then calling `click()` will **not** propagate the modifier to the click event.

**Key rules**:

- Always create a user session: `const user = userEvent.setup();`
- Always `await user.*()` for interactions - it waits for events to complete
- `await expect(...).toBeInTheDocument()` auto-retries until the assertion passes or times out
- Use `findBy*` (async) for elements that appear **after** a state change (e.g., after a click triggers re-render)
- Use `getBy*` (sync) for elements that are **already present** in the DOM
- Always use `within(canvasElement)` to scope queries to the story canvas

**Example**:

```typescript
play: async ({ canvasElement }) => {
  const canvas = within(canvasElement);
  const user = userEvent.setup();

  // Element already exists - use getBy*
  const input = canvas.getByRole("textbox", { name: "Email" });
  await user.type(input, "test@example.com");

  await user.click(canvas.getByRole("button", { name: "Submit" }));

  // Element appears after submit - use findBy* (auto-waits)
  const success = await canvas.findByText(/success/i);
  await expect(success).toBeInTheDocument();
};
```

**Modifier key + click pattern** (Ctrl+Click, Shift+Click):

```typescript
// Hold Ctrl, click, release Ctrl — session keeps modifier state
await user.keyboard("{Control>}");
await user.click(element);
await user.keyboard("{/Control}");
```

**Common patterns**:

- After clicking a toggle: `await canvas.findByRole("button", { name: "New Label" })` to wait for label change
- After clearing input (clear button disappears): click the next element directly instead of relying on tab order
- To reset focus for tab navigation tests: `element.blur()` then `await user.tab()`

### Figma Integration (when implementing from Figma)

- Follow [Figma MCP Integration Rules](./instructions/figma.md).

### Testing

- Vitest for unit tests
- Test files in `src/**/__tests__/*.test.ts`
- We want to test as much as possible with Storybook tests
  - Storybook can cover visual changes for props
  - unit tests should only cover logic that is internally hidden

### Code Coverage

SonarQube receives a **merged** coverage report (`coverage/lcov.info`) that combines:

1. **Unit test coverage** (`coverage/unit/lcov.info`) — collected by `pnpm test:unit` / `pnpm coverage` via Vitest with V8.
2. **Storybook play test coverage** (`documentation/coverage/storybook/lcov.info`) — collected by `pnpm test:storybook` via Vitest browser mode (Playwright + V8). Every story is rendered as a test (even without a `play` function), so simply having a story that renders a component contributes to coverage.

The merge is done via `pnpm coverage:merge`. Both sources count equally toward the final report.

**Key implications for covering component code:**

- To cover a `.vue` component's template branches (e.g. `v-if` / `v-else-if` chains), ensure there are Storybook stories (or unit tests) that render the component with props triggering **each branch**.
- V8 coverage tracks branch coverage: for a `v-if` / `v-else-if` chain, each condition must evaluate to both `true` and `false` across the full test suite. Provide stories with different prop combinations so every branch outcome is exercised.
- Stories **without** a `play` function still contribute to coverage (the component is mounted and rendered). However, stories **with** `play` functions also exercise interactive code paths (event handlers, state transitions).
- Files excluded from coverage reporting (configured in `vitest.config.ts` and `sonar-project.properties`): `index.ts`, `types.ts`, `enums.ts`, `*.stories.ts`, `*.d.ts`, `packages/styles/`, `documentation/`, `test-utils/`.

### Known browser quirks

#### CEF 128 (Chromium 128) – Shadow DOM blur→re-focus cycle

KNIME embeds UI extensions inside **Shadow DOM**. In CEF / Chromium 128, clicking **outside** a focused element within a shadow root can trigger an unexpected `blur` → immediate `re-focus` cycle on that element. This does **not** happen in other browsers or newer Chromium versions.

**Impact:** Any `focus` handler that resets component state (e.g. collapsing a multi-selection down to a single item) will fire unexpectedly, causing data loss from the user's perspective.

**Guideline:** When writing `focus` handlers, **do not unconditionally overwrite existing state**. Guard destructive resets so they only apply when the state is genuinely empty or uninitialised. For example, in `MultiSelectListBox`'s `onFocus`, the selection is only reset to a single item when `modelValue` is empty — an existing multi-selection is preserved.

### Migration documentation

- When creating a new component, ask the user if it has an equivalent one in `@knime/components`. If it does, add migration instructions to `.github/agents/wac-to-kds-migrator.md`.
