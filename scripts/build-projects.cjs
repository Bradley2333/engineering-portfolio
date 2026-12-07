const fs = require('node:fs');
const path = require('node:path');
const { page, escapeHtml, icon } = require('./layout.cjs');
const profile = require('../content/profile.json');

const root = path.resolve(__dirname, '..');
const base = '../../';
const groups = [
  { id: 'narrative', title: 'Project Narrative', sections: [
    ['overview', 'Project overview and objectives', 'Overview and objectives'],
    ['skills', 'Technical and transferable skills', 'Skills'],
    ['role', 'My role and individual contributions', 'My contributions'],
    ['design', 'Design process and iterations', 'Design process'],
    ['challenges', 'Technical challenges and solutions', 'Challenges and solutions'],
    ['testing', 'Testing, results, and evaluation', 'Testing and evaluation']
  ]},
  { id: 'reflection', title: 'Reflection', sections: [
    ['learning', 'Learning experiences', 'Learning experiences'],
    ['improvements', 'Personal reflection and future improvements', 'Reflection and improvements']
  ]}
];
const testingHeaders = ['Original objective', 'Test conditions', 'Observed result', 'Evaluation'];

function paragraphs(items = []) {
  return items.map(text => '<p>' + escapeHtml(text) + '</p>').join('');
}

function empty(text) {
  return '<p class="case-empty">' + escapeHtml(text) + '</p>';
}

function list(items = []) {
  if (!items.length) return '';
  return '<ul>' + items.map(text => '<li>' + escapeHtml(text) + '</li>').join('') + '</ul>';
}

function pairs(entries) {
  return '<dl class="case-pairs">' + entries.map(([label, items, prompt, render = list]) =>
    '<div><dt>' + escapeHtml(label) + '</dt><dd>' + (render(items) || empty(prompt)) + '</dd></div>'
  ).join('') + '</dl>';
}

function figure(item) {
  if (!item || !item.src || !item.alt?.trim() || !item.caption?.trim()) {
    throw new Error('Each project figure requires a local asset path, descriptive alt text and a caption.');
  }
  if (!/^assets\/[a-zA-Z0-9_./-]+$/.test(item.src) || item.src.split('/').includes('..')) {
    throw new Error('Use a local file under dist/assets/ for project figures.');
  }
  if (!fs.existsSync(path.join(root, 'dist', item.src))) throw new Error('Missing figure: ' + item.src);
  const src = base + escapeHtml(item.src);
  return '<figure class="case-figure"><img src="' + src + '" alt="' +
    escapeHtml(item.alt) + '" loading="eager"><figcaption>' + escapeHtml(item.caption) +
    ' <a class="case-full-size no-print" href="' + src + '" target="_blank" rel="noopener">View full size</a></figcaption></figure>';
}

function table(headers, rows = [], caption, prompt) {
  const head = headers.map(header => '<th scope="col">' + escapeHtml(header) + '</th>').join('');
  const body = rows.map(row => {
    if (!Array.isArray(row) || row.length !== headers.length) {
      throw new Error(caption + ' requires ' + headers.length + ' values per row.');
    }
    return '<tr>' + row.map((cell, i) => '<td><span class="case-mobile-label" aria-hidden="true">' +
      escapeHtml(headers[i]) + '</span><span>' + escapeHtml(cell) + '</span></td>').join('') + '</tr>';
  }).join('');
  return '<div class="case-table" role="region" aria-label="' + escapeHtml(caption) + '" tabindex="0">' +
    '<table><caption class="case-sr-only">' + escapeHtml(caption) + '</caption><thead><tr>' + head +
    '</tr></thead><tbody>' + (body || '<tr><td class="case-empty-row" colspan="' + headers.length +
    '">' + escapeHtml(prompt) + '</td></tr>') + '</tbody></table></div>';
}

function optionalDetails(records = []) {
  return records.map(record => '<details class="case-detail"><summary>' + escapeHtml(record.title) +
    '</summary>' + paragraphs(record.paragraphs) +
    (record.code ? '<pre><code>' + escapeHtml(record.code) + '</code></pre>' : '') + '</details>').join('');
}

function designIteration(iteration) {
  const views = iteration.additionalViews || [];
  const contextFigure = iteration.contextFigure ? figure(iteration.contextFigure) : '';
  const layout = contextFigure ? 'case-design case-design-pair' : 'case-design';
  const extra = views.length ? '<details class="case-detail"><summary>' +
    escapeHtml(iteration.additionalViewsTitle || 'Additional CAD views') +
    '</summary><div class="case-views">' + views.map(figure).join('') + '</div></details>' : '';
  return '<div class="case-iteration"><h4>' + escapeHtml(iteration.title) + '</h4>' +
    '<div class="' + layout + '"><div>' + paragraphs(iteration.narrative) + '</div>' +
    figure(iteration.figure) + contextFigure + '</div>' + extra + '</div>';
}

function learningRecord(record) {
  if (!Array.isArray(record)) {
    if (!record?.title?.trim() || !Array.isArray(record.paragraphs) || !record.paragraphs.length ||
        record.paragraphs.some(text => typeof text !== 'string' || !text.trim())) {
      throw new Error('Each learning experience needs a title and at least one paragraph.');
    }
    return '<article class="case-learning-record"><h4>' + escapeHtml(record.title) + '</h4>' +
      paragraphs(record.paragraphs) + '</article>';
  }
  if (record.length !== 6 || record.some(value => typeof value !== 'string' || !value.trim())) {
    throw new Error('A learning record needs a skill, challenge, action, outcome, lesson and future application.');
  }
  const [skill, challenge, action, outcome, lesson, application] = record;
  return '<article class="case-learning-record"><h4>' + escapeHtml(skill) + '</h4>' +
    paragraphs([challenge + ' ' + action, outcome + ' ' + lesson]) +
    '<p class="case-application"><strong>Future application</strong> ' + escapeHtml(application) + '</p></article>';
}

function skillTransfer(data) {
  const settings = [['courses', 'Future courses'], ['research', 'Research'], ['employment', 'Employment']];
  const examples = settings.map(([key, label]) => {
    const items = [data.technicalTransfer?.[key], data.nontechnicalTransfer?.[key]].filter(Boolean);
    return items.length ? '<div><dt>' + label + '</dt><dd>' + paragraphs([items.join(' ')]) + '</dd></div>' : '';
  }).join('');
  return examples ? '<div class="case-transfer" id="skill-transfer"><h4>Applying skills in the future</h4><dl>' + examples + '</dl></div>' : '';
}

function sectionBody(id, data = {}) {
  const narrative = paragraphs(data.narrative);
  const images = (data.figures || []).map(figure).join('');
  switch (id) {
    case 'overview':
      return (narrative + list(data.objectives) || empty('Project brief and original objectives will appear here.')) +
        '<p class="case-outcome"><strong>Overall outcome</strong> ' +
        escapeHtml(data.outcome || 'Awaiting the project outcome.') + '</p>';
    case 'skills':
      return pairs([
        ['Technical', data.technical, 'Methods and supporting evidence.'],
        ['Non-technical / transferable', data.transferable, 'Skills demonstrated through specific actions.']
      ]);
    case 'role':
      return pairs([
        ['I · Individual work', data.individual, 'My responsibilities and contributions.'],
        ['We · Team work', data.team, 'Shared responsibilities, where applicable.']
      ]);
    case 'design':
      if (data.iterations?.length) return data.iterations.map(designIteration).join('') + optionalDetails(data.details);
      return (images && narrative ? '<div class="case-design"><div>' + narrative + '</div>' + images + '</div>' :
        narrative || images || empty('Design revisions and the reasoning behind each change.')) + optionalDetails(data.details);
    case 'challenges':
      return (narrative || empty('Observed challenges, alternatives considered and responses.')) + optionalDetails(data.details);
    case 'testing':
      return narrative + table(testingHeaders, data.rows, 'Evaluation against original objectives', 'Test results await documentation.') +
        images + optionalDetails(data.details);
    case 'learning': {
      const records = data.experiences ?? data.rows ?? [];
      return (records.length ? records.map(learningRecord).join('') : empty('Learning experiences await documentation.')) +
        skillTransfer(data);
    }
    case 'improvements':
      return pairs([
        ['Personal reflection', data.reflection, 'How I interpret the project outcome and what I would reconsider.', paragraphs],
        ['Future improvements', data.improvements, 'A proposed change and how to evaluate it.']
      ]);
  }
}

function makePage(project) {
  const backLink = base + 'index.html#' + encodeURIComponent(project.collectionAnchor);
  const nav = groups.map(group => '<a class="case-group-link" href="#' + group.id + '">' +
    escapeHtml(group.title) + '</a>' + group.sections.map(([id, , short]) =>
      '<a href="#' + id + '">' + escapeHtml(short) + '</a>').join('')).join('');
  const article = groups.map(group =>
    '<section class="case-group" id="' + group.id + '" aria-labelledby="heading-' + group.id + '">' +
    '<h2 id="heading-' + group.id + '">' + escapeHtml(group.title) + '</h2>' +
    group.sections.map(([id, title]) =>
      '<section class="case-section" id="' + id + '" aria-labelledby="heading-' + id + '">' +
      '<h3 id="heading-' + id + '">' + escapeHtml(title) + '</h3>' +
      sectionBody(id, project.sections[id === 'improvements' ? 'reflection' : id]) + '</section>'
    ).join('\n') + '</section>'
  ).join('\n');
  const body = `<main class="case-page" data-generated-project="${escapeHtml(project.slug)}"><div class="container">
    <nav class="case-crumbs" aria-label="Breadcrumb"><a href="${base}index.html">Home</a>
    <span aria-hidden="true">/</span><a href="${backLink}">${escapeHtml(project.collection)}</a></nav>
    <header class="case-hero"><div class="case-hero-copy">
    <p class="case-context">${escapeHtml(project.context)}</p>
    <h1>${escapeHtml(project.title)}</h1>
    <p class="case-print-credit">${escapeHtml(profile.name)} · ${escapeHtml(profile.university)}</p>
    ${project.summary ? '<p class="case-summary">' + escapeHtml(project.summary) + '</p>' : ''}
    <button type="button" class="case-print" data-print>${icon('print', 17)} Print / Save as PDF</button>
    </div>${project.heroFigure ? figure(project.heroFigure) :
    '<div class="case-evidence-slot"><span>Project visual</span><small>Awaiting project evidence</small></div>'}</header>
    <div class="case-layout"><aside class="case-aside"><nav class="case-contents" aria-label="On this page">
    <h2>On this page</h2><div>${nav}</div></nav></aside>
    <article class="case-article" aria-label="Project record">${article}</article></div>
    </div></main>`;
  return page({title: project.title + ' | ' + profile.name, description: project.summary || project.title + ' · ' + project.context, base, active: project.active, body});
}

function buildProjects() {
  const contentDir = path.join(root, 'content/projects');
  const seen = new Set();
  for (const name of fs.readdirSync(contentDir).filter(file => file.endsWith('.json')).sort()) {
    const project = JSON.parse(fs.readFileSync(path.join(contentDir, name), 'utf8'));
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) || seen.has(project.slug)) {
      throw new Error('Invalid or duplicate project slug in ' + name);
    }
    seen.add(project.slug);
    const directory = path.join(root, 'dist/projects', project.slug);
    const destination = path.join(directory, 'index.html');
    if (project.publish !== true) {
      if (fs.existsSync(destination) && fs.readFileSync(destination, 'utf8')
          .includes('data-generated-project="' + project.slug + '"')) {
        fs.unlinkSync(destination);
      }
      continue;
    }
    const html = makePage(project);
    fs.mkdirSync(directory, {recursive: true});
    fs.writeFileSync(destination, html, 'utf8');
  }
  const assetsDir = path.join(root, 'dist/assets');
  fs.mkdirSync(assetsDir, {recursive: true});
  for (const stylesheet of ['case-study.css', 'print.css']) {
    fs.copyFileSync(path.join(root, 'content', stylesheet), path.join(assetsDir, stylesheet));
  }
}

module.exports = { buildProjects };
if (require.main === module) buildProjects();
