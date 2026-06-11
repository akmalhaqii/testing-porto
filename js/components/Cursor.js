/* =====================================================
   components/Cursor.js
   Custom animated cursor — dot + follower ring.
   Tidak butuh mount point karena elemen sudah ada di HTML.
   ===================================================== */

export function initCursor() {
  const dot      = document.getElementById('cursorDot');
  const follower = document.getElementById('cursorFollower');

  // Tidak ada elemen cursor (atau touchscreen) → keluar
  if (!dot || !follower) return;

  /* Gerakkan cursor mengikuti pointer */
  document.addEventListener('mousemove', (e) => {
    dot.style.left      = e.clientX + 'px';
    dot.style.top       = e.clientY + 'px';
    follower.style.left = e.clientX + 'px';
    follower.style.top  = e.clientY + 'px';
  });

  /* Perbesar ring saat hover elemen interaktif */
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, input, textarea, [data-cursor-hover]')) {
      document.body.classList.add('cursor-hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, input, textarea, [data-cursor-hover]')) {
      document.body.classList.remove('cursor-hover');
    }
  });
}
