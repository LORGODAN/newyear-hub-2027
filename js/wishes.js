// Greeting card generator.
(() => {
  const messages = {
    family: [
      'Thank you for being my home. May 2027 bring our family good health, peace and joy.',
      'Another year of love and laughter together. May 2027 be kind to all of us.',
      'I am grateful for you every day. May this new year reward all your hard work.'],
    friends: [
      'Thanks for the laughs in 2026. Let us make 2027 even better!',
      'May 2027 bring you big wins, and may I be there to celebrate them with you.',
      'Good friends make good years. Here is to another one together!'],
    romantic: [
      'Every year is brighter with you in it. I cannot wait to share 2027 with you.',
      'My favourite part of 2026 was you. May 2027 bring us even closer.',
      'As the clock strikes twelve, you are my first wish and my happiest thought.'],
    business: [
      'Thank you for your support in 2026. We wish you a prosperous and successful 2027.',
      'It has been a pleasure serving you. May the new year bring growth to your work and business.',
      'We value your trust and look forward to achieving more together in 2027.'],
    church: [
      'May God bless you and keep you throughout 2027. Happy New Year!',
      'May the Lord guide your steps and fill your home with His peace in 2027.',
      'Giving thanks for 2026 and trusting God for 2027. Be richly blessed.'],
    general: [
      'Wishing you peace, happiness and success in 2027.',
      'May the new year bring fresh hope and good things your way.',
      'New year, new chances. May you make the most of every one.']
  };

  // Chichewa wishes. Ask a fluent speaker to check these before launch.
  const chichewa = {
    family: ['Zikomo chifukwa cha chikondi chanu. Chaka cha 2027 chibweretse moyo wabwino, mtendere ndi chimwemwe pabanja pathu.',
      'Ndimathokoza Mulungu chifukwa cha inu. Chaka chatsopanochi chikhale cha madalitso.'],
    friends: ['Zikomo chifukwa cha ubwenzi wathu mu 2026. Tiyeni 2027 ikhale yabwino koposa!',
      'Chaka cha 2027 chikubweretsere zabwino zambiri, bwenzi langa.'],
    romantic: ['Moyo wanga ndi wokoma chifukwa cha iwe. Ndikufuna kukhala nawe mu 2027.',
      'Iwe ndiwe chimwemwe changa. Chaka cha 2027 chitiyandikitse kwambiri.'],
    business: ['Zikomo chifukwa chotithandiza mu 2026. Tikukufunirani chaka cha 2027 chopambana.',
      'Ndife okondwa kugwira nanu ntchito. Chaka chatsopano chibweretse chitukuko.'],
    church: ['Mulungu akudalitseni ndi kukusungani mu chaka cha 2027.',
      'Ambuye atsogolere mapazi anu ndipo mtendere wawo ukhale pakhomo panu.'],
    general: ['Ndikukufunirani mtendere, chimwemwe ndi kupambana mu 2027.',
      'Chaka chatsopano chikubweretsereni chiyembekezo ndi zabwino zonse.']
  };
  const words = {
    en: { title: 'HAPPY NEW YEAR', greet: 'Happy New Year 2027!', dear: 'Dear', from: 'With best wishes,', invite: 'Make your own card here:' },
    ny: { title: 'CHAKA CHABWINO', greet: 'Chaka chatsopano chabwino!', dear: 'Wokondedwa', from: 'Ndi mafuno abwino,', invite: 'Pangani khadi lanu pano:' }
  };
  let photo = null;

  const themes = {
    gold: { bg: ['#101014', '#24201a'], main: '#F5C76A', text: '#FFFFFF', accent: '#FF5500' },
    sunset: { bg: ['#8f2a00', '#1d0d0a'], main: '#FFD58A', text: '#FFFFFF', accent: '#FFB347' },
    ivory: { bg: ['#FFFaf0', '#f3e6c8'], main: '#8a6414', text: '#2a241a', accent: '#c24100' }
  };

  const canvas = $('wishCanvas'), ctx = canvas.getContext('2d');
  let last = -1;

  function generate() {
    const list = ($('lang').value === 'ny' ? chichewa : messages)[$('category').value];
    last = (last + 1) % list.length;
    $('message').value = list[last];
    draw();
  }

  function draw() {
    const t = themes[$('template').value];
    const g = ctx.createLinearGradient(0, 0, 0, 1350);
    g.addColorStop(0, t.bg[0]);
    g.addColorStop(1, t.bg[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1080, 1350);

    // Scattered confetti in fixed positions, so the card does not jump while typing.
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = i % 3 ? t.main : t.accent;
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.arc((i * 397) % 1080, (i * 631) % 420, 2 + (i % 4), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = t.main;
    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, 1000, 1270);

    ctx.textAlign = 'center';
    const word = words[$('lang').value];
    fitText(ctx, word.title, 540, 140, 900, 90, 62, t.text, 800, 'Montserrat');
    fitText(ctx, '2027', 540, 230, 900, 370, photo ? 160 : 260, t.main, 800, 'Montserrat');
    if (photo) {
      const side = Math.min(photo.naturalWidth, photo.naturalHeight);
      ctx.save();
      ctx.beginPath();
      ctx.arc(540, 560, 150, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(photo, (photo.naturalWidth - side) / 2, (photo.naturalHeight - side) / 2, side, side, 390, 410, 300, 300);
      ctx.restore();
      ctx.beginPath();
      ctx.arc(540, 560, 154, 0, Math.PI * 2);
      ctx.stroke();
    }
    const to = $('to').value.trim(), from = $('from').value.trim();
    if (to) fitText(ctx, `${word.dear} ${to},`, 540, photo ? 740 : 630, 880, 70, 50, t.accent, 600);
    fitText(ctx, $('message').value, 540, photo ? 820 : 730, 840, photo ? 270 : 340, 48, t.text);
    if (from) fitText(ctx, `${word.from} ${from}`, 540, 1120, 880, 60, 40, t.main, 600);
    fitText(ctx, 'NewYear Hub 2027', 540, 1240, 900, 40, 24, t.main);
  }

  const filename = () => 'happy-new-year-2027.png';

  $('wishForm').addEventListener('submit', (e) => { e.preventDefault(); generate(); });
  $('category').addEventListener('change', () => { last = -1; generate(); });
  ['from', 'to', 'message', 'template'].forEach((id) => $(id).addEventListener('input', draw));

  document.querySelectorAll('.quote').forEach((button) => button.addEventListener('click', () => {
    $('message').value = button.textContent.trim();
    draw();
    $('wishes').scrollIntoView();
  }));

  // The image is prepared ahead of the tap: phones only allow sharing straight after a tap.
  let shareBlob = null, version = 0;
  function prepare() {
    const mine = ++version;
    shareBlob = null;
    canvasBlob(canvas).then((b) => { if (mine === version) shareBlob = b; });
  }
  const redraw = draw;
  draw = () => { redraw(); prepare(); };

  $('wishDownload').addEventListener('click', async () => saveBlob(await canvasBlob(canvas), filename()));

  $('wishShare').addEventListener('click', async () => {
    const to = $('to').value.trim(), from = $('from').value.trim();
    const word = words[$('lang').value];
    const text = `${to ? `${word.dear} ${to}, ` : ''}${$('message').value} ${word.greet}${from ? ` - ${from}` : ''}`
      + (siteLink() ? `\n\n${word.invite} ${siteLink()}` : '');
    const file = shareBlob && new File([shareBlob], filename(), { type: 'image/png' });
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], text }); return; }
      catch (e) { if (e.name === 'AbortError') return; }
    }
    openWhatsApp(text);
    toast('To send the picture too, download the card and attach it in WhatsApp.');
  });

  $('lang').addEventListener('change', () => { last = -1; generate(); });
  $('photo').addEventListener('change', () => {
    const file = $('photo').files[0];
    if (!file) return;
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => { photo = img; $('removePhoto').hidden = false; URL.revokeObjectURL(url); draw(); };
    img.onerror = () => { URL.revokeObjectURL(url); toast('That picture could not be opened. Try a JPG or PNG.'); };
    img.src = url;
  });
  $('removePhoto').addEventListener('click', () => {
    photo = null;
    $('photo').value = '';
    $('removePhoto').hidden = true;
    draw();
  });

  generate();
  document.fonts.ready.then(() => draw());
  Promise.all(['800 60px Montserrat', '400 40px Poppins', '600 40px Poppins'].map((f) => document.fonts.load(f)))
    .then(() => draw(), () => {});
})();
