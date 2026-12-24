/* ═══════════════════════════════════════════════════════
   nav.js — Ridhee Agritech Shared Navigation & Logic
   Include this script on every page.
   ═══════════════════════════════════════════════════════ */

// ─── Mobile Menu ───
function toggleMobile() {
  const menu = document.getElementById('mobileMenu');
  const btn = document.querySelector('.hamburger');
  if (!menu) return;
  const isOpen = menu.classList.toggle('open');
  if (btn) btn.setAttribute('aria-expanded', String(isOpen));
}

function closeMobile() {
  const menu = document.getElementById('mobileMenu');
  const btn = document.querySelector('.hamburger');
  if (!menu) return;
  menu.classList.remove('open');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

// ─── Highlight current nav link (also handled synchronously by header.js) ───
function highlightActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    const isActive = a.dataset.page === page;
    a.classList.toggle('active', isActive);
    if (isActive) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}
highlightActiveNav();

// ─── Products Data ───
// `formImages` maps ONLY existing branded packaging photos for each specific form.
// Clicking a form chip switches the image if and only if an entry exists here.
const PRODUCTS = [
  { name:'Pink Onion', img:'product_images/opt/PINK_ONION_POWDER.webp', defaultForm:'Powder', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Flakes','Chopped','Powder','Fried Powder (Coated)'], formImages:{ 'Slices':'product_images/opt/pink_onion_slices.webp', 'Flakes':'product_images/opt/pink_onion_flakes.webp', 'Chopped':'product_images/opt/pink_onion_chopped.webp', 'Powder':'product_images/opt/PINK_ONION_POWDER.webp', 'Fried Powder (Coated)':'product_images/opt/pink_onion_fried_powder.webp' }, app:'Seasoning, instant food, ready-to-cook mixes, sauces.' },
  { name:'White Onion', img:'product_images/opt/white_onion_powder.webp', defaultForm:'Powder', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Chopped','Chopped (3–5mm)','Granules (0.5–1mm)','Toasted','Powder'], formImages:{ 'Chopped':'product_images/opt/white_onion_chopped.webp', 'Chopped (3–5mm)':'product_images/opt/white_onion_chopped_3_5mm.webp', 'Granules (0.5–1mm)':'product_images/opt/white_onion_granules.webp', 'Toasted':'product_images/opt/white_onion_toasted.webp', 'Powder':'product_images/opt/white_onion_powder.webp' }, app:'Seasoning blends, soups, sauces, ready-to-cook mixes.' },
  { name:'Red Onion', img:'product_images/opt/RED_ONION_POWDER.webp', defaultForm:'Powder', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Flakes','Granules (Chopped)','Powder'], formImages:{ 'Slices':'product_images/opt/red_onion_slices.webp', 'Flakes':'product_images/opt/red_onion_flakes.webp', 'Granules (Chopped)':'product_images/opt/red_onion_granules.webp', 'Powder':'product_images/opt/RED_ONION_POWDER.webp' }, app:'Seasoning, instant food, ready-to-cook mixes, sauces.' },
  { name:'Garlic', img:'product_images/opt/GARLIC_POWDER_A.webp', defaultForm:'Powder', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Flakes','Granules','Powder','40/60 Mesh'], formImages:{ 'Flakes':'product_images/opt/garlic_flakes.webp', 'Granules':'product_images/opt/garlic_granules.webp', 'Powder':'product_images/opt/GARLIC_POWDER_A.webp', '40/60 Mesh':'product_images/opt/garlic_40_60_mesh_pouch.webp' }, app:'Spice mixes, seasonings, ready-to-eat products.' },
  { name:'Tomato', img:'product_images/opt/TOMATO_POWDER.webp', defaultForm:'Powder', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Powder'], formImages:{ 'Powder':'product_images/opt/TOMATO_POWDER.webp', 'Slices':'product_images/opt/tomato_slices.webp' }, app:'Sauces, soups, seasoning blends.' },
  { name:'Carrot', img:'product_images/opt/Carrot_powder.webp', defaultForm:'Powder', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Flakes','Powder'], formImages:{ 'Flakes':'product_images/opt/carrot_flakes.webp', 'Powder':'product_images/opt/Carrot_powder.webp' }, app:'Instant soups, baby food, health snacks.' },
  { name:'Beetroot', img:'product_images/opt/beetroot_powder.webp', defaultForm:'Powder', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Powder'], formImages:{ 'Slices':'product_images/opt/beetroot_slices.webp', 'Powder':'product_images/opt/beetroot_powder.webp' }, app:'Nutraceuticals, food colouring, health food.' },
  { name:'Green Chilli', img:'product_images/opt/green_chilli_powder.webp', defaultForm:'Powder', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Flakes','Powder'], formImages:{ 'Flakes':'product_images/opt/green_chilli_flakes.webp', 'Powder':'product_images/opt/green_chilli_powder.webp' }, app:'Spice blends, seasoning, snack coatings.' },
  { name:'Capsicum', img:'product_images/opt/capsicum.webp', defaultForm:'Powder', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Flakes','Granules','Powder'], formImages:{ 'Flakes':'product_images/opt/capsicum_flakes.webp', 'Granules':'product_images/opt/capsicum_granules.webp', 'Powder':'product_images/opt/capsicum.webp' }, app:'Pizza & pasta seasonings, instant noodles, snack coatings, sauces.' },
  { name:'Cabbage', img:'product_images/opt/cabbage_flakes.webp', defaultForm:'Flakes', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Flakes'], formImages:{ 'Flakes':'product_images/opt/cabbage_flakes.webp' }, app:'Instant noodles, soup mixes, dehydrated meal kits, savoury fillings.' },
  { name:'Spinach', img:'product_images/opt/spinach_powder.webp', defaultForm:'Powder', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Powder'], formImages:{ 'Powder':'product_images/opt/spinach_powder.webp' }, app:'Natural green colouring, pasta, soups, nutraceuticals, health mixes.' },
  { name:'Bottle Gourd', img:'product_images/opt/bottle_gourd.webp', defaultForm:'Powder', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Flakes','Powder'], formImages:{ 'Slices':'product_images/opt/bottle_gourd_slices.webp', 'Flakes':'product_images/opt/bottle_gourd_flakes.webp', 'Powder':'product_images/opt/bottle_gourd.webp' }, app:'Ayurvedic formulations, health juices, instant soups, vegetable mixes.' },
  { name:'Bitter Gourd', img:'product_images/opt/bitter_gourd.webp', defaultForm:'Powder', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Flakes','Powder'], formImages:{ 'Slices':'product_images/opt/bitter_gourd_slices.webp', 'Flakes':'product_images/opt/bitter_gourd_flakes.webp', 'Powder':'product_images/opt/bitter_gourd.webp' }, app:'Wellness supplements, herbal blends, Ayurvedic powders & teas.' },
  { name:'Cucumber', img:'product_images/opt/cucumber.webp', defaultForm:'Powder', w:600, h:800, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Powder'], formImages:{ 'Slices':'product_images/opt/cucumber_slices.webp', 'Powder':'product_images/opt/cucumber.webp' }, app:'Detox beverages, cooling drinks, skincare & nutraceutical blends.' },
  { name:'Moringa Leaves', img:'product_images/opt/Moringa_powder.webp', defaultForm:'Powder', w:480, h:640, cat:'herb', catLabel:'Herb', forms:['Powder'], formImages:{ 'Powder':'product_images/opt/Moringa_powder.webp' }, app:'Nutraceuticals, health supplements, ayurvedic products.' },
  { name:'Mint Leaves', img:'product_images/opt/mint_leaves.webp', defaultForm:'Leaves', w:600, h:800, cat:'herb', catLabel:'Herb', forms:['Leaves'], formImages:{ 'Leaves':'product_images/opt/mint_leaves.webp' }, app:'Herbal teas, chutneys, spice blends, refreshing beverages, seasonings.' },
  { name:'Sweet Curry Leaves', img:'product_images/opt/sweet_curry_leaves.webp', defaultForm:'Leaves', w:600, h:800, cat:'herb', catLabel:'Herb', forms:['Leaves'], formImages:{ 'Leaves':'product_images/opt/sweet_curry_leaves.webp' }, app:'Seasonings, tadka mixes, spice blends, hair & Ayurvedic care.' },
  { name:'Turmeric', img:'product_images/opt/Turmeric_powder.webp', defaultForm:'Powder', w:600, h:800, cat:'herb', catLabel:'Spices', forms:['Slices','Powder'], formImages:{ 'Slices':'product_images/opt/turmeric_slices.webp', 'Powder':'product_images/opt/Turmeric_powder.webp' }, app:'Spice blends, medicinal use, cosmetics, Ayurvedic formulations.' },
  { name:'Raw Banana', img:'product_images/opt/GREEN_BANANA_POWDER.webp', defaultForm:'Powder', w:600, h:800, cat:'fruit', catLabel:'Fruit', forms:['Slices','Powder'], formImages:{ 'Slices':'product_images/opt/raw_banana_slices.webp', 'Powder':'product_images/opt/GREEN_BANANA_POWDER.webp' }, app:'Snacking, health food, baby food, gluten-free bakery.' },
  { name:'Mango', img:'product_images/opt/MANGO_POWDER.webp', defaultForm:'Powder', w:600, h:800, cat:'fruit', catLabel:'Fruit', forms:['Slices','Papad','Powder'], formImages:{ 'Slices':'product_images/opt/mango_slices.webp', 'Papad':'product_images/opt/mango_papad.webp', 'Powder':'product_images/opt/MANGO_POWDER.webp' }, app:'Bakery, beverages, nutraceuticals, confectionery.' },
  { name:'Guava', img:'product_images/opt/guava_powder.webp', defaultForm:'Powder', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices','Powder'], formImages:{ 'Slices':'product_images/opt/guava_slices.webp', 'Powder':'product_images/opt/guava_powder.webp' }, app:'Health supplements, beverages, functional foods.' },
  { name:'Jamun (Indian Blackberry)', img:'product_images/opt/Jamun_powder.webp', defaultForm:'Powder', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Flakes','Powder'], formImages:{ 'Flakes':'product_images/opt/jamun_flakes.webp', 'Powder':'product_images/opt/Jamun_powder.webp' }, app:'Nutraceuticals, Ayurvedic products, hair & skin care.' },
  { name:'Dragon Fruit', img:'product_images/opt/dragon_fruit_slices.webp', defaultForm:'Slices', w:600, h:800, cat:'fruit', catLabel:'Fruit', forms:['Slices'], formImages:{ 'Slices':'product_images/opt/dragon_fruit_slices.webp' }, app:'Smoothie bowls, healthy snacks, bakery, beverages, confectionery.' },
  { name:'Pomegranate', img:'product_images/opt/pomgranate_powder.webp', defaultForm:'Powder', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Arils','Powder'], formImages:{ 'Arils':'product_images/opt/pomegranate_arils.webp', 'Powder':'product_images/opt/pomgranate_powder.webp' }, app:'Nutraceuticals, juices, cosmetics, Ayurvedic supplements.' },
  { name:'Pineapple', img:'product_images/opt/pineapple_powder.webp', defaultForm:'Powder', w:600, h:800, cat:'fruit', catLabel:'Fruit', forms:['Slices','Powder'], formImages:{ 'Slices':'product_images/opt/pineapple_slices.webp', 'Powder':'product_images/opt/pineapple_powder.webp' }, app:'Bakery, tropical beverages, health snacks.' },
  { name:'Chiku / Sapota', img:'product_images/opt/SAPOTA_POWDER.webp', defaultForm:'Powder', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices','Powder'], formImages:{ 'Slices':'product_images/opt/sapota_slices.webp', 'Powder':'product_images/opt/SAPOTA_POWDER.webp' }, app:'Desserts, health food, regional specialties.' },
  { name:'Other Regional Fruits, Vegetables, Herbs & Spices', img:'product_images/opt/other_regional.webp', defaultForm:'Powder', w:480, h:384, cat:'', catLabel:'Other', forms:['Powder'], formImages:{ 'Powder':'product_images/opt/other_regional.webp' }, app:'Seasonal & customised on request.' },
];

// ─── Products Page State & Helpers ───
let currentProductFilter = 'all';
let currentProductQuery = '';
const activeProductForms = new Map();
let modalProductIndex = -1;

function escapeAttr(str) {
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function getActiveFormForProduct(p) {
  if (activeProductForms.has(p.name)) return activeProductForms.get(p.name);
  if (p.defaultForm && p.formImages && p.formImages[p.defaultForm]) return p.defaultForm;
  const firstWithImg = p.forms.find(f => p.formImages && p.formImages[f]);
  return firstWithImg || p.forms[0] || '';
}

function getImageForProductForm(p, form) {
  if (p.formImages && p.formImages[form]) return p.formImages[form];
  return p.img;
}

function buildQuoteUrl(productName, form) {
  const params = new URLSearchParams({ product: productName });
  if (form) params.set('form', form);
  return `contact.html?${params.toString()}`;
}

function updateCategoryCounts() {
  const all = document.getElementById('countAll');
  const veg = document.getElementById('countVeg');
  const fruit = document.getElementById('countFruit');
  const herb = document.getElementById('countHerb');
  if (all) all.textContent = PRODUCTS.length;
  if (veg) veg.textContent = PRODUCTS.filter(p => p.cat === 'vegetable').length;
  if (fruit) fruit.textContent = PRODUCTS.filter(p => p.cat === 'fruit').length;
  if (herb) herb.textContent = PRODUCTS.filter(p => p.cat === 'herb').length;
}

function renderFormChipsHtml(p, idx, activeForm, context) {
  // Show ALL available forms on every product.
  // Only forms with a dedicated branded packaging image are clickable and show the active indicator.
  return p.forms.map(f => {
    const hasImg = Boolean(p.formImages && p.formImages[f]);
    const isActive = f === activeForm && hasImg;
    if (hasImg) {
      const handler = context === 'modal'
        ? `selectModalForm(${idx}, '${escapeAttr(f).replace(/'/g, "\\'")}')`
        : `selectCardForm(${idx}, '${escapeAttr(f).replace(/'/g, "\\'")}', this)`;
      return `<button type="button" class="form-chip form-chip--interactive${isActive ? ' is-active' : ''}" data-form="${escapeAttr(f)}" aria-pressed="${isActive}" title="Show ${escapeAttr(p.name)} ${escapeAttr(f)} packaging" onclick="${handler}">${f}</button>`;
    }
    return `<span class="form-chip form-chip--static" title="Available on request">${f}</span>`;
  }).join('');
}

function renderProducts(filter) {
  if (typeof filter === 'string') currentProductFilter = filter;
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  updateCategoryCounts();
  const q = currentProductQuery.trim().toLowerCase();
  const list = PRODUCTS
    .map((p, idx) => ({ p, idx }))
    .filter(({ p }) => {
      const catOk = currentProductFilter === 'all' || p.cat === currentProductFilter;
      if (!catOk) return false;
      if (!q) return true;
      const haystack = `${p.name} ${p.catLabel} ${p.forms.join(' ')} ${p.app}`.toLowerCase();
      return haystack.includes(q);
    });

  const countEl = document.getElementById('productsResultCount');
  const emptyEl = document.getElementById('productsEmpty');
  if (countEl) {
    countEl.textContent = list.length === PRODUCTS.length
      ? `Showing all ${list.length} products`
      : `Showing ${list.length} of ${PRODUCTS.length} products`;
  }
  if (emptyEl) emptyEl.hidden = list.length > 0;

  grid.innerHTML = list.map(({ p, idx }) => {
    const activeForm = getActiveFormForProduct(p);
    const activeImg = getImageForProductForm(p, activeForm);
    const hasMultipleImgs = p.formImages && Object.keys(p.formImages).length > 1;
    const altText = `Ridhee Agritech ${p.name} ${activeForm} packaging`;
    return `
      <article class="prod-card" data-product-idx="${idx}">
        <div class="prod-card-media" onclick="openProductModal(${idx})">
          <img src="${activeImg}" alt="${escapeAttr(altText)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async">
          <button type="button" class="prod-zoom-btn" aria-label="View ${escapeAttr(p.name)} packaging larger" onclick="event.stopPropagation(); openProductModal(${idx})">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
          </button>
        </div>
        <div class="prod-card-body">
          <h2 class="prod-card-title">${p.name}</h2>
          <span class="prod-card-label">Available Forms</span>
          <div class="forms-list" role="group" aria-label="${escapeAttr(p.name)} available forms">
            ${renderFormChipsHtml(p, idx, activeForm, 'card')}
          </div>
          <p class="prod-app"><strong>Use:</strong> ${p.app}</p>
          <div class="prod-card-footer">
            <button type="button" class="prod-preview-link" onclick="openProductModal(${idx})">Preview Pack</button>
            <a class="prod-quote-link" data-role="quote-link" href="${buildQuoteUrl(p.name, activeForm)}">Get Quote →</a>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function swapImageWithFade(imgEl, newSrc, newAlt) {
  if (!imgEl || !newSrc) return;
  if (imgEl.getAttribute('src') === newSrc) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    imgEl.src = newSrc;
    imgEl.alt = newAlt;
    return;
  }
  imgEl.classList.add('is-switching');
  setTimeout(() => {
    imgEl.onload = () => imgEl.classList.remove('is-switching');
    imgEl.onerror = () => imgEl.classList.remove('is-switching');
    imgEl.src = newSrc;
    imgEl.alt = newAlt;
    if (imgEl.complete) imgEl.classList.remove('is-switching');
  }, 110);
}

function selectCardForm(idx, form, btn) {
  const p = PRODUCTS[idx];
  if (!p || !p.formImages || !p.formImages[form]) return;
  activeProductForms.set(p.name, form);

  const card = btn.closest('.prod-card');
  if (!card) return;
  const imgEl = card.querySelector('.prod-card-media img');
  const badge = card.querySelector('[data-role="form-badge"]');
  const quoteLink = card.querySelector('[data-role="quote-link"]');

  swapImageWithFade(imgEl, p.formImages[form], `Ridhee Agritech ${p.name} ${form} packaging`);
  if (badge) badge.textContent = form;
  if (quoteLink) quoteLink.href = buildQuoteUrl(p.name, form);

  card.querySelectorAll('.form-chip--interactive').forEach(chip => {
    const active = chip.dataset.form === form;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-pressed', String(active));
  });
}

function openProductModal(idx) {
  const p = PRODUCTS[idx];
  const modal = document.getElementById('productModal');
  if (!p || !modal) return;
  modalProductIndex = idx;

  const activeForm = getActiveFormForProduct(p);
  const imgEl = document.getElementById('modalProductImg');
  const badge = document.getElementById('modalActiveFormBadge');
  const cat = document.getElementById('modalProductCat');
  const title = document.getElementById('modalProductTitle');
  const app = document.getElementById('modalProductApp');
  const formsWrap = document.getElementById('modalProductForms');
  const quoteBtn = document.getElementById('modalQuoteBtn');

  if (imgEl) {
    imgEl.src = getImageForProductForm(p, activeForm);
    imgEl.alt = `Ridhee Agritech ${p.name} ${activeForm} packaging`;
  }
  if (badge) badge.textContent = activeForm;
  if (cat) cat.textContent = p.catLabel;
  if (title) title.textContent = p.name;
  if (app) app.innerHTML = `<strong>Applications:</strong> ${p.app}`;
  if (formsWrap) formsWrap.innerHTML = renderFormChipsHtml(p, idx, activeForm, 'modal');
  if (quoteBtn) quoteBtn.href = buildQuoteUrl(p.name, activeForm);

  modal.hidden = false;
  modal.scrollTop = 0;
  const dialog = modal.querySelector('.prod-modal-dialog');
  if (dialog) dialog.scrollTop = 0;
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
}

function selectModalForm(idx, form) {
  const p = PRODUCTS[idx];
  if (!p || !p.formImages || !p.formImages[form]) return;
  activeProductForms.set(p.name, form);

  const imgEl = document.getElementById('modalProductImg');
  const badge = document.getElementById('modalActiveFormBadge');
  const quoteBtn = document.getElementById('modalQuoteBtn');
  swapImageWithFade(imgEl, p.formImages[form], `Ridhee Agritech ${p.name} ${form} packaging`);
  if (badge) badge.textContent = form;
  if (quoteBtn) quoteBtn.href = buildQuoteUrl(p.name, form);

  document.querySelectorAll('#modalProductForms .form-chip--interactive').forEach(chip => {
    const active = chip.dataset.form === form;
    chip.classList.toggle('is-active', active);
    chip.setAttribute('aria-pressed', String(active));
  });

  // Sync the underlying card on the page as well
  const card = document.querySelector(`.prod-card[data-product-idx="${idx}"]`);
  if (card) {
    const cardImg = card.querySelector('.prod-card-media img');
    const cardBadge = card.querySelector('[data-role="form-badge"]');
    const cardQuote = card.querySelector('[data-role="quote-link"]');
    swapImageWithFade(cardImg, p.formImages[form], `Ridhee Agritech ${p.name} ${form} packaging`);
    if (cardBadge) cardBadge.textContent = form;
    if (cardQuote) cardQuote.href = buildQuoteUrl(p.name, form);
    card.querySelectorAll('.form-chip--interactive').forEach(chip => {
      const active = chip.dataset.form === form;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
  }
}

function closeProductModal() {
  const modal = document.getElementById('productModal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
  modalProductIndex = -1;
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeProductModal();
});

function filterProducts(filter, btn) {
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderProducts(filter);
}

function searchProducts(value) {
  currentProductQuery = value || '';
  renderProducts(currentProductFilter);
}

function resetProductFilters() {
  currentProductQuery = '';
  currentProductFilter = 'all';
  const input = document.getElementById('productSearchInput');
  if (input) input.value = '';
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.toggle('active', t.dataset.filter === 'all'));
  renderProducts('all');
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

// ─── Auto-init Products Grid (supports ?cat=vegetable|fruit|herb) ───
if (document.getElementById('productsGrid')) {
  const catParam = new URLSearchParams(location.search).get('cat');
  const validCats = ['all', 'vegetable', 'fruit', 'herb'];
  const initialCat = validCats.includes(catParam) ? catParam : 'all';
  if (initialCat !== 'all') {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.toggle('active', t.dataset.filter === initialCat));
  }
  renderProducts(initialCat);
}

// ─── Home Hero Stage Spotlight ───
(function initHeroStage() {
  const stage = document.getElementById('heroStage');
  if (!stage) return;

  const img = document.getElementById('heroStageImg');
  const tag = document.getElementById('heroStageTag');
  const title = document.getElementById('heroStageTitle');
  const desc = document.getElementById('heroStageDesc');
  const tabs = Array.from(stage.querySelectorAll('.hero-stage-tab'));
  if (!img || !tabs.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIndex = 0;
  let switchTimer = null;
  let autoTimer = null;

  function selectSlide(idx) {
    const nextIndex = (idx + tabs.length) % tabs.length;
    if (nextIndex === activeIndex && tabs[nextIndex].classList.contains('active')) return;
    activeIndex = nextIndex;
    const tab = tabs[activeIndex];

    tabs.forEach((btn, i) => {
      const isCurrent = i === activeIndex;
      btn.classList.toggle('active', isCurrent);
      btn.setAttribute('aria-selected', String(isCurrent));
    });

    if (tag) tag.textContent = tab.dataset.tag || '';
    if (title) title.textContent = tab.dataset.title || '';
    if (desc) desc.textContent = tab.dataset.desc || '';

    clearTimeout(switchTimer);
    img.src = tab.dataset.img;
    img.alt = tab.dataset.alt || '';
    if (reducedMotion) return;

    img.classList.add('is-switching');
    requestAnimationFrame(() => {
      switchTimer = setTimeout(() => {
        img.classList.remove('is-switching');
      }, 90);
    });
  }

  function startAuto() {
    if (reducedMotion) return;
    stopAuto();
    autoTimer = setInterval(() => selectSlide(activeIndex + 1), 5000);
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      selectSlide(i);
      startAuto();
    });
  });

  stage.addEventListener('mouseenter', stopAuto);
  stage.addEventListener('mouseleave', startAuto);
  stage.addEventListener('focusin', stopAuto);
  stage.addEventListener('focusout', startAuto);

  startAuto();
})();

// ─── Home Product Carousel ───
(function initHomeCarousel() {
  const carousel = document.getElementById('productCarousel');
  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsWrap = document.getElementById('carouselDots');
  const counter = document.getElementById('carouselCounter');
  if (!carousel || !track) return;

  const slides = Array.from(track.querySelectorAll('.carousel-slide'));
  if (!slides.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentIndex = 0;
  let autoTimer = null;
  let resizeTimer = null;
  let touchStartX = 0;
  let touchStartY = 0;

  function getVisibleCount() {
    const w = window.innerWidth;
    if (w <= 640) return 1;
    if (w <= 1024) return 2;
    return 3;
  }

  function getMaxIndex() {
    return Math.max(0, slides.length - getVisibleCount());
  }

  function renderDots(maxIndex) {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    for (let i = 0; i <= maxIndex; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot' + (i === currentIndex ? ' active' : '');
      dot.setAttribute('aria-label', `Show product slide ${i + 1}`);
      dot.setAttribute('aria-pressed', String(i === currentIndex));
      dot.addEventListener('click', () => {
        goTo(i);
        startAuto();
      });
      dotsWrap.appendChild(dot);
    }
  }

  function updatePosition() {
    const maxIndex = getMaxIndex();
    if (currentIndex > maxIndex) currentIndex = maxIndex;

    const slideWidth = slides[0].getBoundingClientRect().width;
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || '24') || 24;
    const offset = currentIndex * (slideWidth + gap);
    track.style.transform = `translate3d(-${offset}px, 0, 0)`;

    if (dotsWrap) {
      const dots = dotsWrap.querySelectorAll('.carousel-dot');
      if (dots.length !== maxIndex + 1) {
        renderDots(maxIndex);
      } else {
        dots.forEach((dot, i) => {
          const active = i === currentIndex;
          dot.classList.toggle('active', active);
          dot.setAttribute('aria-pressed', String(active));
        });
      }
    }

    if (counter) {
      const pad = (n) => String(n).padStart(2, '0');
      counter.textContent = `${pad(currentIndex + 1)} / ${pad(maxIndex + 1)}`;
    }
  }

  function goTo(idx) {
    const maxIndex = getMaxIndex();
    if (idx < 0) {
      currentIndex = maxIndex;
    } else if (idx > maxIndex) {
      currentIndex = 0;
    } else {
      currentIndex = idx;
    }
    updatePosition();
  }

  function startAuto() {
    if (reducedMotion) return;
    stopAuto();
    autoTimer = setInterval(() => goTo(currentIndex + 1), 4500);
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goTo(currentIndex - 1);
      startAuto();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goTo(currentIndex + 1);
      startAuto();
    });
  }

  const carouselSection = carousel.closest('.carousel-section') || carousel;

  carouselSection.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(currentIndex - 1);
      startAuto();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(currentIndex + 1);
      startAuto();
    }
  });

  carousel.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    stopAuto();
  }, { passive: true });

  carousel.addEventListener('touchend', (e) => {
    if (!e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      goTo(dx < 0 ? currentIndex + 1 : currentIndex - 1);
    }
    startAuto();
  }, { passive: true });

  carouselSection.addEventListener('mouseenter', stopAuto);
  carouselSection.addEventListener('mouseleave', startAuto);
  carouselSection.addEventListener('focusin', stopAuto);
  carouselSection.addEventListener('focusout', startAuto);

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updatePosition, 120);
  });

  renderDots(getMaxIndex());
  updatePosition();
  startAuto();
})();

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
