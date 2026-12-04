const loader = document.querySelector('#loader');
const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const backTop = document.querySelector('.back-top');
const cursorGlow = document.querySelector('.cursor-glow');
const toast = document.querySelector('.toast');
const hotelProjectLink = document.querySelector('.hotel-mock').previousElementSibling.querySelector('.text-link');

hotelProjectLink.href = 'https://hotel-management-system-ryip.onrender.com/';
hotelProjectLink.target = '_blank';
hotelProjectLink.rel = 'noopener noreferrer';
hotelProjectLink.removeAttribute('data-toast');

const tataStriveCertificate = [...document.querySelectorAll('.cert-row article')]
  .find((certificate) => certificate.firstElementChild.textContent === 'Tata STRIVE');
tataStriveCertificate?.remove();

document.querySelectorAll('[data-toast^="LinkedIn"]').forEach((link) => {
  link.href = 'https://www.linkedin.com/in/aakash-a-4545a8301/';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.removeAttribute('data-toast');
});

document.querySelectorAll('[data-toast^="GitHub"]').forEach((link) => {
  link.href = 'https://github.com/Aakash200505';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.removeAttribute('data-toast');
});

window.addEventListener('load', () => {
  window.setTimeout(() => loader.classList.add('done'), 850);
});

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const sections = [...document.querySelectorAll('main section[id]')];
const navigationItems = [...document.querySelectorAll('.nav-links a')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navigationItems.forEach((item) => item.classList.toggle('active', item.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-40% 0px -52% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
  backTop.classList.toggle('show', window.scrollY > 650);
}, { passive: true });
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

if (window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('pointermove', (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  }, { passive: true });
  document.querySelectorAll('.skill-card, .project-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -2}deg) rotateY(${x * 2}deg) translateY(-5px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

document.querySelectorAll('[data-toast]').forEach((element) => {
  element.addEventListener('click', (event) => {
    event.preventDefault();
    toast.textContent = element.dataset.toast;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 3200);
  });
});

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const formNote = document.querySelector('#form-note');
  formNote.textContent = 'Thanks — your message is ready to connect to an email service.';
  event.target.reset();
});
