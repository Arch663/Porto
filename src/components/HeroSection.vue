<script setup lang="ts">
import BaseButton from './ui/BaseButton.vue';
</script>

<template>
  <section class="max-w-6xl mx-auto px-6 py-24">
    <div class="max-w-3xl">
      <p class="text-(--text-secondary) text-sm mb-4">My Portfolio</p>
      <h2 class="text-4xl md:text-5xl font-semibold leading-tight text-(--text) mb-6">
        I build clean, scalable, and high‑performance web applications.
      </h2>
      <p class="text-(--text-secondary) mb-8 leading-relaxed">
        Focused on modern frontend and backend development using JavaScript
        ecosystem. <br> I specialize in building responsive interfaces, and production‑ready systems.
      </p>

      <div class="flex gap-4">
        <BaseButton
            text="View Project"
            variant="primary"
        />
        <BaseButton
            text="Contact Me"
            variant="secondary"
        />
      </div>
    </div>
  </section>
</template>
