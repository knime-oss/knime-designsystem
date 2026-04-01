<script setup lang="ts">
import { computed } from "vue";

import { kdsColorSwatchSize } from "./enums";
import type { KdsColorSwatchProps, KdsColorSwatchType } from "./types";

const { size = kdsColorSwatchSize.SMALL, ...props } =
  defineProps<KdsColorSwatchProps>();

const typeToTokenColor: Record<KdsColorSwatchType, string> = {
  learner: "var(--kds-color-nodes-and-variables-learner)",
  manipulator: "var(--kds-color-nodes-and-variables-manipulator)",
  predictor: "var(--kds-color-nodes-and-variables-predictor)",
  sink: "var(--kds-color-nodes-and-variables-sink)",
  source: "var(--kds-color-nodes-and-variables-source)",
  visualizer: "var(--kds-color-nodes-and-variables-visualizer)",
  other: "var(--kds-color-nodes-and-variables-other)",
};

const isKdsColorSwatchType = (value: string): value is KdsColorSwatchType =>
  Object.hasOwn(typeToTokenColor, value);

const RGBA_SHORT_HEX_LENGTH = 4;
const RGBA_LONG_HEX_LENGTH = 8;
const ALPHA_NIBBLE_INDEX = 3;
const ALPHA_BYTE_START = 6;
const RGB_SHORT_HEX_LENGTH = 3;
const RGB_LONG_HEX_LENGTH = 6;

const isTransparentAlphaHexColor = (value: string) => {
  const withoutHash = value.startsWith("#") ? value.slice(1) : value;

  if (withoutHash.length === RGBA_SHORT_HEX_LENGTH) {
    return withoutHash[ALPHA_NIBBLE_INDEX].toLowerCase() !== "f";
  }

  if (withoutHash.length === RGBA_LONG_HEX_LENGTH) {
    return withoutHash.slice(ALPHA_BYTE_START).toLowerCase() !== "ff";
  }

  return false;
};

const toOpaqueHexColor = (value: string) => {
  const withoutHash = value.startsWith("#") ? value.slice(1) : value;

  if (withoutHash.length === RGBA_SHORT_HEX_LENGTH) {
    return `#${withoutHash.slice(0, RGB_SHORT_HEX_LENGTH)}`;
  }

  if (withoutHash.length === RGBA_LONG_HEX_LENGTH) {
    return `#${withoutHash.slice(0, RGB_LONG_HEX_LENGTH)}`;
  }

  return value;
};

const backgroundColor = computed(() => {
  if (isKdsColorSwatchType(props.color)) {
    return typeToTokenColor[props.color];
  }
  return props.color;
});

const showAlphaPreview = computed(
  () =>
    !isKdsColorSwatchType(props.color) &&
    isTransparentAlphaHexColor(props.color),
);

const swatchStyle = computed(() => {
  if (!showAlphaPreview.value) {
    return { backgroundColor: backgroundColor.value };
  }

  const opaqueColor = toOpaqueHexColor(props.color);

  return {
    backgroundImage: `
      linear-gradient(to right, ${backgroundColor.value} 0 50%, ${opaqueColor} 50% 100%),
      repeating-conic-gradient(
        var(--kds-color-background-neutral-active) 0 25%,
        var(--kds-color-surface-default) 0 50%
      )
    `,
    backgroundSize:
      "100% 100%, var(--kds-color-swatch-checker-size) var(--kds-color-swatch-checker-size)",
    backgroundPosition: "0 0, 0 0",
  };
});

const accessibleTitle = computed(() => props.title?.trim() ?? "");
const hasTitle = computed(() => accessibleTitle.value.length > 0);
</script>

<template>
  <span
    :role="hasTitle ? 'img' : 'presentation'"
    class="kds-color-swatch"
    :class="size"
    :title="hasTitle ? accessibleTitle : undefined"
    :style="swatchStyle"
    :aria-hidden="hasTitle ? undefined : 'true'"
    :aria-label="hasTitle ? accessibleTitle : undefined"
  />
</template>

<style scoped>
.kds-color-swatch {
  display: inline-block;
  flex-shrink: 0;
  overflow: hidden;
  line-height: 0;
  background-origin: border-box;
  border: var(--kds-border-base-muted);
  border-radius: var(--kds-border-radius-container-0-25x);

  &.small {
    --kds-color-swatch-checker-size: calc(var(--kds-dimension-icon-0-75x) / 4);

    width: var(--kds-dimension-icon-0-75x);
    height: var(--kds-dimension-icon-0-75x);
  }

  &.medium {
    --kds-color-swatch-checker-size: calc(var(--kds-dimension-icon-1x) / 4);

    width: var(--kds-dimension-icon-1x);
    height: var(--kds-dimension-icon-1x);
  }

  &.large {
    --kds-color-swatch-checker-size: calc(
      var(--kds-dimension-component-width-1-25x) / 4
    );

    width: var(--kds-dimension-component-width-1-25x);
    height: var(--kds-dimension-component-height-1-25x);
  }
}
</style>
