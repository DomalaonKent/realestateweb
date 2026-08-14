// Mobile hamburger toggle
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburgerBtn && mobileMenu) {
  hamburgerBtn.addEventListener('click', () => {
    mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
  });

  // Close mobile menu when a link is clicked
  document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', () => { mobileMenu.style.display = 'none'; });
  });
}

// Active nav link highlight on scroll (only affects in-page anchor links)
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav.main-nav a');
if (sections.length && navLinks.length) {
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = window.scrollY;
      if (top >= sec.offsetTop - 120) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href') || '';
      if (href.startsWith('#')) {
        link.classList.remove('active');
        if (href === '#' + current) link.classList.add('active');
      }
    });
  });
}

// Inquire form submit (homepage only)
const inquireForm = document.getElementById('inquireForm');
const formMsg = document.getElementById('formMsg');
if (inquireForm && formMsg) {
  inquireForm.addEventListener('submit', function(e){
    e.preventDefault();
    formMsg.classList.add('show');
    formMsg.style.color = '#1e8e3e';
    inquireForm.reset();
    setTimeout(() => formMsg.classList.remove('show'), 4000);
  });
}

// Newsletter form submit (footer, all pages)
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function(e){
    e.preventDefault();
    const btn = newsletterForm.querySelector('button');
    const original = btn.innerHTML;
    btn.innerHTML = '✓';
    newsletterForm.reset();
    setTimeout(() => btn.innerHTML = original, 2000);
  });
}

// Header shadow on scroll
const header = document.querySelector('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10 ? '0 4px 20px rgba(0,0,0,.25)' : 'none';
  });
}