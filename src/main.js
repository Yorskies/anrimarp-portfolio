/**
 * main.js — Application Entry Point
 * Imports stylesheet and initializes all modules.
 */

// Import Tailwind CSS (processed by PostCSS via Vite)
import './style.css';

// Import modules
import { initTheme, bindThemeToggle } from './js/theme.js';
import {
  initMobileMenu,
  initSmoothScroll,
  initNavbarScroll,
  initBackToTop,
  initActiveNavHighlighting,
} from './js/navigation.js';
import { initTypewriter, initScrollReveal } from './js/animations.js';
import { initGithubData } from './js/github.js';

// ─── Initialize theme immediately (before DOM ready to prevent FOUC) ───
initTheme();

// ─── Initialize everything else after DOM is ready ───
document.addEventListener('DOMContentLoaded', async () => {
  // Theme toggle
  bindThemeToggle();

  // Navigation
  initMobileMenu();
  initSmoothScroll();
  initNavbarScroll();
  initBackToTop();
  initActiveNavHighlighting();

  const preloader = document.getElementById('preloader');
  const bootBadge = document.getElementById('boot-status-badge');
  const preloaderLogs = document.getElementById('preloader-logs');
  
  const hidePreloader = () => {
    if (preloader) {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
        // Initialize animations only after page is visible to prevent glitches
        initTypewriter();
        initScrollReveal();
      }, 500); // Wait for CSS transition
    } else {
      initTypewriter();
      initScrollReveal();
    }
  };

  try {
    // Implement fallback timeout for fetch (e.g., 4 seconds)
    const fetchPromise = initGithubData();
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('TIMEOUT_ERROR')), 4000)
    );

    await Promise.race([fetchPromise, timeoutPromise]);
    
    if (bootBadge) {
      bootBadge.textContent = '[SYNC_OK]';
      bootBadge.className = 'text-[10px] bracket-tag text-terminal-green';
    }
    
    // Give user a brief moment to see the success log before fading out
    setTimeout(hidePreloader, 800);
    
  } catch (error) {
    if (bootBadge) {
      bootBadge.textContent = '[SYNC_FAILED]';
      bootBadge.className = 'text-[10px] bracket-tag text-terminal-amber';
    }
    
    if (preloaderLogs && error.message === 'TIMEOUT_ERROR') {
      const p = document.createElement('p');
      p.className = 'text-terminal-amber';
      p.innerHTML = `> [SYS] Connection timeout. Resuming boot sequence...`;
      preloaderLogs.appendChild(p);
      preloaderLogs.scrollTop = preloaderLogs.scrollHeight;
    }
    
    // Fallback: Still show the site after a brief delay
    setTimeout(hidePreloader, 1500);
  }
});
