// =============================================
// NAVBAR SCROLL EFFECT
// =============================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Highlight active nav link
  const sections = ['home', 'services', 'experience', 'works', 'testimonials', 'contact'];
  let current = '';
  sections.forEach(id => {
    const section = document.getElementById(id);
    if (section && window.scrollY + 90 >= section.offsetTop) {
      current = id;
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active-pill');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active-pill');
    }
  });
});

// =============================================
// HAMBURGER MENU
// =============================================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// =============================================
// INTERSECTION OBSERVER — SCROLL ANIMATIONS
// =============================================
const observers = [];

function createObserver(selector, className, rootMarginVal = '-60px') {
  const elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add(className);
        }, parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: rootMarginVal, threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
  observers.push(observer);
}

// Trigger animations for cards and content
createObserver('.fade-in', 'visible');
createObserver('.service-card', 'visible');
createObserver('.timeline-item', 'visible');
createObserver('.work-card', 'visible');
createObserver('.testimonial-card', 'visible');

// =============================================
// ANIMATED COUNTERS (Stats Section)
// =============================================
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-big[data-target]').forEach(animateCounter);
      statObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.stats-row');
if (statsSection) statObserver.observe(statsSection);

// =============================================
// HERO IMAGE — GRACEFUL FALLBACK
// =============================================
const heroImg = document.getElementById('heroImg');
if (heroImg) {
  heroImg.onerror = () => {
    // Replace with a styled placeholder if no image is set
    const wrapper = heroImg.parentElement;
    const placeholder = document.createElement('div');
    placeholder.style.cssText = `
      width: 280px;
      height: 340px;
      background: linear-gradient(135deg, #2BAA8C33, #2BAA8C66);
      border-radius: 24px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
      position: relative;
      z-index: 1;
    `;
    placeholder.innerHTML = `
      <div style="font-size:5rem;">🧑‍💻</div>
      <span style="font-family:'Nunito',sans-serif; font-weight:800; font-size:0.85rem; color:#2BAA8C; letter-spacing:0.5px;">ADD YOUR PHOTO</span>
    `;
    heroImg.replaceWith(placeholder);
  };

  // If the image src is placeholder, trigger onerror immediately
  if (heroImg.complete && heroImg.naturalWidth === 0) {
    heroImg.onerror();
  }
}

// =============================================
// SMOOTH SCROLL FOR NAV LINKS
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// =============================================
// NAVBAR LINK HOVER TRAILS (subtle interaction)
// =============================================
document.querySelectorAll('.nav-link:not(.active-pill)').forEach(link => {
  link.addEventListener('mouseenter', function () {
    this.style.transition = 'all 0.2s ease';
  });
});
