const fs = require('node:fs');
const path = require('node:path');
const profile = require('../content/profile.json');
const { page, icon, escapeHtml: e } = require('./layout.cjs');
const dist = path.join(__dirname, '..', 'dist');

const projectRoute = 'projects/q-arm/index.html';
const hero = `<section class="hero" id="home" aria-labelledby="hero-title">
  <div class="hero-copy">
    <p class="eyebrow"><span class="eyebrow-line"></span>Engineering portfolio</p>
    <h1 id="hero-title">${e(profile.name)}<span class="name-period">.</span></h1>
    <p class="hero-role">${e(profile.role)} at <strong>${e(profile.university)}.</strong></p>
    <p class="hero-intro">${e(profile.intro)}</p>
  </div>
</section>`;

const sectionCards = [
  { id: 'narrative', title: 'Project narrative', symbol: 'document', summary: 'Objectives, individual contributions, and the decisions behind the design.' },
  { id: 'testing', title: 'Testing & evaluation', symbol: 'gripper', summary: 'Test conditions, observations, and how outcomes compare with the objectives.' },
  { id: 'reflection', title: 'Reflection', symbol: 'layers', summary: 'Lessons from the project and how they can inform future engineering work.' }
];
const projectSection = `<section id="portfolio" class="project-section" aria-labelledby="project-title">
  <div class="section-heading"><div><p class="eyebrow"><span class="eyebrow-line"></span>Design Project 1</p><h2 id="project-title">Inside the project</h2></div>
  <span class="course-label">ENGINEER 1P13 <i></i> Fall portfolio</span></div>
  <div class="project-grid">${sectionCards.map(card => `<a class="section-card" href="${projectRoute}#${card.id}">
    <span class="panel-icon">${icon(card.symbol,23)}</span><h3>${e(card.title)}</h3><p>${e(card.summary)}</p></a>`).join('')}</div>
</section>`;
const homeBody = '<main class="container home-main">' + hero + projectSection + '</main>';
fs.writeFileSync(path.join(dist, 'index.html'), page({ title: profile.name + ' | Engineering Portfolio', description: profile.intro, body: homeBody }));

require('./build-projects.cjs').buildProjects();
