<script setup lang="ts">
const contacts = [
  {
    label: "Email",
    value: "archy098@email.com",
    href: "mailto:archy098@email.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/archy098",
    href: "#",
  },
  {
    label: "GitHub",
    value: "github.com/archy098",
    href: "#",
  },
];
</script>

<template>
  <section
    id="contact"
    class="max-w-6xl mx-auto px-6 py-24 border-t border-(--border) text-center"
  >
    <p class="text-slate-500 text-sm mb-4">Contact</p>

    <h2 class="text-3xl font-semibold mb-6 leading-snug text-(--text)">
      Let’s build something together.
    </h2>

    <p class="text-sm text-slate-400 max-w-xl mx-auto leading-relaxed mb-12">
      Open for freelance projects, and full-time web development
      opportunities.
    </p>

    <div class="flex flex-col md:flex-row items-center justify-center gap-4">
      <a
        v-for="item in contacts"
        :key="item.label"
        :href="item.href"
        class="px-6 py-3 border border-slate-800 rounded-xl text-sm text-(--text) hover:border-slate-600 hover:text-white transition"
      >
        {{ item.label }}
      </a>
    </div>

    <p class="text-xs text-slate-500 mt-10">
      Currently available for selected projects
    </p>
  </section>
</template>
