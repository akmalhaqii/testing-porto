/* =====================================================
   utils/typing.js
   Typing animation yang dapat dipakai ulang di mana saja.
   ===================================================== */

/**
 * Mulai animasi typing pada elemen target.
 *
 * @param {HTMLElement} el          - elemen yang akan diisi teks
 * @param {string[]}    words       - array kata/frasa yang dirotasi
 * @param {object}      [opts]      - konfigurasi opsional
 * @param {number}      opts.typeSpeed   - ms per karakter saat mengetik (default 110)
 * @param {number}      opts.deleteSpeed - ms per karakter saat menghapus (default 60)
 * @param {number}      opts.pauseAfter  - ms jeda setelah kata selesai (default 2000)
 * @param {number}      opts.pauseBefore - ms jeda sebelum mulai mengetik berikutnya (default 400)
 *
 * @returns {Function} stop — panggil untuk menghentikan loop
 */
export function startTyping(el, words, opts = {}) {
  const {
    typeSpeed   = 110,
    deleteSpeed = 60,
    pauseAfter  = 2000,
    pauseBefore = 400,
  } = opts;

  let wordIndex  = 0;
  let charIndex  = 0;
  let isDeleting = false;
  let timerId    = null;

  function tick() {
    const current = words[wordIndex];

    if (isDeleting) {
      el.textContent = current.slice(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.slice(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === current.length) {
      delay      = pauseAfter;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex  = (wordIndex + 1) % words.length;
      delay      = pauseBefore;
    }

    timerId = setTimeout(tick, delay);
  }

  tick();

  // Kembalikan fungsi stop agar komponen bisa membersihkan timer
  return () => clearTimeout(timerId);
}
