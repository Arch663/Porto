<script setup lang="ts">
import { computed } from 'vue'

type Variant = 'primary' | 'secondary'

const props = defineProps<{
  text: string
  variant?: Variant
}>()

const variantClass = computed(() => {
  const styles: Record<Variant, string> = {
    primary:
      'bg-white text-slate-900 hover:bg-slate-200',

    secondary:
      'border border-slate-700 text-slate-300 hover:border-slate-500'
  }

  return styles[props.variant ?? 'primary']
})
</script>

<template>
  <button
    :class="[
      'px-6 py-3 rounded-xl text-sm font-medium transition',
      variantClass
    ]"
  >
    {{ text }}
  </button>
</template>
