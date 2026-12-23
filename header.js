/* ═══════════════════════════════════════════════════════
   header.js — Shared Header & Mobile Menu (Single Source)
   Edit ONLY this file to update the navbar on all pages.
   ═══════════════════════════════════════════════════════ */
(function () {
  const slot = document.getElementById('site-header');
  if (!slot) return;

  slot.innerHTML = `
<!-- Mobile Menu -->
<div class="mobile-menu" id="mobileMenu">
  <a href="index.html" onclick="closeMobile()">Home</a>
  <a href="about.html" onclick="closeMobile()">About</a>
  <a href="products.html" onclick="closeMobile()">Products</a>
  <a href="our-brand.html" onclick="closeMobile()">Our Brand</a>
  <a href="certifications.html" onclick="closeMobile()">Certifications</a>
  <a href="feedback.html" onclick="closeMobile()">Feedback</a>
  <a href="contact.html" onclick="closeMobile()">Contact</a>
</div>

<!-- NAV -->
<nav>
  <a class="nav-logo" href="index.html">
    <div class="nav-logo-icon">
      <img src="product_images/opt/ridhee_logo2.webp" alt="Ridhee Agritech Logo" width="160" height="155" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">
    </div>
    <div>
      <span class="nav-logo-text">Ridhee Agritech</span>
      <span class="nav-logo-sub">Agro Food Processing</span>
    </div>
  </a>
  <ul class="nav-links">
    <li><a href="index.html" data-page="index.html">Home</a></li>
    <li><a href="about.html" data-page="about.html">About</a></li>
    <li><a href="products.html" data-page="products.html">Products</a></li>
    <li><a href="our-brand.html" data-page="our-brand.html">Our Brand</a></li>
    <li><a href="certifications.html" data-page="certifications.html">Certifications</a></li>
    <li><a href="feedback.html" data-page="feedback.html">Feedback</a></li>
    <li><a href="contact.html" data-page="contact.html">Contact</a></li>
  </ul>
  <a class="nav-cta" href="contact.html">Get Quote</a>
  <button type="button" class="hamburger" aria-label="Toggle navigation menu" aria-expanded="false" onclick="toggleMobile()">
    <span></span><span></span><span></span>
  </button>
</nav>
`;

  const page = location.pathname.split('/').pop() || 'index.html';
  slot.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    const isActive = a.dataset.page === page;
    a.classList.toggle('active', isActive);
    if (isActive) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
})();
