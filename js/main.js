/* =====================================================
   MAIN.JS - Anggrek Bondowoso
   Urutan: (1) Navbar & Footer, (2) Data produk,
   (3) Katalog, (4) Carousel, (5) Detail, (6) FAQ, (7) Slider
   ===================================================== */

/* ========== 1. NAVBAR & FOOTER ========== */
const pages = [
  { file: 'beranda.html', label: 'Beranda', key: 'beranda' },
  { file: 'katalog.html', label: 'Katalog', key: 'katalog' },
  { file: 'perawatan.html', label: 'Perawatan', key: 'perawatan' },
  { file: 'tentang.html', label: 'Tentang', key: 'tentang' },
];
const activePage = document.body.dataset.page;

const navHTML = `
<nav class="navbar">
  <div class="container">
    <a class="logo" href="index.html"><img src="assets/images/logo-ungu.png" alt="Anggrek Bondowoso"></a>
    <button class="burger" aria-label="Menu" id="burger">☰</button>
    <ul class="nav-links" id="navLinks">
      ${pages.map(p => `<li><a href="${p.file}" class="${activePage === p.key ? 'active' : ''}">${p.label}</a></li>`).join('')}
      <li><a href="hubungi-kami.html" class="cta ${activePage === 'kontak' ? 'active' : ''}">Hubungi Kami</a></li>
    </ul>
  </div>
</nav>`;

const footerHTML = `
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <img src="assets/images/logo-putih.png" alt="Anggrek Bondowoso">
        <p>Indahnya Anggrek, Tumbuh Dari Perhatian</p><br>
        <p>Menyediakan tanaman anggrek pilihan untuk mempercantik rumah dan lingkungan Anda.</p>
      </div>
      <div>
        <h4>HALAMAN LAIN</h4>
        <ul>
          <li><a href="index.html">Beranda</a></li>
          <li><a href="katalog.html">Katalog</a></li>
          <li><a href="perawatan.html">Perawatan</a></li>
          <li><a href="tentang.html">Tentang</a></li>
          <li><a href="hubungi-kami.html">Kontak Kami</a></li>
        </ul>
      </div>
      <div>
        <h4>KONTAK</h4>
        <ul>
          <li>📞 085233766957</li>
          <li>✉️ anggrekbondowoso@gmail.com</li>
        </ul>
      </div>
      <div>
        <h4>SOSIAL MEDIA</h4>
        <ul>
          <li>📷 @anggrekbondowoso</li>
          <li>🎵 @anggrek_bondowoso</li>
        </ul>
      </div>
    </div>
    <p class="copy">Copyrigt 2026 Anggrek Bondowoso. All Rights Reserved.</p>
  </div>
</footer>
<a class="wa" href="https://wa.me/6285233766957" target="_blank" rel="noopener" aria-label="WhatsApp">
  <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>
</a>`;

const headerEl = document.getElementById('header');
const footerEl = document.getElementById('footer');
if (headerEl) headerEl.innerHTML = navHTML;
if (footerEl) footerEl.innerHTML = footerHTML;

const burger = document.getElementById('burger');
if (burger) {
  burger.addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });
}

/* ========== 2. DATA PRODUK ========== */
/* Ubah di sini, semua halaman ikut berubah */
const products = [
  ...Array.from({ length: 9 }, (_, i) => ({ id: i + 1, nama: 'Airy Peach', harga: 'Rp. 10.000.000', tersedia: true })),
  ...Array.from({ length: 3 }, (_, i) => ({ id: i + 10, nama: 'Airy Peach', harga: 'Rp. 10.000.000', tersedia: false })),
].map(p => ({ ...p, img: `assets/images/produk-${p.id}.png` }));

const cardHTML = p => `
  <a class="card ${p.tersedia ? '' : 'habis'}" href="detail-produk.html?id=${p.id}">
    <div class="img"><img src="${p.img}" alt="${p.nama}"><em>Lihat detail &rsaquo;</em></div>
    <div class="meta">
      <span>${p.nama}</span>
      <span class="${p.tersedia ? 'ok' : 'no'}">${p.tersedia ? 'Tersedia' : 'Tidak Tersedia'}</span>
    </div>
    <div class="price">${p.harga}</div>
  </a>`;

const slideHTML = p => `
  <a class="p-card" href="detail-produk.html?id=${p.id}">
    <div class="img"><img src="${p.img}" alt="${p.nama}"></div>${p.nama}
  </a>`;

/* ========== 3. KATALOG ========== */
const gridOk = document.getElementById('gridTersedia');
if (gridOk) {
  gridOk.innerHTML = products.filter(p => p.tersedia).map(cardHTML).join('');
  document.getElementById('gridHabis').innerHTML = products.filter(p => !p.tersedia).map(cardHTML).join('');
}

/* ========== 4. CAROUSEL (beranda & rekomendasi) ========== */
document.querySelectorAll('[data-carousel]').forEach(box => {
  const track = box.querySelector('.track');
  const list = products.filter(p => p.tersedia);
  track.innerHTML = list.map(slideHTML).join('');
  box.querySelector('.prev').onclick = () => track.scrollBy({ left: -220, behavior: 'smooth' });
  box.querySelector('.next').onclick = () => track.scrollBy({ left: 220, behavior: 'smooth' });
});

/* ========== 5. DETAIL PRODUK ========== */
const detail = document.getElementById('detail');
if (detail) {
  const id = Number(new URLSearchParams(location.search).get('id')) || 1;
  const p = products.find(x => x.id === id) || products[0];
  detail.querySelector('img').src = p.img;
  detail.querySelector('h2').textContent = p.nama.toUpperCase();
}

/* ========== 6. FAQ SEARCH ========== */
const faqSearch = document.getElementById('faqSearch');
if (faqSearch) {
  faqSearch.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll('.faq details').forEach(d => {
      d.style.display = d.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });
}

/* ========== 7. SLIDER PANDUAN PERAWATAN ========== */
const slider = document.getElementById('slider');
if (slider) {
  const steps = [
    'Keluarkan Bunga dari Kardus paket dengan hati hati',
    'Langkah 2 (isi sesuai panduan)',
    'Langkah 3 (isi sesuai panduan)',
    'Langkah 4 (isi sesuai panduan)',
  ];
  let i = 0;
  const text = slider.querySelector('.slider-text');
  const dots = slider.querySelector('.dots');

  const render = () => {
    text.textContent = steps[i];
    dots.innerHTML = steps.map((_, n) => `<i class="${n === i ? 'on' : ''}"></i>`).join('');
  };

  slider.querySelector('.prev').onclick = () => { i = (i - 1 + steps.length) % steps.length; render(); };
  slider.querySelector('.next').onclick = () => { i = (i + 1) % steps.length; render(); };
  render();
}