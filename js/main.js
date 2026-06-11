/* =====================================================
   main.js — Entry Point
   Urutan init penting:
   1. Render semua komponen (inject HTML ke mount points)
   2. Baru jalankan observer/animasi (elemen harus ada di DOM)
   ===================================================== */

// Components
import { initCursor }   from './components/Cursor.js';
import { initNavbar }   from './components/Navbar.js';
import { initHero }     from './components/Hero.js';
import { initAbout }    from './components/About.js';
import { initProjects } from './components/Projects.js';
import { initSkills }   from './components/Skills.js';
import { initContact }  from './components/Contact.js';
import { initFooter }   from './components/Footer.js';

// Utils
import { initFadeObserver, initSkillBarObserver } from './utils/observer.js';

/* ---- Boot sequence ---- */
function init() {
  // 1. Cursor (tidak butuh mount point)
  initCursor();

  // 2. Render semua section ke DOM
  initNavbar();
  initHero();
  initAbout();
  initProjects();
  initSkills();
  initContact();
  initFooter();

  // 3. Aktifkan animasi scroll (setelah semua elemen ada di DOM)
  initFadeObserver();
  initSkillBarObserver();
}

// Jalankan setelah DOM siap
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init(); // DOM sudah siap (script defer / module)
}
