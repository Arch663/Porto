<script setup lang="ts">
import { ref } from "vue";
const menu = ref(["About Me", "Portofolio", "Contact"]);
import { useTheme } from "../composables/useTheme";
import LightMode from "/src/assets/lightmode.svg";
import DarkMode from "/src/assets/darkmode.svg";

const { theme, toggleTheme } = useTheme();
</script>

<template>
  <nav class="w-full border-b border-(--border)">
    <div class="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
      <h1 class="text-lg font-semibold text-(--text) tracking-wide">Arch</h1>
      <ul class="flex gap-8 text-sm text-(--text)">
        <li v-for="m in menu">
          <a
            href="#"
            class="dark:hover:text-red-500 hover:text-amber-600 transition"
            >{{ m }}</a
          >
        </li>
      </ul>
      <button @click="toggleTheme">
        <img v-if="theme === 'dark'" :src="LightMode" class="w-8 h-8" />
        <img v-else :src="DarkMode" class="w-8 h-8" />
      </button>
    </div>
  </nav>
</template>
