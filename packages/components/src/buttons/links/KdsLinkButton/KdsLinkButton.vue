<script setup lang="ts">
import { computed } from "vue";

import { resolveNuxtLinkComponent } from "../../../util/nuxtComponentResolver";
import BaseButton from "../../BaseButton.vue";
import { isExternalUrl } from "../linkUtils";

import type { KdsLinkButtonProps } from "./types";

const {
  variant = "filled",
  disabled = false,
  download = undefined,
  rel = null,
  target = null,
  ...rawProps
} = defineProps<KdsLinkButtonProps>();

const props = computed(() => {
  if (isExternalUrl(rawProps.to)) {
    return {
      ...rawProps,
      trailingIcon: "external-link" as const,
    } as typeof rawProps;
  }
  return rawProps;
});

const component = computed(() => {
  if (disabled) {
    return "button";
  }
  return resolveNuxtLinkComponent();
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();
</script>

<template>
  <BaseButton
    v-bind="props"
    :variant="variant"
    :disabled="disabled"
    :download="download"
    :rel="rel"
    :target="target"
    :component="component"
    @click="emit('click', $event)"
  />
</template>
