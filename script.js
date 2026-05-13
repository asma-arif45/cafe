// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.background = window.scrollY > 50
    ? 'rgba(26,14,0,0.98)' : 'rgba(26,14,0,0.95)';
});
 
// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});
 
// ===== HERO DOTS (SLIDER) =====
const dots = document.querySelectorAll('.dot');
const heroImages = [
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1400&q=80',
  'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1400&q=80',
  'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1400&q=80'
];
const hero = document.querySelector('.hero');
let currentSlide = 0;
 
function goToSlide(n) {
  currentSlide = n;
  hero.style.backgroundImage = `url('${heroImages[n]}')`;
  dots.forEach(d => d.classList.remove('active'));
  dots[n].classList.add('active');
}
 
dots.forEach(dot => {
  dot.addEventListener('click', () => {
    goToSlide(parseInt(dot.dataset.slide));
  });
});
 
// Auto-slide every 4s
setInterval(() => {
  goToSlide((currentSlide + 1) % heroImages.length);
}, 4000);
 
// ===== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
 
// ===== MENU FILTER =====
const filterBtns = document.querySelectorAll('.menu-filters .filter-btn');
const menuCards = document.querySelectorAll('.menu-card');
 
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    menuCards.forEach(card => {
      if (cat === 'all' || card.dataset.cat === cat) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});
 
// ===== GALLERY FILTER =====
const galleryFilterBtns = document.querySelectorAll('.gallery-filters .filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
 
galleryFilterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    galleryFilterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const gcat = btn.dataset.gcat;
    galleryItems.forEach(item => {
      if (gcat === 'all' || item.dataset.gcat === gcat) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});
 
// ===== LIGHTBOX (GALLERY) =====
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbClose = document.getElementById('lbClose');
 
galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const src = item.querySelector('img').src;
    lbImg.src = src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});
 
lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });
 
function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}
 
// ===== ORDER FORM =====
const placeOrderBtn = document.getElementById('placeOrderBtn');
const orderMsg = document.getElementById('orderMsg');
 
placeOrderBtn.addEventListener('click', () => {
  const name = document.getElementById('orderName').value.trim();
  const item = document.getElementById('orderItem').value;
  const qty = document.getElementById('orderQty').value;
 
  if (!name) { showMsg(orderMsg, '❗ Please enter your name.', '#c0392b'); return; }
  if (!item) { showMsg(orderMsg, '❗ Please select an item.', '#c0392b'); return; }
  if (!qty || qty < 1) { showMsg(orderMsg, '❗ Please enter a valid quantity.', '#c0392b'); return; }
 
  showMsg(orderMsg, `✅ Thank you, ${name}! Your order for ${qty}x ${item} has been placed. We'll get it ready for you! ☕`, 'var(--brown-accent)');
  document.getElementById('orderName').value = '';
  document.getElementById('orderItem').value = '';
  document.getElementById('orderQty').value = '1';
});
 
// ===== CONTACT FORM =====
const sendMsgBtn = document.getElementById('sendMsgBtn');
const contactMsg = document.getElementById('contactMsg');
 
sendMsgBtn.addEventListener('click', () => {
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const subject = document.getElementById('cSubject').value.trim();
  const message = document.getElementById('cMessage').value.trim();
 
  if (!name) { showMsg(contactMsg, '❗ Please enter your name.', '#c0392b'); return; }
  if (!email || !email.includes('@')) { showMsg(contactMsg, '❗ Please enter a valid email.', '#c0392b'); return; }
  if (!subject) { showMsg(contactMsg, '❗ Please enter a subject.', '#c0392b'); return; }
  if (!message) { showMsg(contactMsg, '❗ Please write a message.', '#c0392b'); return; }
 
  showMsg(contactMsg, `✅ Message sent! We'll respond to ${email} shortly. Thank you, ${name}! 💛`, 'var(--brown-accent)');
  document.getElementById('cName').value = '';
  document.getElementById('cEmail').value = '';
  document.getElementById('cSubject').value = '';
  document.getElementById('cMessage').value = '';
});
 
function showMsg(el, text, color) {
  el.textContent = text;
  el.style.color = color;
  setTimeout(() => { el.textContent = ''; }, 5000);
}
 
// ===== MODAL (Privacy, Terms, FAQ) =====
const modalOverlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
 
const modalContent = {
  '#privacy': {
    title: 'Privacy Policy',
    body: 'At Brew Haven, we value your privacy. We collect minimal personal data for order processing and communications only. We never sell or share your information with third parties. All data is encrypted and securely stored. By using our website, you agree to this policy. For questions, contact us at hello@brewhaven.com.'
  },
  '#terms': {
    title: 'Terms & Conditions',
    body: 'Welcome to Brew Haven. By accessing this website, you agree to these terms. All menu prices are subject to change without notice. Orders placed online are subject to availability. We reserve the right to refuse service at our discretion. Content on this website is protected by copyright © 2026 Brew Haven.'
  },
  '#faq': {
    title: 'Frequently Asked Questions',
    body: 'Q: Do you offer delivery?\nA: Yes! We offer delivery within a 5-mile radius.\n\nQ: Are your products vegan-friendly?\nA: We offer several vegan options — ask our staff!\n\nQ: Can I book the cafe for events?\nA: Yes, please contact us via the Contact section.\n\nQ: Do you have Wi-Fi?\nA: Yes, free Wi-Fi is available for all guests.'
  }
};
 
document.querySelectorAll('a[href^="#"]').forEach(a => {
  const href = a.getAttribute('href');
  if (modalContent[href]) {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      modalTitle.textContent = modalContent[href].title;
      modalBody.style.whiteSpace = 'pre-line';
      modalBody.textContent = modalContent[href].body;
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }
});
 
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
 
function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}
 
// ===== FEATURED CARDS - SCROLL TO MENU =====
document.querySelectorAll('.featured-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
  });
});
 
// ===== SCROLL REVEAL ANIMATION =====
const revealEls = document.querySelectorAll('.featured-card, .menu-card, .testi-card, .gallery-item, .why-item');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });
 
revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
 
// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const sTop = sec.offsetTop - 90;
    if (window.scrollY >= sTop) current = sec.getAttribute('id');
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--gold)' : '';
  });
});