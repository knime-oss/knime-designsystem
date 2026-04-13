import type { KdsButtonProps, KdsLinkButtonProps } from "../../buttons";

type BaseKdsEmptyStateProps = {
  /** Main headline text displayed in the empty state. */
  headline: string;
  /** Optional description text displayed below the headline. */
  description?: string;
  /** Shows a loading spinner above the headline to indicate loading state. */
  loadingSpinner?: boolean;
  /** Visually dims all content to indicate a disabled state. Also disables configured buttons. */
  disabled?: boolean;
};

type KdsEmptyStatePropsWithoutButtons = BaseKdsEmptyStateProps & {
  button?: never;
  secondaryButton?: never;
};

type KdsEmptyStatePropsWithButtons = BaseKdsEmptyStateProps & {
  /**
   * Primary action button. Pass `KdsButtonProps` for an action button or
   * `KdsLinkButtonProps` (with `to`) for a link button. When the object
   * contains a `to` property, the component renders a link button; otherwise
   * it renders an action button. Emits `buttonClick` when clicked.
   */
  button: KdsButtonProps | KdsLinkButtonProps;
  /**
   * Optional secondary button. Pass `KdsButtonProps` for an action button or
   * `KdsLinkButtonProps` (with `to`) for a link button. Only renders when
   * `button` is also provided. Emits `secondaryButtonClick` when clicked.
   */
  secondaryButton?: KdsButtonProps | KdsLinkButtonProps;
};

export type KdsEmptyStateProps =
  | KdsEmptyStatePropsWithoutButtons
  | KdsEmptyStatePropsWithButtons;

/**
 * Testers
 */
// supports just headline
propTypeTester<KdsEmptyStateProps>({ headline: "headline" });
// supports headline and description
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  description: "description",
});
// supports headline and button with label
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  button: { label: "foo" },
});
// supports headline and link button with label and to
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  button: { label: "foo", to: "#" },
});
// supports icon buttons
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  button: { leadingIcon: "placeholder", ariaLabel: "placeholder" },
});
// supports headline and loading spinner
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  loadingSpinner: true,
});
// supports disabled
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  disabled: true,
});
// @ts-expect-error - headline is required
propTypeTester<KdsEmptyStateProps>({
  button: { label: "foo" },
});
// button requires at least label or leadingIcon
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  // @ts-expect-error - button requires at least label or leadingIcon
  button: { to: "#" },
});
// supports secondary button (KdsButton)
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  button: { label: "Primary" },
  secondaryButton: { label: "Secondary", variant: "outlined" },
});
// supports secondary button (KdsLinkButton)
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  button: { label: "Primary" },
  secondaryButton: { label: "Learn More", variant: "outlined", to: "#" },
});
// secondary button without primary button is not allowed
// @ts-expect-error - secondary button requires primary button
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  secondaryButton: { label: "Secondary" },
});
