/* ═══════════════════════════════════════════════════════════════
   Kim Knievel — Communications Portfolio
   script.js
════════════════════════════════════════════════════════════════ */

/**
 * Toggle the Vans expandable section open/closed.
 * Called via onclick on the .expand-toggle button.
 */
function toggleExpand(button) {
  const body  = button.nextElementSibling;
  const arrow = button.querySelector('.expand-arrow');
  const isOpen = body.classList.contains('open');

  body.classList.toggle('open');
  arrow.classList.toggle('open');
  button.setAttribute('aria-expanded', String(!isOpen));

  // Smooth scroll the newly opened content into view
  if (!isOpen) {
    setTimeout(() => {
      body.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  }
}
