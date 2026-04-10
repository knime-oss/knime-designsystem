<script setup lang="ts">
import KdsButton from "../../buttons/KdsButton/KdsButton.vue";

import type { KdsPanelHeaderProps } from "./types";

const { headline } = defineProps<KdsPanelHeaderProps>();

const emit = defineEmits<{
  /**
   * Fired when the close button is clicked.
   */
  close: [event: MouseEvent];
}>();

const handleClick = (event: MouseEvent) => emit("close", event);
</script>

<template>
  <div class="kds-panel-header">
    <h6>{{ headline }}</h6>
    <KdsButton
      class="kds-close-button"
      type="button"
      leading-icon="x-close"
      size="small"
      ariaLabel="Close panel"
      variant="transparent"
      @click="handleClick"
    />
  </div>
</template>

<style scoped>
.kds-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--kds-spacing-container-0-5x) var(--kds-spacing-container-0-75x);
  border-bottom: var(--kds-border-base-subtle);

  & h6 {
    flex: 1 1 auto;
    min-width: 0;
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font: var(--kds-font-base-title-medium-strong);
    white-space: nowrap;
  }

  & .kds-close-button {
    flex: 0 0 auto;
  }
}
</style>
