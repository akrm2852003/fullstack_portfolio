/* ==============================
   HUDA ALI — PORTFOLIO SCRIPTS
============================== */

// ── CURSOR ──────────────────────────────────────────────
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX - 4 + 'px';
  cursor.style.top = mouseY - 4 + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  follower.style.left = followerX - 18 + 'px';
  follower.style.top = followerY - 18 + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .project-item, .skill-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'scale(3)';
    cursor.style.background = 'rgba(0,229,160,0.5)';
    follower.style.transform = 'scale(1.5)';
    follower.style.borderColor = 'var(--accent)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'scale(1)';
    cursor.style.background = 'var(--accent)';
    follower.style.transform = 'scale(1)';
    follower.style.borderColor = 'rgba(0,229,160,0.4)';
  });
});

// ── NAV SCROLL ───────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// ── HAMBURGER ────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── GRID CANVAS ──────────────────────────────────────────
const canvas = document.getElementById('gridCanvas');
const ctx = canvas.getContext('2d');
let w, h;

function resizeCanvas() {
  w = canvas.width = canvas.offsetWidth;
  h = canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const COLS = 20, ROWS = 12;
let dots = [];

function initDots() {
  dots = [];
  for (let r = 0; r <= ROWS; r++) {
    for (let c = 0; c <= COLS; c++) {
      dots.push({
        x: (c / COLS) * w,
        y: (r / ROWS) * h,
        baseX: (c / COLS) * w,
        baseY: (r / ROWS) * h,
        phase: Math.random() * Math.PI * 2,
        amp: 3 + Math.random() * 6
      });
    }
  }
}
initDots();
window.addEventListener('resize', () => { resizeCanvas(); initDots(); });

function drawGrid(t) {
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(0,229,160,0.15)';
  ctx.lineWidth = 0.5;

  const cols1 = COLS + 1;

  for (let r = 0; r <= ROWS; r++) {
    ctx.beginPath();
    for (let c = 0; c <= COLS; c++) {
      const d = dots[r * cols1 + c];
      d.x = d.baseX + Math.sin(t * 0.4 + d.phase) * d.amp;
      d.y = d.baseY + Math.cos(t * 0.3 + d.phase) * d.amp;
      c === 0 ? ctx.moveTo(d.x, d.y) : ctx.lineTo(d.x, d.y);
    }
    ctx.stroke();
  }
  for (let c = 0; c <= COLS; c++) {
    ctx.beginPath();
    for (let r = 0; r <= ROWS; r++) {
      const d = dots[r * cols1 + c];
      r === 0 ? ctx.moveTo(d.x, d.y) : ctx.lineTo(d.x, d.y);
    }
    ctx.stroke();
  }

  // glowing dots at intersections
  for (let i = 0; i < dots.length; i++) {
    const d = dots[i];
    const alpha = 0.2 + 0.3 * Math.sin(t * 0.5 + d.phase);
    ctx.beginPath();
    ctx.arc(d.x, d.y, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,229,160,${alpha})`;
    ctx.fill();
  }
}

let startT = performance.now();
function animateGrid() {
  const t = (performance.now() - startT) / 1000;
  drawGrid(t);
  requestAnimationFrame(animateGrid);
}
animateGrid();

// ── TYPEWRITER ───────────────────────────────────────────
const roles = [
  'Full Stack Developer',
  'Problem Solver',
  'CS Student',
  'Backend Engineer',
  'Algorithm Enthusiast'
];
const roleEl = document.getElementById('roleText');
let ri = 0, ci = 0, deleting = false;

function typeEffect() {
  const current = roles[ri];
  if (!deleting) {
    ci++;
    roleEl.textContent = current.slice(0, ci);
    if (ci === current.length) {
      deleting = true;
      setTimeout(typeEffect, 2200);
      return;
    }
    setTimeout(typeEffect, 70);
  } else {
    ci--;
    roleEl.textContent = current.slice(0, ci);
    if (ci === 0) {
      deleting = false;
      ri = (ri + 1) % roles.length;
      setTimeout(typeEffect, 400);
      return;
    }
    setTimeout(typeEffect, 40);
  }
}
setTimeout(typeEffect, 800);

// ── REVEAL ON SCROLL ─────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal-up, .reveal-right');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
      setTimeout(() => el.classList.add('visible'), delay);
      io.unobserve(el);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
revealEls.forEach(el => io.observe(el));

// ── COUNTERS ─────────────────────────────────────────────
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);
  const interval = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target; clearInterval(interval); return; }
    el.textContent = Math.floor(start);
  }, 16);
}

const counterEls = document.querySelectorAll('.stat-num, .ps-count');
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      animateCounter(el, parseInt(el.dataset.target));
      counterIO.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counterEls.forEach(el => counterIO.observe(el));

// ── PS BAR ANIMATION ──────────────────────────────────────
const psBarIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.ps-fill').forEach(fill => {
        fill.classList.add('animated');
      });
      psBarIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.ps-card').forEach(c => psBarIO.observe(c));

// ── SMOOTH NAV LINKS ──────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── CONTACT FORM ──────────────────────────────────────────
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button');
    btn.textContent = 'Message Sent ✓';
    btn.style.background = '#27C93F';
    setTimeout(() => {
      btn.textContent = 'Send Message ↗';
      btn.style.background = '';
      form.reset();
    }, 3000);
  });
}

// ── MAGNETIC BUTTONS ──────────────────────────────────────
document.querySelectorAll('.btn-primary, .btn-ghost, .btn-outline').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.25;
    const dy = (e.clientY - cy) * 0.25;
    btn.style.transform = `translate(${dx}px, ${dy}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

// ── SKILL CARD TILT ───────────────────────────────────────
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-4px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ── ACTIVE NAV HIGHLIGHT ──────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const activeIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => {
        l.classList.remove('active');
        if (l.getAttribute('href') === '#' + entry.target.id) {
          l.classList.add('active');
          l.style.color = 'var(--accent)';
        } else {
          l.style.color = '';
        }
      });
    }
  });
}, { threshold: 0.5 });
sections.forEach(s => activeIO.observe(s));

// ── PARTICLE SPARKS ON CLICK ───────────────────────────────
document.addEventListener('click', e => {
  for (let i = 0; i < 6; i++) {
    const spark = document.createElement('div');
    Object.assign(spark.style, {
      position: 'fixed',
      left: e.clientX + 'px',
      top: e.clientY + 'px',
      width: '4px', height: '4px',
      borderRadius: '50%',
      background: 'var(--accent)',
      pointerEvents: 'none',
      zIndex: '9997',
      transform: 'scale(1)',
      transition: 'none'
    });
    document.body.appendChild(spark);
    const angle = (Math.PI * 2 * i) / 6;
    const dist = 40 + Math.random() * 40;
    spark.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${Math.cos(angle)*dist}px, ${Math.sin(angle)*dist}px) scale(0)`, opacity: 0 }
    ], { duration: 500, easing: 'ease-out' }).onfinish = () => spark.remove();
  }
});

console.log('%c Huda Ali — Portfolio ', 'background:#00E5A0;color:#080B10;font-family:monospace;font-size:16px;font-weight:bold;padding:8px 16px;border-radius:4px;');
console.log('%c Full Stack Developer | Open for Internships ', 'color:#00E5A0;font-family:monospace;font-size:12px;');
