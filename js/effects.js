// Home page slideshow.
(() => {
  const slides = document.querySelectorAll('.slides i');
  const captions = [
    ['Celebrate: send a wish →', '#wishes'],
    ['Reflect: look back at 2026 →', '#review'],
    ['Dream: plan your 2027 →', '#goals']
  ];
  let current = 0;

  function next() {
    slides[current].classList.remove('on');
    current = (current + 1) % slides.length;
    slides[current].classList.add('on');
    [$('caption').textContent, $('caption').hash] = captions[current];
  }
  // Visitors who ask their device for less motion see a still slide.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(next, 5000);
})();
