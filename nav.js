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
  { name:'Pink Onion', img:'product_images/opt/pink_onion_powder_real.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Flakes','Chopped','Powder','Fried Powder (Coated)'], app:'Seasoning, instant food, ready-to-cook mixes, sauces.' },
  { name:'White Onion', img:'product_images/opt/white_onion_powder.webp', w:480, h:384, cat:'vegetable', catLabel:'Vegetable', forms:['Chopped','Chopped (3–5mm)','Granules (0.5–1mm)','Toasted','Powder'], app:'Seasoning blends, soups, sauces, ready-to-cook mixes.' },
  { name:'Red Onion', img:'product_images/opt/red_onion_flakes_real.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Flakes','Granules (Chopped)','Powder'], app:'Seasoning, instant food, ready-to-cook mixes, sauces.' },
  { name:'Garlic', img:'product_images/opt/garlic_40_60_mesh.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Flakes','Granules','Powder','40/60 Mesh'], app:'Spice mixes, seasonings, ready-to-eat products.' },
  { name:'Tomato', img:'product_images/opt/TOMATO_POWDER.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Powder'], app:'Sauces, soups, seasoning blends.' },
  { name:'Carrot', img:'product_images/opt/Carrot_powder.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Flakes','Powder'], app:'Instant soups, baby food, health snacks.' },
  { name:'Beetroot', img:'product_images/opt/beetroot_powder.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Powder'], app:'Nutraceuticals, food colouring, health food.' },
  { name:'Green Chilli', img:'product_images/opt/green_chilli_powder.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Flakes','Powder'], app:'Spice blends, seasoning, snack coatings.' },
  { name:'Capsicum', img:'product_images/opt/capsicum.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Flakes','Granules','Powder'], app:'Pizza & pasta seasonings, instant noodles, snack coatings, sauces.' },
  { name:'Cabbage', img:'product_images/opt/cabbage_flakes.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Flakes'], app:'Instant noodles, soup mixes, dehydrated meal kits, savoury fillings.' },
  { name:'Spinach', img:'product_images/opt/spinach_powder.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Powder'], app:'Natural green colouring, pasta, soups, nutraceuticals, health mixes.' },
  { name:'Bottle Gourd', img:'product_images/opt/bottle_gourd.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Flakes','Powder'], app:'Ayurvedic formulations, health juices, instant soups, vegetable mixes.' },
  { name:'Bitter Gourd', img:'product_images/opt/bitter_gourd.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Flakes','Powder'], app:'Wellness supplements, herbal blends, Ayurvedic powders & teas.' },
  { name:'Cucumber', img:'product_images/opt/cucumber.webp', w:480, h:640, cat:'vegetable', catLabel:'Vegetable', forms:['Slices','Powder'], app:'Detox beverages, cooling drinks, skincare & nutraceutical blends.' },
  { name:'Moringa Leaves', img:'product_images/opt/moringa_leaves_powder.webp', w:480, h:640, cat:'herb', catLabel:'Herb', forms:['Powder'], app:'Nutraceuticals, health supplements, ayurvedic products.' },
  { name:'Mint Leaves', img:'product_images/opt/mint_leaves.webp', w:480, h:640, cat:'herb', catLabel:'Herb', forms:['Leaves'], app:'Herbal teas, chutneys, spice blends, refreshing beverages, seasonings.' },
  { name:'Sweet Curry Leaves', img:'product_images/opt/sweet_curry_leaves.webp', w:480, h:640, cat:'herb', catLabel:'Herb', forms:['Leaves'], app:'Seasonings, tadka mixes, spice blends, hair & Ayurvedic care.' },
  { name:'Turmeric', img:'product_images/opt/Turmeric_powder.webp', w:480, h:640, cat:'herb', catLabel:'Spices', forms:['Slices','Powder'], app:'Spice blends, medicinal use, cosmetics, Ayurvedic formulations.' },
  { name:'Raw Banana', img:'product_images/opt/raw_banana_powder.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices','Chips','Powder'], app:'Snacking, health food, baby food, gluten-free bakery.' },
  { name:'Mango', img:'product_images/opt/MANGO_POWDER.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices','Papad','Powder'], app:'Bakery, beverages, nutraceuticals, confectionery.' },
  { name:'Guava', img:'product_images/opt/guava_powder.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices','Powder'], app:'Health supplements, beverages, functional foods.' },
  { name:'Jamun (Indian Blackberry)', img:'product_images/opt/Jamun_powder.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices','Flakes','Powder'], app:'Nutraceuticals, Ayurvedic products, hair & skin care.' },
  { name:'Dragon Fruit', img:'product_images/opt/dragon_fruit_slices.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices'], app:'Smoothie bowls, healthy snacks, bakery, beverages, confectionery.' },
  { name:'Pomegranate', img:'product_images/opt/pomgranate_powder.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Arils','Powder'], app:'Nutraceuticals, juices, cosmetics, Ayurvedic supplements.' },
  { name:'Pineapple', img:'product_images/opt/pineapple_powder.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices','Powder'], app:'Bakery, tropical beverages, health snacks.' },
  { name:'Chiku / Sapota', img:'product_images/opt/SAPOTA_POWDER.webp', w:480, h:640, cat:'fruit', catLabel:'Fruit', forms:['Slices','Powder'], app:'Desserts, health food, regional specialties.' },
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
        <div class="prod-emoji"><img src="${p.img}" alt="Dehydrated ${p.name} (${p.forms.join(', ')})" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"></div>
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
