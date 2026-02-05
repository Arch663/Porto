<script setup lang="ts">
import BaseCard from "./ui/BaseCard.vue";
</script>

<template>
  <!-- PROJECTS -->
  <section
    id="projects"
    class="max-w-6xl mx-auto px-6 py-20 border-t border-(--border)"
  >
    <div class="mb-12">
      <h3 class="text-2xl font-semibold mb-2 text-(--text)">Selected Projects</h3>
      <p class="text-(--text-secondary) text-sm">Web development focused works</p>
    </div>

    <div class="grid md:grid-cols-3 gap-6">
      <BaseCard hover>
        <template #header> Portofolio Web </template>
        Built using Vue + Tailwind with minimalist UI design.
        <template #footer> Vue • Tailwind • Node </template>
      </BaseCard>
      <BaseCard hover>
        <template #header> E‑Commerce Platform </template>
        Fullstack commerce app with cart system, payment gateway, and admin
        panel.
        <template #footer> React • Express • MongoDB </template>
      </BaseCard>
      <BaseCard hover>
        <template #header>
          <h3 class="font-medium">Portfolio CMS</h3>
        </template>
        Headless CMS to manage portfolio content dynamically.
        <template #footer> Next.js • Prisma • PostgreSQL </template>
      </BaseCard>
    </div>
  </section>
</template>
