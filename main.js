document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.hasAttribute('hidden');
      if (isHidden) {
        mobileMenu.removeAttribute('hidden');
        menuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileMenu.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Interactive FAQ Search Filter (for faq.html)
  const faqSearch = document.getElementById('faq-search');
  if (faqSearch) {
    const faqItems = document.querySelectorAll('details');
    faqSearch.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      faqItems.forEach((item) => {
        const text = item.textContent.toLowerCase();
        if (!query || text.includes(query)) {
          item.removeAttribute('hidden');
        } else {
          item.setAttribute('hidden', '');
        }
      });
    });
  }

  // Contact Form Feedback (for contact.html)
  const contactForm = document.querySelector('form');
  if (contactForm) {
    contactForm.removeAttribute('onsubmit');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('تم استلام طلبك بنجاح! سيتواصل معك فريق شركة المتحدة للمصاعد قريباً.');
      contactForm.reset();
    });
  }
});
