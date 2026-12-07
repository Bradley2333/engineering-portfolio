const profile = require('../content/profile.json');

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

const shapes = {
  layers: '<path d="m3 8 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 17l9 5 9-5"/>',
  document: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/>',
  expand: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  person: '<circle cx="12" cy="8" r="3.2"/><path d="M5 20v-2a7 7 0 0 1 14 0v2"/>',
  gripper: '<path d="m4 5 2 5 4 2v5h4v-5l4-2 2-5M4 5l2-2 3 6 3 1 3-1 3-6 2 2M8 21h8v-4H8z"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/><rect x="10" y="10" width="4" height="4"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-4-14-3 18"/>',
  print: '<path d="M7 8V3h10v5M7 17H4V9h16v8h-3M7 14h10v7H7zM16 11h1"/>',
  copy: '<rect x="8" y="7" width="12" height="14" rx="1"/><path d="M15 7V3H4v14h4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 6 9 7 9-7"/>',
  zoom: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>'
};

function icon(name, size = 18) {
  return '<svg class="icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + shapes[name] + '</svg>';
}

function page({ title, description, base = '', active = 'home', body }) {
  const home = base + 'index.html';
  const project = base + 'projects/q-arm/index.html';
  const menu = [
    ['home', 'Home', home],
    ['project', 'Project 1', project]
  ];
  const links = menu.map(([key, label, href]) => '<a' + (active === key ? ' aria-current="page"' : '') + ' href="' + href + '">' + label + '</a>').join('');
  const brand = '<span class="monogram" aria-hidden="true">' + escapeHtml(profile.initials) + '</span><span class="brand-name">' + escapeHtml(profile.name) + '</span>';
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#193d30"><meta name="robots" content="noindex, nofollow, noarchive"><title>${escapeHtml(title)}</title><meta name="description" content="${escapeHtml(description)}">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${base}assets/site.css">
${base === '../../' ? '<link rel="stylesheet" href="' + base + 'assets/case-study.css">' : ''}
<link rel="stylesheet" href="${base}assets/print.css" media="print">
<script src="${base}assets/site.js" defer></script></head>
<body data-page="${escapeHtml(active)}"><a class="skip-link" href="#main">Skip to content</a>
<header class="site-header"><div class="container header-inner">
<a class="brand" href="${home}#home" aria-label="Bradley Zeng, home">${brand}</a>
<nav id="navigation" class="navigation" aria-label="Main">${links}</nav>
</div></header>
<div id="main" tabindex="-1">${body}</div>
</body></html>`;
}
module.exports = { page, icon, escapeHtml };
