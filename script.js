/* ===== 1. Chat demo: Telegram / Instagram almashtirgich ===== */
const dialogs = {
  tg: [
    ['me',  'Salom! Yangi buyurtma bermoqchiman.'],
    ['bot', 'Assalomu alaykum! Qaysi mahsulot kerak?'],
    ['me',  'Oq krossovka, 42-razmer.'],
    ['bot', 'Bor. Narxi 450 000 so‘m. Buyurtma beraymi?']
  ],
  ig: [
    ['me',  'Bu ko‘ylak qancha turadi?'],
    ['bot', 'Salom! 289 000 so‘m. S va M razmerlar bor.'],
    ['me',  'M ni olaman, Toshkentga yetkazasizlarmi?'],
    ['bot', 'Ha, ertaga yetkazamiz. Manzilingizni yozing.']
  ]
};
const chat = document.getElementById('chat');
let chatRun = 0; // eski animatsiyani to‘xtatish uchun

const wait = ms => new Promise(r => setTimeout(r, ms));

async function playChat(channel) {
  const id = ++chatRun;
  chat.innerHTML = '';
  for (const [who, text] of dialogs[channel]) {
    if (id !== chatRun) return;
    const el = document.createElement('div');
    el.className = `msg ${who}`;
    if (who === 'bot') { el.classList.add('typing'); el.textContent = '•••'; chat.append(el); await wait(800); }
    else chat.append(el);
    if (id !== chatRun) return;
    el.classList.remove('typing');
    el.textContent = text;
    await wait(1100);
  }
}
document.querySelectorAll('.tab').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('on', b === btn));
  playChat(btn.dataset.ch);
}));

/* ===== 3. Ovoz to‘lqini ===== */
const wave = document.getElementById('wave');
const bars = Array.from({ length: 36 }, () => wave.appendChild(document.createElement('i')));
setInterval(() => bars.forEach(b => (b.style.height = 12 + Math.random() * 88 + '%')), 220);

/* ===== 6. Raqamni sanash ===== */
function countUp(el) {
  const target = +el.dataset.count, start = performance.now();
  const tick = now => {
    const p = Math.min((now - start) / 1200, 1);
    el.textContent = Math.round(target * p);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ===== Bo‘lim ko‘ringanda ishga tushirish + nuqtalarni yangilash ===== */
const dots = document.querySelectorAll('.dots a');
const seen = new Set();
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const sec = e.target;
    dots.forEach(d => d.classList.toggle('on', d.getAttribute('href') === '#' + sec.id));
    if (seen.has(sec.id)) return;
    seen.add(sec.id);
    sec.classList.add('seen');
    if (sec.id === 'bot') playChat('tg');
    if (sec.id === 'stats') countUp(sec.querySelector('[data-count]'));
  });
}, { threshold: 0.5 });
document.querySelectorAll('.sec').forEach(s => io.observe(s));

/* ===== Header: skroll qilinganda ixchamlashadi ===== */
const topbar = document.getElementById('top');
const onScroll = () => topbar.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
