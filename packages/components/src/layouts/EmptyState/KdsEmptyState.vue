<script setup lang="ts">
import { computed } from "vue";

import KdsLoadingSpinner from "../../accessories/LoadingSpinner/KdsLoadingSpinner.vue";
import KdsButton from "../../buttons/KdsButton/KdsButton.vue";
import KdsLink from "../../buttons/links/KdsLink/KdsLink.vue";
import KdsLinkButton from "../../buttons/links/KdsLinkButton/KdsLinkButton.vue";

import type { KdsEmptyStateProps } from "./types";

const { disabled = false, ...props } = defineProps<KdsEmptyStateProps>();

const emit = defineEmits<{
  /**
   * Fired when the `button` is clicked.
   *
   * This event is only emitted when the `button` prop is provided
   * and the component is not disabled.
   */
  buttonClick: [event: MouseEvent];
  /**
   * Fired when the `secondaryButton` is clicked.
   *
   * This event is only emitted when the `secondaryButton` prop is provided
   * and the component is not disabled.
   */
  secondaryButtonClick: [event: MouseEvent];
}>();

const isLinkButton = computed(
  () => props.button && "to" in props.button && props.button.to !== undefined,
);

const buttonComponent = computed(() =>
  isLinkButton.value ? KdsLinkButton : KdsButton,
);

const isSecondaryLinkButton = computed(
  () =>
    props.secondaryButton &&
    "to" in props.secondaryButton &&
    props.secondaryButton.to !== undefined,
);

const secondaryButtonComponent = computed(() =>
  isSecondaryLinkButton.value ? KdsLinkButton : KdsButton,
);
</script>

<template>
  <div
    :class="['kds-empty-state', { disabled }]"
    :aria-disabled="disabled || undefined"
  >
    <KdsLoadingSpinner
      v-if="props.loadingSpinner"
      data-testid="loading-spinner"
      size="large"
      variant="onSurface"
      aria-hidden="true"
    />
    <p class="kds-empty-state-headline">{{ props.headline }}</p>
    <p v-if="props.description" class="kds-empty-state-description">
      {{ props.description }}
    </p>
    <div v-if="props.button" class="kds-empty-state-action">
      <component
        :is="buttonComponent"
        v-bind="props.button"
        :disabled="props.button?.disabled || disabled"
        @click="!disabled && emit('buttonClick', $event)"
      />
      <component
        :is="secondaryButtonComponent"
        v-if="props.secondaryButton"
        v-bind="props.secondaryButton"
        :disabled="props.secondaryButton?.disabled || disabled"
        @click="!disabled && emit('secondaryButtonClick', $event)"
      />
      <KdsLink
        v-else-if="props.secondaryLink"
        v-bind="props.secondaryLink"
        :disabled="props.secondaryLink?.disabled || disabled"
      />
    </div>
  </div>
</template>

<style scoped>
.kds-empty-state {
  display: flex;
  flex-direction: column;
  gap: var(--kds-spacing-container-0-5x);
  align-items: center;
  max-width: 280px;
  padding: var(--kds-spacing-container-0-5x);
}

.kds-empty-state-headline {
  margin: 0;
  font: var(--kds-font-base-title-small);
  color: var(--kds-color-text-and-icon-muted);
  text-align: center;
}

.kds-empty-state-description {
  margin: 0;
  font: var(--kds-font-base-body-small);
  color: var(--kds-color-text-and-icon-muted);
  text-align: center;
}

.kds-empty-state-action {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kds-spacing-container-0-5x);
  align-items: center;
  justify-content: center;
  max-width: 100%;
  margin-top: var(--kds-spacing-container-0-12x);
}

.kds-empty-state.disabled {
  & .kds-empty-state-headline,
  & .kds-empty-state-description {
    color: var(--kds-color-text-and-icon-disabled);
  }
}
</style>
