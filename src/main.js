// src/main.js — v1: переключатель тем

import "./style.css";

// Переключатель
const themeToggle = document.getElementById("themeToggle");

// Загружаем сохранённую тему или системную
const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (savedTheme) {
  document.documentElement.classList.toggle("dark", savedTheme === "dark");
} else {
  document.documentElement.classList.toggle("dark", prefersDark);
}

// Обновляем aria-label
function updateAriaLabel() {
  const isDark = document.documentElement.classList.contains("dark");
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему"
  );
}

updateAriaLabel();

// Обработчик клика
themeToggle.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  const isDark = document.documentElement.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateAriaLabel();
});
