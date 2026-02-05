import { ref, watchEffect } from "vue";

type Theme = "light" | "dark";

const theme = ref<Theme>("light");

export function useTheme() {
  const initTheme = () => {
    const stored = localStorage.getItem("theme") as Theme | null;

    if (stored) {
      theme.value = stored;
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches;
      theme.value = prefersDark ? "dark" : "light";
    }
  };

  // apply ke <html>
  watchEffect(() => {
    const root = document.documentElement;

    if (theme.value === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem("theme", theme.value);
  });

  const toggleTheme = () => {
    theme.value = theme.value === "dark" ? "light" : "dark";
  };

  initTheme();

  return {
    theme,
    toggleTheme,
  };
}
