/* =====================================================
   utils/dom.js
   Fungsi helper ringan untuk operasi DOM berulang.
   ===================================================== */

/**
 * Shorthand querySelector
 * @param {string} selector
 * @param {Element} [scope=document]
 */
export const $ = (selector, scope = document) =>
  scope.querySelector(selector);

/**
 * Shorthand querySelectorAll → Array
 */
export const $$ = (selector, scope = document) =>
  [...scope.querySelectorAll(selector)];

/**
 * Render HTML string ke dalam elemen root.
 * @param {string}  rootId   - id elemen target (tanpa #)
 * @param {string}  html     - HTML string yang akan di-inject
 */
export function mount(rootId, html) {
  const root = document.getElementById(rootId);
  if (!root) {
    console.warn(`[mount] Root element #${rootId} not found.`);
    return;
  }
  root.innerHTML = html;
}

/**
 * Delegasi event pada parent element.
 * Berguna agar event tetap bekerja pada elemen yang di-render dinamis.
 *
 * @param {Element}  parent
 * @param {string}   event       - nama event ('click', 'input', dll)
 * @param {string}   childSel    - selector elemen target
 * @param {Function} handler     - callback (event, matchedEl)
 */
export function delegate(parent, event, childSel, handler) {
  parent.addEventListener(event, (e) => {
    const target = e.target.closest(childSel);
    if (target) handler(e, target);
  });
}
