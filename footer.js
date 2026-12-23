/* ═══════════════════════════════════════════════════════
   footer.js — Shared Footer (Single Source)
   Edit ONLY this file to update the footer on all pages.
   ═══════════════════════════════════════════════════════ */
(function () {
  const slot = document.getElementById('site-footer');
  if (!slot) return;

  slot.innerHTML = `
<!-- FOOTER -->
<footer>
  <div class="footer-grid">
    <div class="footer-brand">
      <div class="logo-text">Ridhee Agritech</div>
      <div class="logo-sub">Agro Food Processing &amp; Dehydration Unit</div>
      <p>Pure, natural, preservative-free dehydrated fruits, vegetables &amp; herbs from Anjar-Kachchh, Gujarat. Export-ready since inception.</p>
      <div class="footer-social">
        <a href="https://www.instagram.com/ridheeagritech?fqnt=bHd6NmZ0ZnVpbHBy" target="_blank" rel="noopener noreferrer" aria-label="Ridhee Agritech on Instagram">
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
          </svg>
        </a>
        <a href="https://www.linkedin.com/in/ridhee-agritech-71b874409/" target="_blank" rel="noopener noreferrer" aria-label="Ridhee Agritech on LinkedIn">
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
            <rect x="2" y="9" width="4" height="12"/>
            <circle cx="4" cy="4" r="2"/>
          </svg>
        </a>
      </div>
    </div>
    <div class="footer-col">
      <h2>Company</h2>
      <ul>
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About Us</a></li>
        <li><a href="our-brand.html">Our Brand</a></li>
        <li><a href="certifications.html">Certifications</a></li>
        <li><a href="feedback.html">Feedback</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h2>Products</h2>
      <ul>
        <li><a href="products.html">All Products</a></li>
        <li><a href="products.html?cat=vegetable">Dehydrated Vegetables</a></li>
        <li><a href="products.html?cat=fruit">Dehydrated Fruits</a></li>
        <li><a href="products.html?cat=herb">Herbs &amp; Spices</a></li>
        <li><a href="contact.html?product=OEM+%2F+Private+Label">OEM / Private Label</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h2>Contact</h2>
      <ul>
        <li><span>274-B, GIDC, Anjar</span></li>
        <li><span>Kachchh – 370110, Gujarat</span></li>
        <li><a href="tel:+918460042769">+91 84600 42769</a></li>
        <li><a href="mailto:ridheeagritech@zohomail.in">ridheeagritech@zohomail.in</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 <span class="footer-gold">Ridhee Agritech</span>. All Rights Reserved.</span>
    <span>By Karan Makani &amp; Hiten Thacker</span>
    <span>Developed by – Rishabh Thacker</span>
  </div>
</footer>
`;
})();
