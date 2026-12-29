// Year in Review poster and 2027 goal sheet (PNG and PDF).
(() => {
  function poster(canvas, title, subtitle, sections, emptyText) {
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#101014';
    ctx.fillRect(0, 0, 1080, 1620);
    ctx.strokeStyle = '#F5C76A';
    ctx.lineWidth = 4;
    ctx.strokeRect(30, 30, 1020, 1560);
    ctx.textAlign = 'center';
    fitText(ctx, title, 540, 80, 960, 100, 70, '#F5C76A', 800, 'Montserrat');
    fitText(ctx, subtitle, 540, 180, 940, 50, 34, '#A8A6AD');

    const filled = sections.filter(([, value]) => value.trim());
    ctx.textAlign = 'left';
    if (!filled.length) {
      ctx.textAlign = 'center';
      fitText(ctx, emptyText, 540, 720, 800, 200, 40, '#A8A6AD');
    }
    const step = Math.min(330, 1250 / (filled.length || 1));
    filled.forEach(([label, value], i) => {
      const y = 270 + i * step;
      ctx.fillStyle = '#FF5500';
      ctx.fillRect(80, y + 6, 10, step - 40);
      fitText(ctx, label.toUpperCase(), 120, y, 880, 40, 28, '#F5C76A', 600);
      fitText(ctx, value.trim(), 120, y + 48, 880, step - 72, 36, '#FFFFFF');
    });
    ctx.textAlign = 'center';
    fitText(ctx, 'NewYear Hub 2027', 540, 1540, 900, 40, 24, '#A8A6AD');
  }

  const drawReview = () => {
    const name = $('rName').value.trim();
    poster($('reviewCanvas'), 'MY 2026', name ? `${name}'s year in review` : 'My year in review', [
      ['Biggest achievement', $('r1').value],
      ['Biggest challenge', $('r2').value],
      ['Lesson learned', $('r3').value],
      ['Grateful for', $('r4').value],
      ['Unforgettable memory', $('r5').value]
    ], 'Answer the questions to fill your poster.');
  };

  const drawGoals = () => {
    const name = $('gName').value.trim();
    poster($('goalCanvas'), 'MY 2027 GOALS', name ? `${name}'s plan` : 'Dream. Plan. Achieve.', [
      ['Personal', $('g1').value],
      ['Education', $('g2').value],
      ['Career', $('g3').value],
      ['Financial', $('g4').value],
      ['Business', $('g5').value],
      ['New habits', $('g6').value]
    ], 'Write your goals to fill your sheet.');
  };

  // A one-page A4 PDF holding the sheet as a JPEG. No library needed.
  async function makePdf(canvas) {
    const jpg = new Uint8Array(await (await canvasBlob(canvas, 'image/jpeg', 0.92)).arrayBuffer());
    const enc = new TextEncoder(), parts = [], offsets = [];
    let length = 0;
    const add = (data) => {
      const bytes = typeof data === 'string' ? enc.encode(data) : data;
      parts.push(bytes);
      length += bytes.length;
    };
    const object = (n, body) => { offsets[n] = length; add(`${n} 0 obj\n${body}\nendobj\n`); };
    const h = 842, w = h * canvas.width / canvas.height, x = (595 - w) / 2;
    const content = `0.063 0.063 0.078 rg 0 0 595 842 re f q ${w.toFixed(2)} 0 0 ${h} ${x.toFixed(2)} 0 cm /Im0 Do Q`;

    add('%PDF-1.4\n');
    object(1, '<< /Type /Catalog /Pages 2 0 R >>');
    object(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    object(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
    offsets[4] = length;
    add(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`);
    add(jpg);
    add('\nendstream\nendobj\n');
    object(5, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
    const xref = length;
    add('xref\n0 6\n0000000000 65535 f \n');
    for (let i = 1; i <= 5; i++) add(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
  }

  const setups = [['reviewForm', drawReview], ['goalForm', drawGoals]];
  setups.forEach(([id, draw]) => {
    rememberForm(id);
    $(id).addEventListener('input', draw);
    $(id).addEventListener('submit', (e) => {
      e.preventDefault();
      draw();
      $(id).nextElementSibling.scrollIntoView({ block: 'nearest' });
    });
    draw();
    document.fonts.ready.then(draw);
  });

  document.querySelectorAll('[data-clear]').forEach((button) => button.addEventListener('click', () => {
    const id = button.dataset.clear;
    if (!confirm('Clear everything you typed here?')) return;
    $(id).reset();
    try { localStorage.removeItem(id); } catch (e) {}
    setups.find(([formId]) => formId === id)[1]();
  }));

  $('reviewDownload').addEventListener('click', async () => saveBlob(await canvasBlob($('reviewCanvas')), 'my-2026-review.png'));
  $('goalPng').addEventListener('click', async () => saveBlob(await canvasBlob($('goalCanvas')), 'my-2027-goals.png'));
  $('goalPdf').addEventListener('click', async () => saveBlob(await makePdf($('goalCanvas')), 'my-2027-goals.pdf'));
})();
