<script setup lang="ts">
import Badge from "./ui/Badge.vue";
const tech = [
  "JavaScript",
  "TypeScript",
  "Vue",
  "React",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Tailwind",
];
</script>
<template>
  <section
    id="stack"
    class="max-w-6xl mx-auto px-6 py-20 border-t border-(--border)"
  >
    <div class="mb-12">
      <h3 class="text-2xl font-semibold mb-2 text-(--text)">Tech Stack</h3>
      <p class="text-(--text-secondary) text-sm">Tools & technologies I use</p>
    </div>

    <div class="flex flex-wrap gap-3">
      <Badge v-for="t in tech">{{t}}</Badge>
    </div>
  </section>
</template>
