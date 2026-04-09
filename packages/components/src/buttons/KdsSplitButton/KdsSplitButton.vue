<script setup lang="ts">
import { nextTick, ref, useId, useTemplateRef, watch } from "vue";

import KdsMenuContainer from "../../forms/_helper/MenuContainer/KdsMenuContainer.vue";
import KdsPopover from "../../overlays/Popover/KdsPopover.vue";
import BaseButton from "../BaseButton.vue";

import type { KdsSplitButtonProps } from "./types";

const {
  variant = "filled",
  size = "medium",
  alternativeActions,
  menuMaxHeight,
  ...props
} = defineProps<KdsSplitButtonProps>();

const emit = defineEmits<{
  click: [event: MouseEvent];
  itemClick: [id: string];
}>();

const isMenuOpen = ref(false);
const popoverEl = useTemplateRef("popoverEl");
const menuContainer = useTemplateRef("menuContainer");
const menuId = useId();

function onItemClick(itemId: string) {
  isMenuOpen.value = false;
  emit("itemClick", itemId);
}

watch(isMenuOpen, (open) => {
  if (open) {
    nextTick(() => menuContainer.value?.focus());
  }
});
</script>

<template>
  <div
    :class="{
      'kds-split-button': true,
      [variant]: true,
      [size]: true,
      disabled: props.disabled,
    }"
  >
    <BaseButton
      v-bind="props"
      :class="['kds-split-button-primary', variant]"
      :size="size"
      :variant="variant"
      remove-border-radius="right"
      @click="emit('click', $event)"
    />

    <BaseButton
      class="kds-split-button-secondary"
      remove-border-radius="left"
      :size="size"
      :variant="variant"
      leading-icon="chevron-down"
      :disabled="props.disabled"
      ariaLabel="More options"
      aria-haspopup="menu"
      :aria-expanded="isMenuOpen"
      :aria-controls="menuId"
      :style="popoverEl?.anchorStyle"
      @click="isMenuOpen = !isMenuOpen"
    />
    <KdsPopover ref="popoverEl" v-model="isMenuOpen" placement="bottom-left">
      <KdsMenuContainer
        :id="menuId"
        ref="menuContainer"
        :items="alternativeActions"
        :menu-max-height="menuMaxHeight"
        aria-label="Actions"
        @item-click="onItemClick"
        @keydown.escape="isMenuOpen = false"
      />
    </KdsPopover>
  </div>
</template>

<style scoped>
.kds-split-button {
  display: flex;

  &.filled {
    gap: var(--kds-spacing-container-0-10x);
  }

  &.outlined {
    gap: var(--kds-spacing-container-none);
  }

  & .kds-split-button-primary.outlined {
    border-right: none;
  }
}

.kds-split-button-primary {
  flex-shrink: 1;
  min-width: 0;
}

.kds-split-button-secondary {
  flex-shrink: 0;
}
</style>
