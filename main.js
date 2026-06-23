/* ===============================
   LOVEE JENI HEELS – main.js
   =============================== */

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== PARALLAX HERO =====
const heroImg = document.getElementById('heroImg');
window.addEventListener('scroll', () => {
  if (window.scrollY < window.innerHeight) {
    heroImg.style.transform = `scale(1.05) translateY(${window.scrollY * 0.15}px)`;
  }
}, { passive: true });

// ===== COLOR SELECTOR =====
const productImages = {
  cream:   'assets/product-cream.png',
  biscuit: 'assets/product-biscuit.png',
  black:   'assets/product-black.png',
  detail:  'assets/heel-detail.png',
};
const productLabels = {
  cream:   'Light Cream',
  biscuit: 'Biscuit',
  black:   'Hitam',
  detail:  'Detail Heel',
};

function selectColor(btn) {
  document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const color = btn.dataset.color;
  updateProductImage(color);
  // Sync select in form
  const warnaSelect = document.getElementById('warna');
  if (warnaSelect && btn.dataset.label) {
    for (let opt of warnaSelect.options) {
      if (opt.value === btn.dataset.label) { warnaSelect.value = opt.value; break; }
    }
  }
}

function updateProductImage(color) {
  const img = document.getElementById('productImg');
  const tag = document.getElementById('productTag');
  if (!img || !productImages[color]) return;
  img.style.opacity = '0';
  setTimeout(() => {
    img.src = productImages[color];
    img.alt = productLabels[color] || color;
    if (tag) tag.textContent = productLabels[color] || color;
    img.style.opacity = '1';
    img.style.transition = 'opacity 0.3s ease';
  }, 150);
  // Sync thumbnails
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  const activeThumb = document.querySelector(`.thumb[alt="${productLabels[color]}"]`);
  if (activeThumb) activeThumb.classList.add('active');
}

function selectThumb(thumb, color) {
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
  updateProductImage(color);
}

// ===== QTY CONTROL =====
const PRICE = 219000;
function changeQty(delta) {
  const input = document.getElementById('qty');
  let val = parseInt(input.value) + delta;
  if (val < 1) val = 1;
  if (val > 10) val = 10;
  input.value = val;
  updateTotal();
}
function updateTotal() {
  const qty = parseInt(document.getElementById('qty')?.value || 1);
  const total = qty * PRICE;
  const fmt = (n) => 'Rp ' + n.toLocaleString('id-ID');
  const hargaEl = document.getElementById('totalHarga');
  const finalEl = document.getElementById('totalFinal');
  if (hargaEl) hargaEl.textContent = fmt(total);
  if (finalEl) finalEl.textContent = fmt(total);
}

// ===== PAYMENT TOGGLE =====
function showPayment(type) {
  document.getElementById('paymentTransfer').classList.toggle('hidden', type !== 'transfer');
  document.getElementById('paymentQris').classList.toggle('hidden', type !== 'qris');
}

// ===== COPY TEXT =====
function copyText(text) {
  navigator.clipboard.writeText(text).then(() => {
    const toast = document.createElement('div');
    toast.textContent = '✓ Nomor rekening disalin!';
    toast.style.cssText = `
      position:fixed; bottom:90px; left:50%; transform:translateX(-50%);
      background:#1A1A1A; color:#fff; padding:10px 22px; border-radius:30px;
      font-size:13px; font-weight:600; z-index:999;
      animation: fadeInOut 2s ease forwards;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
  });
}
const style = document.createElement('style');
style.textContent = `@keyframes fadeInOut {
  0%   { opacity:0; transform:translateX(-50%) translateY(10px); }
  20%  { opacity:1; transform:translateX(-50%) translateY(0); }
  80%  { opacity:1; }
  100% { opacity:0; }
}`;
document.head.appendChild(style);

// ===== ORDER SUBMIT =====
function submitOrder() {
  const nama    = document.getElementById('nama')?.value.trim();
  const wa      = document.getElementById('wa')?.value.trim();
  const alamat  = document.getElementById('alamat')?.value.trim();
  const warna   = document.getElementById('warna')?.value;
  const ukuran  = document.getElementById('ukuran')?.value;
  const qty     = document.getElementById('qty')?.value || '1';
  const ekspedisi = document.querySelector('input[name="ekspedisi"]:checked')?.value || 'JNE REG';
  const payment   = document.querySelector('input[name="payment"]:checked')?.value || 'transfer';

  // Validation
  const errors = [];
  if (!nama)   errors.push('Nama lengkap wajib diisi');
  if (!wa)     errors.push('Nomor WhatsApp wajib diisi');
  if (!alamat) errors.push('Alamat wajib diisi');
  if (!warna)  errors.push('Pilih warna terlebih dahulu');
  if (!ukuran) errors.push('Pilih ukuran terlebih dahulu');

  if (errors.length) {
    alert('⚠️ Mohon lengkapi:\n\n' + errors.join('\n'));
    return;
  }

  // Pixel event
  if (typeof fbq !== 'undefined') {
    fbq('track', 'Purchase', {
      value: parseInt(qty) * PRICE / 1000,
      currency: 'IDR',
      content_name: 'LOVEE JENI Heels',
      content_ids: ['JENI-' + warna.replace(' ','-').toUpperCase()],
      content_type: 'product',
    });
  }

  const total = parseInt(qty) * PRICE;
  const totalFmt = 'Rp ' + total.toLocaleString('id-ID');
  const payLabel = payment === 'transfer' ? 'Transfer Bank' : 'QRIS';

  const msg = `Halo LOVEE! Saya ingin memesan:

🛍️ *LOVEE JENI Heels*
🎨 Warna   : ${warna}
📏 Ukuran  : ${ukuran}
📦 Qty     : ${qty} pasang
💰 Total   : ${totalFmt}
🚚 Ekspedisi: ${ekspedisi}
💳 Bayar   : ${payLabel}

📋 *Data Penerima:*
Nama    : ${nama}
WA      : ${wa}
Alamat  : ${alamat}

Mohon info selanjutnya untuk proses pembayaran. Terima kasih! 😊`;

  const waNumber = '628xxxxxxxxxx'; // Ganti dengan nomor WA bisnis
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, '_blank');
}

// ===== COUNTDOWN TIMER =====
function startCountdown() {
  const hoursEl   = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  if (!hoursEl) return;

  let key = 'lovee_countdown_end';
  let end = localStorage.getItem(key);
  if (!end) {
    end = Date.now() + 23 * 3600000 + 59 * 60000 + 47000;
    localStorage.setItem(key, end);
  }

  function tick() {
    const now = Date.now();
    const diff = Math.max(0, end - now);
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    hoursEl.textContent   = String(h).padStart(2, '0');
    minutesEl.textContent = String(m).padStart(2, '0');
    secondsEl.textContent = String(s).padStart(2, '0');
    if (diff === 0) {
      localStorage.removeItem(key);
      end = Date.now() + 23 * 3600000 + 59 * 60000;
      localStorage.setItem(key, end);
    }
  }
  tick();
  setInterval(tick, 1000);
}
startCountdown();

// ===== STOCK COUNTER (cosmetic) =====
function animateStock() {
  const el = document.getElementById('stockCount');
  if (!el) return;
  const start = 12;
  el.textContent = start;
  let count = start;
  setInterval(() => {
    if (Math.random() < 0.03 && count > 3) {
      count--;
      el.textContent = count;
    }
  }, 8000);
}
animateStock();

// ===== FAQ TOGGLE =====
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.feature-card, .occasion-card, .testimonial-card, .faq-item, .section-title, .section-eyebrow, .section-desc');
revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  if (i % 3 === 1) el.classList.add('reveal-delay-1');
  if (i % 3 === 2) el.classList.add('reveal-delay-2');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== Sync warna form → color selector =====
document.getElementById('warna')?.addEventListener('change', function () {
  const map = { 'Light Cream': 'cream', 'Biscuit': 'biscuit', 'Hitam': 'black' };
  const color = map[this.value];
  if (color) {
    const btn = document.querySelector(`.color-btn[data-color="${color}"]`);
    if (btn) selectColor(btn);
  }
});
