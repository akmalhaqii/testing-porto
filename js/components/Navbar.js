/* =====================================================
   components/Navbar.js
   Render navbar + inisialisasi scroll effect & hamburger.
   ===================================================== */
import { mount } from '../utils/dom.js';
import { profile } from '../data/profile.js';

/* ---- Template ---- */
function template() {
  return `
    <nav id="navbar">
      <a href="#hero" class="nav-logo">
        ${profile.logoInitials}<span>.</span>
      </a>

      <ul class="nav-links" id="navLinks">
        <li><a href="#about">Tentang</a></li>
        <li><a href="#portfolio">Proyek</a></li>
        <li><a href="#skills">Keahlian</a></li>
        <li><a href="#contact">Kontak</a></li>
        <li>
          <a href="assets/CV_NamaKamu.pdf" download class="btn-cv">
            Download CV
          </a>
        </li>
      </ul>

      <button class="hamburger" id="hamburger" aria-label="Buka menu">
        <span></span><span></span><span></span>
      </button>
    </nav>
  `;
}

/* ---- Behaviour ---- */
function bindEvents() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  // Frosted glass saat scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Toggle mobile menu
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Tutup mobile menu saat link diklik
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

/* ---- Export ---- */
export function initNavbar() {
  mount('navbar-root', template());
  bindEvents();
}
