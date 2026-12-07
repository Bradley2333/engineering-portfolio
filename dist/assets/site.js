'use strict';

let closedDetails = null;
function preparePrint() {
  if (closedDetails) return;
  closedDetails = [...document.querySelectorAll('details:not([open])')];
  closedDetails.forEach(detail => { detail.open = true; });
}
function restoreScreen() {
  (closedDetails || []).forEach(detail => { detail.open = false; });
  closedDetails = null;
}
window.addEventListener('beforeprint', preparePrint);
window.addEventListener('afterprint', restoreScreen);

async function printProject() {
  preparePrint();
  const images = [...document.querySelectorAll('main img')];
  images.forEach(image => { image.loading = 'eager'; });
  await Promise.allSettled(images.map(image => image.decode()));
  await document.fonts.ready;
  window.print();
}
document.querySelectorAll('[data-print]').forEach(button => button.addEventListener('click', printProject));
if (document.body.dataset.page === 'project' && new URLSearchParams(location.search).get('print') === '1') {
  // Keep existing print bookmarks usable in local file previews.
  try { history.replaceState(null, '', location.pathname + location.hash); } catch {}
  if (document.readyState === 'complete') printProject();
  else window.addEventListener('load', printProject, { once: true });
}
