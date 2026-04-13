import type {
  KdsButtonProps,
  KdsLinkButtonProps,
  KdsLinkProps,
} from "../../buttons";

type BaseKdsEmptyStateProps = {
  headline: string;
  description?: string;
  loadingSpinner?: boolean;
};

type KdsEmptyStatePropsWithoutButtons = BaseKdsEmptyStateProps & {
  button?: never;
  secondaryButton?: never;
  secondaryLink?: never;
};

type SecondaryAction =
  | {
      secondaryButton: KdsButtonProps | KdsLinkButtonProps;
      secondaryLink?: never;
    }
  | { secondaryButton?: never; secondaryLink: KdsLinkProps }
  | { secondaryButton?: never; secondaryLink?: never };

type KdsEmptyStatePropsWithButtons = BaseKdsEmptyStateProps & {
  button: KdsButtonProps | KdsLinkButtonProps;
} & SecondaryAction;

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
// supports secondary link
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  button: { label: "Primary" },
  secondaryLink: { label: "Learn More", to: "#" },
});
// secondary button without primary button is not allowed
// @ts-expect-error - secondary button requires primary button
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  secondaryButton: { label: "Secondary" },
});
// secondary link without primary button is not allowed
// @ts-expect-error - secondary link requires primary button
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  secondaryLink: { label: "Learn More", to: "#" },
});
// secondary button and secondary link are mutually exclusive
// @ts-expect-error - secondary button and secondary link are mutually exclusive
propTypeTester<KdsEmptyStateProps>({
  headline: "headline",
  button: { label: "Primary" },
  secondaryButton: { label: "Secondary" },
  secondaryLink: { label: "Learn More", to: "#" },
});
