/**
 * main.js — Portfolio entry point
 *
 * Orchestrates all modules:
 *   - ParticleSystem  (hero background)
 *   - animations.js   (anime.js v4 animations)
 *   - terminal.js     (hero typewriter effect)
 */

import { ParticleSystem } from './particles.js';
import { startTerminal }  from './terminal.js';
import {
  heroEntrance,
  heroCounters,
  floatingTagsEntrance,
  drawArchitecture,
  initNav,
  initTabs,
  initScrollReveal,
  init3DTilt,
  initActiveNavLinks,
} from './animations.js';

/* ─────────────────────────────────────────────────────────────
   Boot — wait for DOM
   ───────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', boot);

function boot() {
  // 1. Navigation setup
  initNav();

  // 2. Particle background
  const canvas = document.getElementById('particles-canvas');
  if (canvas) new ParticleSystem(canvas);

  // 3. Hero entrance animations
  heroEntrance();
  heroCounters();
  floatingTagsEntrance();

  // 4. Terminal typewriter
  startTerminal('terminal-output', 1200);

  // 5. Scroll-triggered reveals
  initScrollReveal();

  // 6. Project tabs + architecture diagram on first open
  initTabs();
  // Auto-draw on load since architecture tab is default
  requestAnimationFrame(() => setTimeout(drawArchitecture, 300));

  // 7. 3D tilt on skill cards
  init3DTilt();

  // 8. Active nav link highlight
  initActiveNavLinks();

  // 9. Smooth scroll for anchor links
  initSmoothScroll();
}

/* ─────────────────────────────────────────────────────────────
   Smooth scroll helper (respects offset for fixed nav)
   ───────────────────────────────────────────────────────────── */
function initSmoothScroll() {
  const NAV_HEIGHT = 70;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href   = anchor.getAttribute('href');
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}
