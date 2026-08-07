// Mobile nav toggle + copy-to-clipboard for prompt blocks.
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('open'));
    });
  }

  document.querySelectorAll('.copyblock').forEach((block) => {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = 'COPY';
    btn.addEventListener('click', async () => {
      const text = block.querySelector('.prompt-text');
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text.textContent.trim());
        btn.textContent = 'COPIED!';
        setTimeout(() => { btn.textContent = 'COPY'; }, 1600);
      } catch {
        btn.textContent = 'PRESS CTRL+C';
        const range = document.createRange();
        range.selectNodeContents(text);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        setTimeout(() => { btn.textContent = 'COPY'; }, 2500);
      }
    });
    block.appendChild(btn);
  });
});
