/**
 * particles.js
 * Canvas-based particle system for the hero background.
 * Pure vanilla JS — no dependencies.
 */

export class ParticleSystem {
  /** @param {HTMLCanvasElement} canvas */
  constructor(canvas) {
    this.canvas  = canvas;
    this.ctx     = canvas.getContext('2d');
    this.particles = [];
    this.mouse   = { x: -9999, y: -9999 };
    this.raf     = null;
    this.paused  = false;

    this._config = {
      count:        60,
      maxRadius:    2.2,
      minRadius:    0.5,
      speed:        0.35,
      connectDist:  140,
      mouseRepel:   100,
      colorPrimary: '0,212,255',   // cyan
      colorAccent:  '147,51,234',  // purple
    };

    this._resize();
    this._spawn();
    this._listen();
    this._tick();
  }

  _resize() {
    const dpr = window.devicePixelRatio || 1;
    const { offsetWidth: w, offsetHeight: h } = this.canvas.parentElement;
    this.canvas.width  = w * dpr;
    this.canvas.height = h * dpr;
    this.canvas.style.width  = w + 'px';
    this.canvas.style.height = h + 'px';
    this.ctx.scale(dpr, dpr);
    this.W = w;
    this.H = h;
  }

  _spawn() {
    const { count, maxRadius, minRadius, speed } = this._config;
    this.particles = Array.from({ length: count }, () => ({
      x:   Math.random() * this.W,
      y:   Math.random() * this.H,
      vx:  (Math.random() - 0.5) * speed,
      vy:  (Math.random() - 0.5) * speed,
      r:   minRadius + Math.random() * (maxRadius - minRadius),
      alpha: 0.15 + Math.random() * 0.55,
      hue: Math.random() > 0.7 ? this._config.colorAccent : this._config.colorPrimary,
    }));
  }

  _listen() {
    window.addEventListener('resize', () => {
      this._resize();
      this._spawn();
    });

    this.canvas.closest('section')?.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    });

    this.canvas.closest('section')?.addEventListener('mouseleave', () => {
      this.mouse.x = -9999;
      this.mouse.y = -9999;
    });

    // Pause when tab is hidden to save resources
    document.addEventListener('visibilitychange', () => {
      this.paused = document.hidden;
      if (!this.paused) this._tick();
    });
  }

  _tick() {
    if (this.paused) return;

    const { ctx, W, H, particles, mouse } = this;
    const { connectDist, mouseRepel } = this._config;

    ctx.clearRect(0, 0, W, H);

    for (const p of particles) {
      // Mouse repulsion
      const dx   = p.x - mouse.x;
      const dy   = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouseRepel) {
        const force = (mouseRepel - dist) / mouseRepel;
        p.vx += (dx / dist) * force * 0.4;
        p.vy += (dy / dist) * force * 0.4;
      }

      // Velocity damping
      p.vx *= 0.995;
      p.vy *= 0.995;

      // Move
      p.x += p.vx;
      p.y += p.vy;

      // Bounce off edges
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      p.x = Math.max(0, Math.min(W, p.x));
      p.y = Math.max(0, Math.min(H, p.y));

      // Draw dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
      ctx.fill();
    }

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d  = Math.sqrt(dx * dx + dy * dy);

        if (d < connectDist) {
          const alpha = (1 - d / connectDist) * 0.18;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    this.raf = requestAnimationFrame(() => this._tick());
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.paused = true;
  }
}
