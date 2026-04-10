<script setup lang="ts">
import KdsButton from "../../buttons/KdsButton/KdsButton.vue";

import type { KdsPanelButtonBarProps } from "./types";

const {
  cancelLabel = "Cancel",
  applyLabel = "Apply",
  disabled = false,
} = defineProps<KdsPanelButtonBarProps>();

const emit = defineEmits<{
  /**
   * Fired when the cancel button is clicked.
   */
  cancel: [event: MouseEvent];
  /**
   * Fired when the apply button is clicked.
   */
  apply: [event: MouseEvent];
}>();

const handleCancel = (event: MouseEvent) => emit("cancel", event);
const handleApply = (event: MouseEvent) => emit("apply", event);
</script>

<template>
  <div class="kds-panel-button-bar">
    <KdsButton
      :disabled="disabled"
      :label="cancelLabel"
      size="small"
      variant="transparent"
      @click="handleCancel"
    />

    <KdsButton
      :disabled="disabled"
      :label="applyLabel"
      size="small"
      variant="filled"
      @click="handleApply"
    />
  </div>
</template>

<style scoped>
.kds-panel-button-bar {
  display: flex;
  flex: 0 0 auto;
  justify-content: space-between;
  padding: var(--kds-spacing-container-0-5x);
  background-color: var(--kds-color-surface-default);
  border-top: var(--kds-border-base-muted);
}
</style>
