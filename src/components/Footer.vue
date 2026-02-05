<script setup lang="ts">
    const link = ["Github", "Email", "LinkwsIn"]
</script>
<template>
  <footer class="max-w-6xl mx-auto px-6 py-3 border-t border-(--border)">
    <div class="max-w-6xl mx-auto px-6 py-10">
      <div
        class="flex flex-col md:flex-row justify-between gap-6 items-start md:items-center"
      >
        <div>
          <h4 class="text-(--text) font-semibold tracking-wide mb-2">Arch</h4>
          <p class="text-sm text-slate-500 max-w-sm">
            Building web applications with modern technologies.
          </p>
        </div>

        <div class="flex gap-6 text-sm text-slate-400">
          <a v-for="l in link" href="#" class="hover:text-white transition">{{ l }}</a>
        </div>
      </div>

      <div
        class="mt-10 pt-6 border-t border-(--border) flex flex-col md:flex-row justify-between gap-4 text-xs text-slate-500"
      >
        <span>© 2026 Arch</span>
        <span>Minimalist  Portfolio</span>
      </div>
    </div>
  </footer>
</template>
