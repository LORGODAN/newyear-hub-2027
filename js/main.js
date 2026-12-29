// Shared helpers: menu, messages, drawing, saving and sharing.
const $ = (id) => document.getElementById(id);

const menuBtn = $('menuBtn'), menu = $('menu');
menuBtn.addEventListener('click', () => {
  menuBtn.setAttribute('aria-expanded', menu.classList.toggle('open'));
});
menu.addEventListener('click', () => {
  menu.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', false);
});

let toastTimer;
function toast(text) {
  const t = $('toast');
  t.textContent = text;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3500);
}

// Break text into lines that fit, including very long words.
function wrapLines(ctx, text, maxWidth) {
  const lines = [];
  for (const paragraph of text.split('\n')) {
    let line = '';
    for (let word of paragraph.split(/\s+/).filter(Boolean)) {
      const test = line ? line + ' ' + word : word;
      if (ctx.measureText(test).width <= maxWidth) { line = test; continue; }
      if (line) lines.push(line);
      while (ctx.measureText(word).width > maxWidth) {
        let i = word.length - 1;
        while (i > 1 && ctx.measureText(word.slice(0, i)).width > maxWidth) i--;
        lines.push(word.slice(0, i));
        word = word.slice(i);
      }
      line = word;
    }
    if (line) lines.push(line);
  }
  return lines;
}

// Draw text in a box, shrinking the font until it fits.
function fitText(ctx, text, x, y, width, height, size, color, weight = 400, font = 'Poppins') {
  let lines;
  do {
    ctx.font = `${weight} ${size}px ${font}, sans-serif`;
    lines = wrapLines(ctx, text, width);
    if (lines.length * size * 1.35 <= height) break;
    size -= 2;
  } while (size > 14);
  ctx.fillStyle = color;
  ctx.textBaseline = 'top';
  lines.forEach((line, i) => ctx.fillText(line, x, y + i * size * 1.35));
}

function canvasBlob(canvas, type = 'image/png', quality) {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

function saveBlob(blob, filename) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  toast('Saved. Check your downloads.');
}

function openWhatsApp(text) {
  window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
}

// The public address of this site, wherever it is hosted.
function siteLink() {
  return location.protocol.startsWith('http') ? location.origin + location.pathname : '';
}

// Keep drafts on this device only. Storage may be blocked, so fail quietly.
function rememberForm(formId) {
  const form = $(formId);
  const fields = [...form.querySelectorAll('input, textarea')];
  try {
    const saved = JSON.parse(localStorage.getItem(formId)) || {};
    fields.forEach((f) => { if (saved[f.id]) f.value = saved[f.id]; });
  } catch (e) {}
  form.addEventListener('input', () => {
    try {
      localStorage.setItem(formId, JSON.stringify(Object.fromEntries(fields.map((f) => [f.id, f.value]))));
    } catch (e) {}
  });
}

$('shareSite').addEventListener('click', async () => {
  const text = 'Count down to 2027 with me on NewYear Hub 2027!';
  const url = siteLink();
  if (navigator.share) {
    try { await navigator.share({ title: 'NewYear Hub 2027', text, url }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  openWhatsApp(`${text} ${url}`);
});
