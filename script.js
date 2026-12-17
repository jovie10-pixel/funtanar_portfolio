/* =========================================================
   Jovelyn B. Funtanar — Portfolio interactions (vanilla JS)
   1. Mobile navigation
   2. Active nav link on scroll
   3. Scroll reveal
   4. Project detail modal
   ========================================================= */

// Flag that JS is running, so CSS only hides .reveal items when it can reveal them
document.documentElement.classList.add('js');

/* ---------- 1. Mobile navigation ---------- */
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('nav-links');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

navToggle.addEventListener('click', () => {
  setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
});

// Close the menu after choosing a link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

/* ---------- 2. Highlight the current section in the nav ---------- */
const sectionLinks = [...navLinks.querySelectorAll('a')];
const sections = sectionLinks
  .map(a => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      sectionLinks.forEach(a =>
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id)
      );
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => spy.observe(s));
}

/* ---------- 3. Scroll reveal ---------- */
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target); // reveal once
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealer.observe(el));
} else {
  // Old browsers: just show everything
  revealEls.forEach(el => el.classList.add('visible'));
}

/* ---------- 4. Project detail modal ---------- */

// Project content. Keys match the data-project attributes in index.html.
const projects = {
  iflair: {
    role: 'Database & Systems Developer',
    title: 'iFlair: Dental Clinic Management System with SMS Notification',
    points: [
      'Architected a relational database system from scratch (ERD, RDM, Data Dictionaries) normalized up to 3NF.',
      'Wrote complex SQL queries for schema creation, automated data insertion, and multi-table reporting.',
      'Coordinated with a 5-member team to map system workflows and maintain technical documentation.'
    ],
    stack: ['MySQL', 'Database Design', 'ERD/RDM', '3NF', 'SQL'],
    link: ''
  },
  livestockpro: {
    role: 'Full-Stack Web & Database Developer',
    title: 'LivestockPro Tracker',
    points: [
      'Built a PHP and MySQL farm management web application that lets small-scale farmers track livestock inventory, expenses, and financial ROI.',
      'Designed relational database schemas optimized for fast record retrieval and accurate financial calculations.',
      'Developed responsive front-end interfaces using HTML, CSS, and JavaScript.'
    ],
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    link: '' // Paste the project's GitHub repo URL here to show a link button
  },
  'campus-network': {
    role: 'Network Simulation Contributor',
    title: 'Campus Network Infrastructure Design',
    points: [
      'Simulated a multi-building enterprise network architecture in Cisco Packet Tracer supporting segmented departmental traffic.',
      'Implemented VLSM to optimize IP address allocation across multiple subnets.',
      'Configured and tested DHCP servers, switches, and routing topologies.'
    ],
    stack: ['Cisco Packet Tracer', 'VLSM', 'DHCP', 'Routing'],
    link: ''
  }
};

const modal = document.getElementById('modal');
const modalRole = document.getElementById('modal-role');
const modalTitle = document.getElementById('modal-title');
const modalPoints = document.getElementById('modal-points');
const modalStack = document.getElementById('modal-stack');
const modalLink = document.getElementById('modal-link');
let lastFocused = null; // return focus here when the modal closes

function openModal(key) {
  const p = projects[key];
  if (!p) return;

  modalRole.textContent = p.role;
  modalTitle.textContent = p.title;
  // textContent keeps the content safe; no HTML is injected
  modalPoints.replaceChildren(...p.points.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  modalStack.replaceChildren(...p.stack.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));

  modalLink.hidden = !p.link;
  if (p.link) modalLink.href = p.link;

  lastFocused = document.activeElement;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove('modal-open');
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll('[data-project]').forEach(card => {
  card.addEventListener('click', () => openModal(card.dataset.project));
});

// Close with the X button, a click on the dark backdrop, or Escape
modal.querySelector('.modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});