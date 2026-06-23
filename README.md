# LOVEE JENI Heels – Landing Page

Landing page produk untuk **LOVEE JENI Heels** — kitten heels 5cm wanita.  
Dibuat untuk digunakan bersama **Meta Ads** sebagai conversion page.

---

## 📁 Struktur File

```
lovee-landing/
├── index.html          ← Halaman utama
├── css/
│   └── style.css       ← Stylesheet
├── js/
│   └── main.js         ← JavaScript (interaktif, countdown, WA order)
├── assets/
│   ├── hero-lifestyle.png
│   ├── heel-detail.png
│   ├── product-cream.png
│   ├── product-biscuit.png
│   └── product-black.png
└── README.md
```

---

## 🚀 Cara Upload ke GitHub Pages (Step by Step)

### Langkah 1 – Buat Akun & Repository GitHub
1. Buka [github.com](https://github.com) → daftar/login
2. Klik tombol **"New"** (+ di kanan atas)
3. Isi:
   - **Repository name:** `lovee-jeni-heels` (atau nama lain)
   - Pilih **Public**
   - Centang **"Add a README file"**
4. Klik **"Create repository"**

### Langkah 2 – Upload File
1. Di halaman repository, klik **"Add file" → "Upload files"**
2. Drag & drop seluruh folder `lovee-landing/` atau upload satu per satu:
   - `index.html`
   - Folder `css/` → `css/style.css`
   - Folder `js/` → `js/main.js`
   - Folder `assets/` → semua gambar
3. Isi commit message: `"Add LOVEE landing page"`
4. Klik **"Commit changes"**

> **Penting:** Pastikan struktur folder di GitHub sama persis dengan di atas.

### Langkah 3 – Aktifkan GitHub Pages
1. Di repository, klik tab **"Settings"**
2. Scroll ke bawah → klik **"Pages"** di sidebar kiri
3. Di bagian **"Branch"**, pilih:
   - Branch: **`main`**
   - Folder: **`/ (root)`**
4. Klik **"Save"**
5. Tunggu 2–5 menit

### Langkah 4 – Akses Landing Page
URL landing page akan menjadi:
```
https://[username-github].github.io/lovee-jeni-heels/
```

Contoh: `https://wawa.github.io/lovee-jeni-heels/`

---

## ⚙️ Konfigurasi Wajib Sebelum Live

### 1. Meta Pixel
Buka `index.html`, cari baris:
```javascript
fbq('init', 'YOUR_PIXEL_ID');
```
Ganti `YOUR_PIXEL_ID` dengan Pixel ID dari Meta Business Manager.

### 2. Nomor WhatsApp
Buka `js/main.js`, cari:
```javascript
const waNumber = '628xxxxxxxxxx';
```
Ganti dengan nomor WhatsApp bisnis LOVEE (format: `628xxxx...` tanpa `+` atau spasi).

### 3. Rekening Bank
Buka `index.html`, cari bagian `<div class="bank-list">` dan update:
- Nomor rekening BCA, Mandiri, BRI yang valid
- Nama pemilik rekening (`a.n.`)

### 4. Link Shopee & Instagram
Cari dan ganti placeholder di footer:
```html
href="https://shopee.co.id/vee_ofc"
href="https://instagram.com/lovee.id"
href="https://wa.me/628xxxxxxxxxx"
```

---

## 📣 Integrasi dengan Meta Ads

### Setup Pixel Events yang Sudah Terpasang:
| Event | Trigger |
|-------|---------|
| `PageView` | Saat halaman dibuka |
| `Lead` | Klik tombol "Pesan Sekarang" di navbar |
| `InitiateCheckout` | Klik CTA hero section |
| `Purchase` | Klik "Pesan via WhatsApp" (form lengkap) |

### Cara Buat Iklan Meta Ads ke Landing Page:
1. Buka **Meta Ads Manager**
2. Buat Campaign → Objective: **Conversions** atau **Traffic**
3. Di Ad Set → Pixel: pilih pixel LOVEE → Event: `Purchase`
4. Di Ad → Website URL: masukkan URL GitHub Pages
5. Audience target yang disarankan:
   - Wanita, 20–38 tahun
   - Minat: Fashion, Heels, Women Shoes, Online Shopping
   - Lokasi: Indonesia (Jabodetabek, Surabaya, Bandung prioritas)

---

## 🛠️ Custom Domain (Opsional)

Untuk URL lebih profesional (misal: `lovee.id/jeni`):
1. Beli domain di Niagahoster/IDwebhost
2. Di GitHub Pages Settings → "Custom domain" → isi domain
3. Di DNS provider → tambahkan CNAME: `[username].github.io`

---

## 📦 Ekspedisi yang Terintegrasi

Landing page menampilkan pilihan ekspedisi:
- **JNE REG** – 2–3 hari kerja
- **JNE YES** – 1 hari (Same Day/Next Day)
- **J&T Express** – 2–3 hari kerja
- **SiCepat REG** – 2–3 hari kerja
- **AnterAja** – 2–3 hari kerja

> Ongkos kirim ditampilkan sebagai **GRATIS** (sudah termasuk harga produk). Sesuaikan jika perlu.

---

## 💳 Metode Pembayaran

| Metode | Keterangan |
|--------|-----------|
| Transfer Bank | BCA, Mandiri, BRI – konfirmasi via WA |
| QRIS | Semua e-wallet & m-banking – QR dikirim via WA |

---

## 📱 Fitur Landing Page

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Color switcher produk (Cream, Biscuit, Hitam)
- ✅ Countdown timer (urgensi)
- ✅ Stock counter
- ✅ Scroll reveal animation
- ✅ WhatsApp floating button
- ✅ Copy nomor rekening
- ✅ FAQ accordion
- ✅ Size guide table
- ✅ Meta Pixel terintegrasi
- ✅ Auto-format pesan WhatsApp dengan detail order

---

© 2025 LOVEE Official Store
