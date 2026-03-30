<script setup lang="ts">
import LoadingSkeletonItem from "./LoadingSkeletonItem.vue";
import type {
  KdsLoadingSkeletonProps,
  LoadingSkeletonItemShape,
} from "./types";

const {
  loading = true,
  variant = "text",
  repeat = 1,
  repeatGap = "var(--kds-spacing-container-1x)",
} = defineProps<KdsLoadingSkeletonProps>();
</script>

<template>
  <div v-if="loading" class="kds-loading-skeleton" aria-busy="true">
    <template v-for="index in repeat" :key="`skeleton-${index}`">
      <template v-if="variant === 'headline-with-paragraph'">
        <div class="kds-loading-skeleton-headline-with-paragraph">
          <LoadingSkeletonItem shape="text" class="headline" />
          <div class="kds-loading-skeleton-paragraph-lines">
            <LoadingSkeletonItem shape="text" />
            <LoadingSkeletonItem shape="text" />
            <LoadingSkeletonItem shape="text" />
          </div>
        </div>
      </template>
      <template v-else-if="variant === 'input-with-label'">
        <div class="kds-loading-skeleton-input-with-label">
          <LoadingSkeletonItem shape="label" class="label" />
          <LoadingSkeletonItem shape="input-with-label" />
        </div>
      </template>
      <template v-else-if="variant?.startsWith('list-item-')">
        <div
          :class="[
            'kds-loading-skeleton-list-item',
            {
              'kds-loading-skeleton-list-item-large':
                variant.startsWith('list-item-large'),
              'kds-loading-skeleton-list-item-large-with-subtext':
                variant === 'list-item-large-with-subtext',
              'kds-loading-skeleton-list-item-small':
                variant.startsWith('list-item-small'),
            },
          ]"
        >
          <LoadingSkeletonItem
            :shape="
              variant.startsWith('list-item-large')
                ? 'icon-large'
                : 'icon-small'
            "
          />
          <div class="kds-loading-skeleton-list-item-text">
            <LoadingSkeletonItem shape="text" />
            <LoadingSkeletonItem
              v-if="variant.endsWith('subtext')"
              shape="text"
            />
          </div>
        </div>
      </template>
      <template v-else>
        <LoadingSkeletonItem :shape="variant as LoadingSkeletonItemShape" />
      </template>
    </template>
  </div>
  <div v-else v-bind="$attrs" aria-busy="false">
    <slot />
  </div>
</template>

<style scoped>
.kds-loading-skeleton {
  display: flex;
  flex-direction: column;
  gap: v-bind(repeatGap);
}

.kds-loading-skeleton-headline-with-paragraph {
  display: grid;
  gap: var(--kds-spacing-container-1-25x);

  & .headline {
    width: 50%;
    height: var(--kds-dimension-component-height-1x);
  }

  & .kds-loading-skeleton-paragraph-lines {
    display: grid;
    gap: var(--kds-spacing-container-0-75x);

    & > *:nth-child(2) {
      width: 75%;
    }

    & > *:nth-child(3) {
      width: 50%;
    }
  }
}

.kds-loading-skeleton-input-with-label {
  display: grid;
  gap: var(--kds-spacing-container-0-75x);
}

.kds-loading-skeleton-list-item {
  display: flex;
  gap: var(--kds-spacing-container-0-5x);
  align-items: center;
  width: 100%;
  min-width: var(--kds-dimension-component-width-12x);
  padding: var(--kds-spacing-container-0-25x) var(--kds-spacing-container-0-5x);

  & .kds-loading-skeleton-list-item-text {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    gap: var(--kds-spacing-container-0-25x);
    min-width: 0;
  }

  &.kds-loading-skeleton-list-item-large {
    padding: var(--kds-spacing-container-0-5x) var(--kds-spacing-container-0-5x);

    & .kds-loading-skeleton-list-item-text {
      justify-content: center;

      & .text {
        height: var(--kds-dimension-component-height-0-88x);
      }
    }
  }

  &.kds-loading-skeleton-list-item-small {
    gap: var(--kds-spacing-container-0-5x);
    align-items: start;
    padding: calc(
        var(--kds-spacing-container-0-5x) - var(--kds-core-border-width-xs)
      )
      var(--kds-spacing-container-0-5x) var(--kds-spacing-container-0-25x);

    & .kds-loading-skeleton-list-item-text {
      justify-content: flex-start;
    }
  }

  &.kds-loading-skeleton-list-item-large-with-subtext {
    align-items: center;

    & .kds-loading-skeleton-list-item-text {
      justify-content: center;

      & .text {
        height: var(--kds-dimension-component-height-0-75x);
      }
    }
  }
}
</style>
