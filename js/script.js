const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('#nav-menu');
const toast = document.querySelector('.toast');

let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

// Theme capsule toggle
function syncTheme(theme) {
  const isDark = theme === 'dark';
  root.setAttribute('data-theme', theme);
  if (themeToggle) {
    themeToggle.setAttribute('aria-checked', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  if (themeMeta) {
    themeMeta.setAttribute('content', isDark ? '#131311' : '#f4f5ef');
  }
}

syncTheme(root.getAttribute('data-theme') || 'dark');

themeToggle?.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  syncTheme(next);
  try {
    localStorage.setItem('aakash-theme', next);
  } catch (e) {
    // Ignore storage errors.
  }
});

// Mobile menu
function closeMenu() {
  navMenu?.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('#nav-menu a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

// Typing greeting animation (matches reference hero greeting)
const typingEl = document.querySelector('#typing-greeting');
const greetings = ['Vanakkam', 'Hello', 'Namaskaram', 'Nín hǎo', 'Ciao'];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typingEl && !reducedMotion) {
  let wordIndex = 0;
  let charIndex = greetings[0].length;
  let deleting = true;

  function stepTyping() {
    const word = greetings[wordIndex];

    if (deleting) {
      charIndex -= 1;
      typingEl.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % greetings.length;
        window.setTimeout(stepTyping, 320);
        return;
      }
      window.setTimeout(stepTyping, 48);
    } else {
      charIndex += 1;
      typingEl.textContent = word.slice(0, charIndex);
      if (charIndex === word.length) {
        deleting = true;
        window.setTimeout(stepTyping, 2000);
        return;
      }
      window.setTimeout(stepTyping, 85);
    }
  }

  window.setTimeout(stepTyping, 1800);
}

// Avatar eye tracking & natural blink
const avatarStage = document.querySelector('#avatar-stage');
const avatarEyes = [...document.querySelectorAll('.avatar-eye')];

if (avatarStage && avatarEyes.length && !reducedMotion) {
  let rafId = null;
  let lastX = 0;
  let lastY = 0;

  function updateEyes() {
    rafId = null;
    const rect = avatarStage.getBoundingClientRect();
    const centerX = rect.left + rect.width * 0.5;
    const centerY = rect.top + rect.height * 0.385;
    const dx = lastX - centerX;
    const dy = lastY - centerY;
    const dist = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);
    const strength = Math.min(1, dist / 220);
    const moveX = Math.cos(angle) * 4.2 * strength;
    const moveY = Math.sin(angle) * 2.8 * strength;

    avatarStage.style.setProperty('--eye-x', `${moveX.toFixed(2)}px`);
    avatarStage.style.setProperty('--eye-y', `${moveY.toFixed(2)}px`);
  }

  window.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch') return;
      lastX = event.clientX;
      lastY = event.clientY;
      if (!rafId) rafId = window.requestAnimationFrame(updateEyes);
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    avatarStage.style.setProperty('--eye-x', '0px');
    avatarStage.style.setProperty('--eye-y', '0px');
  });

  window.setInterval(() => {
    avatarEyes.forEach((eye) => eye.classList.add('is-blinking'));
    window.setTimeout(() => {
      avatarEyes.forEach((eye) => eye.classList.remove('is-blinking'));
    }, 120);
  }, 4600);
}

// Live Chennai IST clock
const clockEl = document.querySelector('#ist-clock');
function updateClock() {
  if (!clockEl) return;
  const formatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date());
  clockEl.textContent = `CHN, IND · IST ${formatted.toUpperCase()}`;
}
updateClock();
window.setInterval(updateClock, 15000);

// Active section pill highlight
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('#nav-menu a')];

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const targetHref = `#${entry.target.id === 'hero' ? 'about' : entry.target.id}`;
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === targetHref);
      });
    });
  },
  { rootMargin: '-30% 0px -60% 0px' }
);
sections.forEach((section) => sectionObserver.observe(section));

// Copy email
document.querySelectorAll('[data-copy-email]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const email = btn.dataset.copyEmail;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch (e) {
      showToast(email);
    }
  });
});

// EmailJS contact form integration
const EMAILJS_CONFIG = {
  serviceId: 'service_62utfrq',
  templateId: 'template_suzg2lu',
  publicKey: 'rdg-5dUhVfHtAEcNN',
  recipientEmail: 'aakashajith2020@gmail.com',
};

const contactForm = document.querySelector('#contact-form');
const formNote = document.querySelector('#form-note');
const submitBtn = document.querySelector('#submit-btn');

if (window.emailjs) {
  window.emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
}

function setFormStatus(message, type = '') {
  if (!formNote) return;
  formNote.textContent = message;
  formNote.classList.remove('is-success', 'is-error');
  if (type) formNote.classList.add(type);
}

contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!formNote || !submitBtn) return;

  const name = contactForm.elements.from_name.value.trim();
  const email = contactForm.elements.reply_to.value.trim();
  const message = contactForm.elements.message.value.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !email || !message) {
    setFormStatus('Please complete your name, email, and message.', 'is-error');
    return;
  }

  if (!emailValid) {
    setFormStatus('Please enter a valid email address.', 'is-error');
    return;
  }

  if (!window.emailjs) {
    setFormStatus('Email service failed to load. Please email aakashajith2020@gmail.com directly.', 'is-error');
    return;
  }

  submitBtn.disabled = true;
  const originalLabel = submitBtn.textContent;
  submitBtn.textContent = 'Sending...';
  setFormStatus('Sending your message...');

  try {
    await window.emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      {
        from_name: name,
        name,
        reply_to: email,
        email,
        to_email: EMAILJS_CONFIG.recipientEmail,
        to_name: 'Aakash A',
        title: `Portfolio message from ${name}`,
        message,
      }
    );

    setFormStatus(`Thanks, ${name}! Your message has been sent to Aakash.`, 'is-success');
    showToast('Message sent successfully');
    contactForm.reset();
  } catch (error) {
    console.error('EmailJS send failed:', error);
    setFormStatus('Could not send right now. Please try again or email aakashajith2020@gmail.com.', 'is-error');
    showToast('Failed to send message');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalLabel;
  }
});
