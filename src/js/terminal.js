/**
 * terminal.js
 * Typewriter effect for the hero terminal panel.
 * Simulates a real bash session with colored output.
 */

const LINES = [
  { text: '$ npm run dev',                         delay: 0,    type: 'cmd' },
  { text: '',                                       delay: 400,  type: 'blank' },
  { text: '  api:dev   ▶  Fastify started',        delay: 500,  type: 'success' },
  { text: '  api:dev   ✓  PostgreSQL connected',   delay: 650,  type: 'success' },
  { text: '  api:dev   ✓  Redis connected',        delay: 800,  type: 'success' },
  { text: '  api:dev   ✓  BullMQ queues ready (4)',delay: 950,  type: 'success' },
  { text: '  api:dev   ✓  Socket.io listening',    delay: 1100, type: 'success' },
  { text: '  web:dev   ▲  Next.js 16 ready',       delay: 1300, type: 'info' },
  { text: '',                                       delay: 1500, type: 'blank' },
  { text: '  → Local:  http://localhost:3000',      delay: 1600, type: 'url' },
  { text: '  → API:    http://localhost:3001',      delay: 1700, type: 'url' },
  { text: '',                                       delay: 1900, type: 'blank' },
  { text: '$ curl /webhooks/whatsapp -X POST',     delay: 2100, type: 'cmd' },
  { text: '  ✓ Signature verified (HMAC-SHA256)',  delay: 2600, type: 'success' },
  { text: '  ✓ Enqueued: webhook.process #1041',   delay: 2750, type: 'success' },
  { text: '  ✓ Message saved → conversation#4821', delay: 2900, type: 'success' },
  { text: '  ✓ Socket.io emit: message:new',       delay: 3050, type: 'success' },
  { text: '',                                       delay: 3200, type: 'blank' },
  { text: '$ _',                                   delay: 3400, type: 'cmd' },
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
