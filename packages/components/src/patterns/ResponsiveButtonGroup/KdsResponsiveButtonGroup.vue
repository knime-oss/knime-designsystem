<script setup lang="ts">
import { computed, nextTick, onMounted, ref, useTemplateRef, watch } from "vue";
import { useElementSize } from "@vueuse/core";

import KdsButton from "../../buttons/KdsButton/KdsButton.vue";
import KdsMenuButton from "../../buttons/KdsMenuButton/KdsMenuButton.vue";

import type { KdsResponsiveButtonGroupProps } from "./types";

defineOptions({ inheritAttrs: false });

const { buttons, alignment = "left" } =
  defineProps<KdsResponsiveButtonGroupProps>();

const emit = defineEmits<{
  buttonClick: [id: string];
}>();

const measureContainerEl = useTemplateRef("measureContainer");
const measureButtonEls = useTemplateRef("measureButton");
const measureMenuButtonEl = useTemplateRef("measureMenuButton");
const buttonsContainerEl = useTemplateRef("buttonsContainer");

const { width: containerWidth } = useElementSize(buttonsContainerEl);
const gap = ref(0);
const buttonWidths = ref<number[]>([]);
const menuButtonWidth = ref(0);

const splitIndex = computed(() => {
  const availableSpace = containerWidth.value;
  const widths = buttonWidths.value;
  const buttonsCount = buttons.length;

  if (!availableSpace || buttonsCount === 0) {
    return 0;
  }

  let buttonsWidth = 0;
  for (let i = 0; i < buttonsCount; i++) {
    if (i > 0) {
      buttonsWidth += gap.value;
    }
    buttonsWidth += widths[i] ?? 0;
  }

  if (buttonsWidth <= availableSpace) {
    return buttonsCount;
  }

  let usedWidth = menuButtonWidth.value;
  let count = 0;

  for (let i = 0; i < buttonsCount; i++) {
    const buttonWidth = widths[i] ?? 0;
    const gapBefore = count > 0 ? gap.value : 0;
    const gapAfterForMenu = gap.value;
    const totalWidth = usedWidth + gapBefore + buttonWidth + gapAfterForMenu;
    if (totalWidth > availableSpace) {
      break;
    }
    usedWidth += gapBefore + buttonWidth;
    count++;
  }

  return count;
});

const visibleButtons = computed(() => {
  return buttons.slice(0, splitIndex.value);
});

const overflowButtons = computed(() => {
  return buttons.slice(splitIndex.value);
});

const overflowMenuItems = computed(() => {
  return overflowButtons.value.map((a) => ({
    id: a.id,
    text: a.label,
    disabled: a.disabled,
    accessory: a.leadingIcon
      ? { type: "icon" as const, name: a.leadingIcon }
      : undefined,
  }));
});

const onMenuItemClick = (id?: string) => {
  if (id) {
    emit("buttonClick", id);
  }
};

const measureButtons = async () => {
  await nextTick();
  if (!measureContainerEl.value) {
    return;
  }

  buttonWidths.value = Array.from(measureButtonEls.value ?? []).map(
    (button) => button?.$el.offsetWidth,
  );

  menuButtonWidth.value =
    measureMenuButtonEl.value?.menuButtonEl?.$el.offsetWidth ?? 0;
};

watch(() => buttons, measureButtons, { deep: true });

onMounted(() => {
  if (buttonsContainerEl.value) {
    gap.value =
      Number.parseFloat(getComputedStyle(buttonsContainerEl.value).gap) || 0;
  }
  measureButtons();
});
</script>

<template>
  <div
    ref="measureContainer"
    class="kds-button-group-measure"
    aria-hidden="true"
    inert
  >
    <KdsButton
      v-for="button in buttons"
      ref="measureButton"
      :key="button.id"
      :label="button.label"
      :variant="button.variant ?? 'outlined'"
      :leading-icon="button.leadingIcon"
    />
    <KdsMenuButton
      ref="measureMenuButton"
      leading-icon="more-actions"
      ariaLabel="More actions"
      :items="[{ id: '_', text: '_' }]"
    />
  </div>

  <div
    ref="buttonsContainer"
    v-bind="$attrs"
    :class="['kds-button-group', alignment]"
  >
    <KdsButton
      v-for="button in visibleButtons"
      :key="button.id"
      :label="button.label"
      :variant="button.variant ?? 'outlined'"
      :disabled="button.disabled"
      :leading-icon="button.leadingIcon"
      :destructive="button.destructive"
      :title="button.title"
      @click="emit('buttonClick', button.id)"
    />
    <KdsMenuButton
      v-if="overflowButtons.length"
      leading-icon="more-actions"
      ariaLabel="More actions"
      :items="overflowMenuItems"
      @item-click="onMenuItemClick"
    />
  </div>
</template>

<style scoped>
.kds-button-group-measure {
  position: absolute;
  display: flex;
  visibility: hidden;
  gap: var(--kds-spacing-container-0-5x);
  white-space: nowrap;
}

.kds-button-group {
  display: flex;
  gap: var(--kds-spacing-container-0-5x);
  align-items: center;
  justify-content: flex-end;
  width: 100%;

  &.left {
    justify-content: flex-start;
  }

  &.right {
    justify-content: flex-end;
  }

  &.middle {
    justify-content: center;
  }
}
</style>
