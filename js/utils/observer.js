/* =====================================================
   utils/observer.js
   Factory helper untuk IntersectionObserver.
   Dipakai oleh: animations, skills progress bar.
   ===================================================== */

/**
 * Observe semua elemen `.fade-up` dan tambahkan `.visible`
 * saat elemen masuk viewport.
 */
export function initFadeObserver() {
  const elements = document.querySelectorAll('.fade-up');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Animasi hanya sekali
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Observe semua elemen `.skill-bar-fill` dan tambahkan
 * `.animate` saat masuk viewport — mengaktifkan CSS transition.
 */
export function initSkillBarObserver() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach((bar) => observer.observe(bar));
}

/**
 * Generic observer — jalankan callback saat elemen masuk viewport.
 * @param {string}   selector  - CSS selector
 * @param {Function} callback  - dipanggil dengan (entry, observer)
 * @param {object}   options   - IntersectionObserver options
 */
export function createObserver(selector, callback, options = {}) {
  const elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => callback(e, observer)),
    { threshold: 0.15, ...options }
  );

  elements.forEach((el) => observer.observe(el));
  return observer;
}
