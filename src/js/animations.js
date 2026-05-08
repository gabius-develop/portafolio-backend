/**
 * animations.js
 * All anime.js v4 animation definitions.
 * Exports individual functions consumed by main.js.
 */

import { animate, createTimeline, stagger } from
  'https://cdn.jsdelivr.net/npm/animejs@4/lib/anime.esm.min.js';

/* ─────────────────────────────────────────────────────────────
   HERO — entrance sequence
   ───────────────────────────────────────────────────────────── */
export function heroEntrance() {
  const tl = createTimeline({ defaults: { ease: 'outExpo' } });

  // Badge slides in
  tl.add('#hero-badge', {
    opacity:    [0, 1],
    translateY: [20, 0],
    duration:   600,
  }, 200);

  // Name
  tl.add('.title__name', {
    opacity:    [0, 1],
    translateY: [40, 0],
    duration:   700,
  }, 400);

  // Role line
  tl.add('.title__role', {
    opacity:    [0, 1],
    translateY: [20, 0],
    duration:   600,
  }, 600);

  // Subtitle
  tl.add('#hero-sub', {
    opacity:    [0, 1],
    translateY: [20, 0],
    duration:   600,
  }, 750);

  // Stats
  tl.add('#hero-stats', {
    opacity:  [0, 1],
    duration: 500,
  }, 900);

  // CTA buttons
  tl.add('#hero-cta', {
    opacity:    [0, 1],
    translateY: [20, 0],
    duration:   600,
  }, 1000);

  // Terminal panel
  tl.add('#hero-visual', {
    opacity:      [0, 1],
    translateX:   [50, 0],
    duration:     800,
  }, 500);

  return tl;
}

/* ─────────────────────────────────────────────────────────────
   HERO — stats counter
   ───────────────────────────────────────────────────────────── */
export function heroCounters() {
  document.querySelectorAll('.hstat__n[data-target]').forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    animate(el, {
      innerHTML: [0, target],
      duration:  1800,
      ease:      'outExpo',
      delay:     900,
      modifier:  Math.round,
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   HERO — floating tags stagger fade in
   ───────────────────────────────────────────────────────────── */
export function floatingTagsEntrance() {
  animate('.ftag', {
    opacity:    [0, 1],
    translateY: [10, 0],
    duration:   600,
    delay:      stagger(120, { start: 1200 }),
    ease:       'outExpo',
  });
}

/* ─────────────────────────────────────────────────────────────
   ABOUT — skill bar fill animation
   ───────────────────────────────────────────────────────────── */
export function animateSkillBars() {
  document.querySelectorAll('.acard__bar-fill').forEach((bar) => {
    bar.classList.add('animated');
  });
}

/* ─────────────────────────────────────────────────────────────
   ABOUT — metric counters (card)
   ───────────────────────────────────────────────────────────── */
export function aboutCounters() {
  document.querySelectorAll('.metric__n[data-target]').forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    animate(el, {
      innerHTML: [0, target],
      duration:  1500,
      ease:      'outExpo',
      modifier:  Math.round,
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   SKILLS — card stagger entrance
   ───────────────────────────────────────────────────────────── */
export function skillCardsEntrance() {
  animate('.skill-card', {
    opacity:   [0, 1],
    scale:     [0.8, 1],
    translateY: [20, 0],
    duration:  500,
    delay:     stagger(60, { grid: [6, 3] }),
    ease:      'outExpo',
  });
}

/* ─────────────────────────────────────────────────────────────
   ARCHITECTURE SVG — draw paths
   ───────────────────────────────────────────────────────────── */
export function drawArchitecture() {
  const paths = document.querySelectorAll('.arch-path');

  // Set each path's dasharray to its own length so they all draw from zero
  paths.forEach((path) => {
    const length = path.getTotalLength?.() ?? 300;
    path.style.strokeDasharray  = String(length);
    path.style.strokeDashoffset = String(length);
  });

  // Animate all paths from their current (full) dashoffset to 0
  paths.forEach((path, i) => {
    const length = parseFloat(path.style.strokeDashoffset) || 300;
    animate(path, {
      strokeDashoffset: [length, 0],
      duration:  1000,
      delay:     i * 150,
      ease:      'inOutExpo',
    });
  });

  // Nodes pop in
  animate('.arch-node', {
    opacity:   [0, 1],
    scale:     [0.7, 1],
    duration:  600,
    delay:     stagger(120, { start: 400 }),
    ease:      'outBack',
  });

  // Pulse main node
  animate('#node-api .node-rect--main', {
    opacity:  [0.7, 1],
    duration: 1500,
    loop:     true,
    direction:'alternate',
    ease:     'inOutSine',
  });

  // Animate flow dots
  animateFlowDot('dot1', '#p-fe-api',  1000, 2200);
  animateFlowDot('dot2', '#p-api-q',   1400, 2400);
  animateFlowDot('dot3', '#p-q-worker',1800, 2600);
  animateFlowDot('dot4', '#p-api-db',  1600, 2800);
}

function animateFlowDot(dotId, pathId, startDelay, loopDelay) {
  const dot  = document.getElementById(dotId);
  const path = document.getElementById(pathId);
  if (!dot || !path) return;

  const length = path.getTotalLength?.() ?? 100;

  function runDot() {
    dot.style.opacity = '1';
    const pt0 = path.getPointAtLength(0);
    dot.setAttribute('cx', pt0.x);
    dot.setAttribute('cy', pt0.y);

    let progress = 0;
    const duration = 900;
    const start    = performance.now() + startDelay;

    function frame(now) {
      if (now < start) { requestAnimationFrame(frame); return; }
      const elapsed = now - start;
      progress = Math.min(elapsed / duration, 1);
      const pt = path.getPointAtLength(progress * length);
      dot.setAttribute('cx', pt.x);
      dot.setAttribute('cy', pt.y);
      dot.style.opacity = String(1 - Math.pow(progress, 3));

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        dot.style.opacity = '0';
        setTimeout(runDot, loopDelay);
      }
    }
    requestAnimationFrame(frame);
  }

  setTimeout(runDot, startDelay);
}

/* ─────────────────────────────────────────────────────────────
   METRICS — counter number animation
   ───────────────────────────────────────────────────────────── */
export function animateMetrics() {
  document.querySelectorAll('.mcard__n[data-target]').forEach((el) => {
    const target = parseInt(el.dataset.target, 10);
    animate(el, {
      innerHTML: [0, target],
      duration:  1600,
      ease:      'outExpo',
      modifier:  Math.round,
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   NAV — scroll tint
   ───────────────────────────────────────────────────────────── */
export function initNav() {
  const nav    = document.getElementById('nav');
  const burger = document.getElementById('nav-burger');
  const links  = nav.querySelector('.nav__links');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  burger?.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile nav on link click
  links?.querySelectorAll('.nav__link').forEach((a) => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

/* ─────────────────────────────────────────────────────────────
   TABS — project section
   ───────────────────────────────────────────────────────────── */
export function initTabs() {
  const buttons = document.querySelectorAll('.ptab');
  const panels  = document.querySelectorAll('.tab-panel');

  let active = null;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn === active) return;
      active = btn;

      buttons.forEach((b) => b.classList.remove('ptab--active'));
      btn.classList.add('ptab--active');

      const targetId = 'tab-' + btn.dataset.tab;
      panels.forEach((p) => {
        const isTarget = p.id === targetId;
        p.classList.toggle('tab-panel--active', isTarget);
      });

      // Trigger SVG animation when architecture tab opens
      if (btn.dataset.tab === 'architecture') {
        setTimeout(drawArchitecture, 50);
      }
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   SCROLL reveal — IntersectionObserver
   ───────────────────────────────────────────────────────────── */
export function initScrollReveal() {
  const revealSelectors = [
    '.reveal-up',
    '.reveal-left',
    '.reveal-right',
  ];

  const elements = document.querySelectorAll(revealSelectors.join(','));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);

          // Trigger section-specific animations
          const section = entry.target.closest('section');
          if (!section) return;

          if (section.id === 'about' && entry.target.classList.contains('reveal-right')) {
            aboutCounters();
            animateSkillBars();
          }
          if (section.id === 'skills' && entry.target.classList.contains('reveal-up')) {
            skillCardsEntrance();
          }
          if (section.id === 'metrics' && entry.target.classList.contains('reveal-up')) {
            animateMetrics();
          }
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ─────────────────────────────────────────────────────────────
   SKILL CARD — 3D tilt on mouse move
   ───────────────────────────────────────────────────────────── */
export function init3DTilt() {
  document.querySelectorAll('.skill-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect    = card.getBoundingClientRect();
      const centerX = rect.left + rect.width  / 2;
      const centerY = rect.top  + rect.height / 2;
      const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * -8;
      const rotateY = ((e.clientX - centerX) / (rect.width  / 2)) *  8;

      card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.04)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ─────────────────────────────────────────────────────────────
   ACTIVE NAV LINK — highlight on scroll
   ───────────────────────────────────────────────────────────── */
export function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link[href^="#"]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            const active = link.getAttribute('href') === '#' + id;
            link.style.color = active ? 'var(--c-cyan)' : '';
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((s) => observer.observe(s));
}
