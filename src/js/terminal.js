/**
 * terminal.js
 * Typewriter effect for the hero terminal panel.
 * Simulates a real bash session with colored output.
 */

const LINES = [
  { text: '$ gabriel --projects',                   delay: 0,    type: 'cmd' },
  { text: '',                                       delay: 400,  type: 'blank' },
  { text: '  ✓ CRM Messaging       Fastify + Socket.io + BullMQ',   delay: 500,  type: 'success' },
  { text: '  ✓ Tienda WhatsApp     Next.js + Supabase + MercadoPago',delay: 700,  type: 'success' },
  { text: '  ✓ Aldea Logistics     Fastify + Prisma + Stripe',      delay: 900,  type: 'success' },
  { text: '  ✓ Food Delivery       Flutter + Firebase + Riverpod',   delay: 1100, type: 'success' },
  { text: '  ✓ Portal Noticias     Next.js + Supabase + Tiptap',    delay: 1300, type: 'success' },
  { text: '',                                       delay: 1500, type: 'blank' },
  { text: '$ gabriel --stack',                      delay: 1700, type: 'cmd' },
  { text: '',                                       delay: 2100, type: 'blank' },
  { text: '  Backend   Node.js · Fastify · Prisma · Supabase',      delay: 2200, type: 'info' },
  { text: '  Frontend  Next.js · React · Zustand · Tailwind',       delay: 2400, type: 'info' },
  { text: '  Mobile    Flutter · Dart · Riverpod · Firebase',        delay: 2600, type: 'info' },
  { text: '  Payments  Stripe · MercadoPago · Webhooks',             delay: 2800, type: 'url' },
  { text: '',                                       delay: 3000, type: 'blank' },
  { text: '  → 5 proyectos · 60+ endpoints · 8+ integraciones',     delay: 3200, type: 'url' },
  { text: '',                                       delay: 3400, type: 'blank' },
  { text: '$ _',                                   delay: 3600, type: 'cmd' },
];

const COLOR = {
  cmd:     '#00d4ff',
  success: '#22c55e',
  info:    '#9333ea',
  url:     '#f59e0b',
  blank:   'transparent',
};

/**
 * @param {string} outputId  - id of the <pre> to append to
 * @param {number} [startDelay=800] - ms before typing begins
 */
export function startTerminal(outputId = 'terminal-output', startDelay = 800) {
  const output = document.getElementById(outputId);
  if (!output) return;

  let totalDelay = startDelay;

  LINES.forEach(({ text, delay, type }) => {
    totalDelay += delay === 0 ? 0 : delay;

    setTimeout(() => {
      if (type === 'blank') {
        output.innerHTML += '\n';
        return;
      }

      const color = COLOR[type] ?? '#e8e8f8';
      const span  = document.createElement('span');
      span.style.color  = color;
      span.style.display = 'block';

      if (type === 'cmd') {
        typeText(span, text, 40, () => output.scrollTop = output.scrollHeight);
      } else {
        span.textContent = text;
      }

      output.appendChild(span);
      output.scrollTop = output.scrollHeight;
    }, totalDelay);
  });
}

/**
 * Types text character by character into an element.
 * @param {HTMLElement} el
 * @param {string} text
 * @param {number} speed   - ms per character
 * @param {Function} [onChar]
 */
function typeText(el, text, speed, onChar) {
  let i = 0;
  const interval = setInterval(() => {
    el.textContent += text[i] ?? '';
    i++;
    onChar?.();
    if (i >= text.length) clearInterval(interval);
  }, speed);
}
