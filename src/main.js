/**
 * main.js — Application Entry Point
 */

import './style.css';

import { initTheme } from './js/theme.js';
import {
  initMobileMenu,
  initSmoothScroll,
  initNavbarScroll,
  initBackToTop,
  initActiveNavHighlighting,
} from './js/navigation.js';
import { initScrollReveal } from './js/animations.js';
import { initGithubData } from './js/github.js';

initTheme();

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initSmoothScroll();
  initNavbarScroll();
  initBackToTop();
  initActiveNavHighlighting();
  initScrollReveal();

  initGithubData().catch(() => {});
});
