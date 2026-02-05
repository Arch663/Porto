<script setup lang="ts">
const props = defineProps<{
  hover?: boolean;
}>();
</script>

<template>
  <div
    :class="[
      'border border-slate-800 rounded-2xl p-6',
      hover && 'hover:border-slate-600 transition',
    ]"
  >
    <div v-if="$slots.header" class="mb-2">
      <h4 class="font-medium mb-2 text-(--text)">
        <slot name="header" />
      </h4>
    </div>

    <div class="text-sm text-(--text-secondary) mb-2">
      <slot />
    </div>

    <div v-if="$slots.footer" class="mt-2">
      <span class="text-xs text-(--text-accent)">
        <slot name="footer" />
      </span>
    </div>
  </div>
</template>
