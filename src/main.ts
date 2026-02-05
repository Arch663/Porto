import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
const stored = localStorage.getItem("theme");

if (stored === "dark") {
  document.documentElement.classList.add("dark");
}
createApp(App).mount('#app')
