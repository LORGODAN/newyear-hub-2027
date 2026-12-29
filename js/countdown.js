// Countdown to midnight, 1 January 2027, in the visitor's own time zone.
// To test the midnight moment, add ?preview to the address (10-second countdown).
(() => {
  const target = location.search.includes('preview')
    ? Date.now() + 10000
    : new Date(2027, 0, 1, 0, 0, 0).getTime();
  let timer;

  function tick() {
    const left = target - Date.now();
    if (left <= 0) {
      clearInterval(timer);
      $('countdown').hidden = true;
      $('celebrate').hidden = false;
      fireworks(20000);
      return;
    }
    const s = Math.ceil(left / 1000);
    const parts = { days: s / 86400, hours: (s / 3600) % 24, minutes: (s / 60) % 60, seconds: s % 60 };
    for (const id in parts) $(id).textContent = String(Math.floor(parts[id])).padStart(2, '0');
  }

  function fireworks(duration) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = $('fireworks'), ctx = canvas.getContext('2d');
    const colors = ['#F5C76A', '#FF5500', '#FFFFFF', '#FF8A4C'];
    const start = performance.now();
    let sparks = [], last = 0;
    canvas.width = innerWidth;
    canvas.height = innerHeight;

    function frame(now) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (now - start < duration && now - last > 450) {
        last = now;
        const x = Math.random() * canvas.width, y = Math.random() * canvas.height * 0.6;
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 60; i++) {
          const a = Math.random() * Math.PI * 2, v = Math.random() * 4 + 1;
          sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, color });
        }
      }
      sparks = sparks.filter((p) => p.life > 0);
      for (const p of sparks) {
        p.x += p.vx; p.y += p.vy; p.vy += 0.04; p.life -= 0.015;
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, 3, 3);
      }
      ctx.globalAlpha = 1;
      if (now - start < duration || sparks.length) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  timer = setInterval(tick, 250);
  tick();
})();
