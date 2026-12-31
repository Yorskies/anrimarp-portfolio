/**
 * theme.js — Permanently keeps dark terminal theme active.
 */

const html = document.documentElement;

function initTheme() {
  html.classList.add('dark');
}

function bindThemeToggle() {
  // No-op: theme is locked to dark mode for consistent brand contrast.
}

export { initTheme, bindThemeToggle };
