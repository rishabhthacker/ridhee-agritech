/* ═══════════════════════════════════════════════════════
   nav.js — Ridhee Agritech Shared Navigation & Logic
   Include this script on every page.
   ═══════════════════════════════════════════════════════ */

// ─── Mobile Menu ───
function toggleMobile() {
  const menu = document.getElementById('mobileMenu');
  const btn = document.querySelector('.hamburger');
  const isOpen = menu.classList.toggle('open');
  if (btn) btn.setAttribute('aria-expanded', String(isOpen));
}

function closeMobile() {
  const menu = document.getElementById('mobileMenu');
  const btn = document.querySelector('.hamburger');
  menu.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

// ─── Highlight current nav link ───
(function() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    if (a.dataset.page === page) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });
})();

// ─── Products Data ───
const PRODUCTS = [
  { name:'Pink Onion', img:'product_images/opt/PINK_ONION_POWDER.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Flakes','Chopped','Powder'], app:'Seasoning, instant food, ready-to-cook mixes, sauces.' },
  { name:'Garlic', img:'product_images/opt/GARLIC_POWDER_A.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Flakes','Granules','Powder'], app:'Spice mixes, seasonings, ready-to-eat products.' },
  { name:'Tomato', img:'product_images/opt/TOMATO_POWDER.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Powder'], app:'Sauces, soups, seasoning blends.' },
  { name:'Carrot', img:'product_images/opt/Carrot_powder.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Flakes','Powder'], app:'Instant soups, baby food, health snacks.' },
  { name:'Beetroot', img:'product_images/opt/beetroot_powder.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Powder'], app:'Nutraceuticals, food colouring, health food.' },
  { name:'Green Chilli', img:'product_images/opt/green_chilli_powder.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Flakes','Powder'], app:'Spice blends, seasoning, snack coatings.' },
  { name:'White Onion', img:'product_images/opt/white_onion_powder.webp', w:480, h:384, cat:'vegetable', catLabel:'Vegetable', forms:['Powder'], app:'Seasoning blends, soups, sauces, ready-to-cook mixes.' },
  { name:'Moringa', img:'product_images/opt/Moringa_powder.webp', w:480, h:640, cat:'herb', catLabel:'Herb', forms:['Powder'], app:'Nutraceuticals, health supplements, ayurvedic products.' },
  { name:'Mango', img:'product_images/opt/MANGO_POWDER.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices','Papad','Powder'], app:'Bakery, beverages, nutraceuticals, confectionery.' },
  { name:'Banana', img:'product_images/opt/GREEN_BANANA_POWDER.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Chips','Powder'], app:'Snacking, health food, baby food, bakery.' },
  { name:'Guava', img:'product_images/opt/guava_powder.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices','Powder'], app:'Health supplements, beverages, functional foods.' },
  { name:'Jamun (Indian Blackberry)', img:'product_images/opt/Jamun_powder.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices','Powder'], app:'Nutraceuticals, Ayurvedic products, hair & skin care.' },
  { name:'Pomegranate', img:'product_images/opt/pomgranate_powder.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Arils','Powder'], app:'Nutraceuticals, juices, cosmetics, Ayurvedic supplements.' },
  { name:'Pineapple', img:'product_images/opt/pineapple_powder.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices','Powder'], app:'Bakery, tropical beverages, health snacks.' },
  { name:'Red Onion', img:'product_images/opt/RED_ONION_POWDER.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Flakes','Chopped','Powder'], app:'Seasoning, instant food, ready-to-cook mixes, sauces.' },
  { name:'Chiku / Sapota', img:'product_images/opt/SAPOTA_POWDER.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices','Powder'], app:'Desserts, health food, regional specialties.' },
  { name:'Turmeric', img:'product_images/opt/Turmeric_powder.webp', w:480, h:640, cat:'herb', catLabel:'Spices', forms:['Slices','Powder'], app:'Spice blends, medicinal use, cosmetics, Ayurvedic formulations.' },
  { name:'Other Regional Fruits, Vegetables, Herbs & Spices', img:'product_images/opt/other_regional.webp', w:480, h:384, cat:'', catLabel:'Other', forms:['Powder'], app:'Seasonal & customised on request.' },
];

// ─── Products Page: Render & Filter ───
function renderProducts(filter) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  const list = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);
  grid.innerHTML = list.map(p => `
    <article class="prod-card">
      <div class="prod-card-header">
        <div class="prod-emoji"><img src="${p.img}" alt="Dehydrated ${p.name} powder and flakes" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"></div>
        <div>
          <div class="cat">${p.catLabel}</div>
          <h2>${p.name}</h2>
        </div>
      </div>
      <div class="prod-card-body">
        <div class="forms-list">
          ${p.forms.map(f => `<span class="form-chip">${f}</span>`).join('')}
        </div>
        <p class="prod-app"><strong>Use:</strong> ${p.app}</p>
      </div>
    </article>
  `).join('');
}

function filterProducts(filter, btn) {
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(filter);
}

// ─── Star Rating ───
let selectedRating = 0;
function setRating(val) {
  selectedRating = val;
  window._selectedRating = val + ' / 5 stars';
  document.querySelectorAll('.star-btn').forEach((btn, i) => {
    btn.classList.toggle('lit', i < val);
  });
}

// ─── Contact & Feedback forms are handled inline in their respective HTML files ───

// ─── Auto-init Products Grid ───
if (document.getElementById('productsGrid')) renderProducts('all');

// ─── GA4 Event Helpers (safe if gtag is blocked) ───
document.addEventListener('click', (e) => {
  if (typeof gtag !== 'function') return;
  const link = e.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  if (href.startsWith('tel:')) {
    gtag('event', 'contact_click', { method: 'phone', link_url: href });
  } else if (href.startsWith('mailto:')) {
    gtag('event', 'contact_click', { method: 'email', link_url: href });
  } else if (href.includes('instagram.com') || href.includes('linkedin.com')) {
    gtag('event', 'social_click', {
      network: href.includes('instagram.com') ? 'instagram' : 'linkedin',
      link_url: href
    });
  }
});
