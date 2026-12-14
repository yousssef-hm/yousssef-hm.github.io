/* ═══════════════════════════════════════════════════════════
   LANGUE (EN / FR)
   ═══════════════════════════════════════════════════════════
   Toutes les traductions sont dans lang/translations.js
   (TYPED_WORDS, TRANSLATIONS, PROJECT_TRANSLATIONS).
   Ce fichier-là est chargé avant script.js dans index.html.
   ═══════════════════════════════════════════════════════════ */
let currentLang = 'en';
const SUPPORTED_LANGS = ['en', 'fr'];

/* Renvoie la traduction de `key` dans la langue active, sinon le texte anglais `fallback` */
function t(key, fallback) {
  if (currentLang === 'en') return fallback;
  const dict = TRANSLATIONS[currentLang] || {};
  return dict[key] !== undefined ? dict[key] : fallback;
}

/* Traduit tous les éléments portant data-i18n / data-i18n-placeholder */
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;       // mémorise l'anglais d'origine
    el.innerHTML = t(el.dataset.i18n, el.dataset.en);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    if (el.dataset.enPh === undefined) el.dataset.enPh = el.getAttribute('placeholder') || '';
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder, el.dataset.enPh));
  });
}

/* Change la langue de tout le site */
function setLang(lang, persist) {
  if (SUPPORTED_LANGS.indexOf(lang) === -1) lang = 'en';
  currentLang = lang;
  document.documentElement.lang = lang;

  // 1) Textes de la page (toujours exécuté, même si un autre bloc échoue)
  applyTranslations();

  // 2) Animation du titre : repart avec les mots de la nouvelle langue
  try {
    wi = 0; ci = 0; deleting = false;
    typedEl.textContent = '';
  } catch (e) { console.error(e); }

  // 3) Carrousels de compétences (titres + labels traduits)
  try { renderSkills(); } catch (e) { console.error(e); }

  // 4) Boutons EN / FR
  document.querySelectorAll('.lang-btn').forEach(b => {
    const on = b.dataset.lang === lang;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });

  if (persist) {
    try { localStorage.setItem('lang', lang); } catch (e) { /* stockage indisponible */ }
  }
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLang(btn.dataset.lang, true));
});

/* ── CUSTOM CURSOR ── */
const cursor = document.getElementById('cursor');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});

/* ── MOBILE MENU ── */
const menuToggle = document.getElementById('menuToggle');
const navLinks   = document.getElementById('navLinks');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', open);
  menuToggle.innerHTML = open ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
}

menuToggle.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('open'));
});

// Fermer le menu après un clic sur un lien
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

/* ── TYPED EFFECT ── */
let wi = 0, ci = 0, deleting = false;
const typedEl = document.getElementById('typed');

function type() {
  const list = TYPED_WORDS[currentLang] || TYPED_WORDS.en;
  const word = list[wi % list.length];
  if (!deleting) {
    typedEl.textContent = word.slice(0, ++ci);
    if (ci === word.length) {
      deleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typedEl.textContent = word.slice(0, --ci);
    if (ci === 0) {
      deleting = false;
      wi = (wi + 1) % list.length;
    }
  }
  setTimeout(type, deleting ? 60 : 90);
}
type();

/* ── SCROLL REVEAL ── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .timeline-item').forEach(el => observer.observe(el));

/* ═══════════════════════════════════════════════════════════
   SKILLS — carrousels de cartes + ligne ondulante à gauche
   ═══════════════════════════════════════════════════════════
   Pour ajouter / retirer / modifier une compétence, éditez SKILL_GROUPS.
   Chaque compétence :
   - name  : nom affiché en gras
   - role  : petit label en majuscules (traduit via TRANSLATIONS : « role.<texte> »)
   - slug  : nom du logo sur https://simpleicons.org (ex. 'react')
   - color : (optionnel) couleur hex du logo, sans # (sinon couleur de la marque)
   - img   : (optionnel) lien ou fichier local d'un logo, utilisé à la place
             de simpleicons (ex. DEVICON + 'photoshop/photoshop-original.svg'
             ou 'img/skills/mon-logo.svg')
   - icon  : (optionnel) icône Font Awesome si pas de logo, ou si le logo
             ne se charge pas (ex. 'fa-plug')
   Le label « role » se traduit dans lang/translations.js (« role.<texte> »).
   Si un logo ne se charge pas, une icône générique s'affiche à la place.
   ═══════════════════════════════════════════════════════════ */
/* Logos officiels en couleur (https://devicon.dev) */
const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';

const SKILL_GROUPS = [
  {
    id: 'frontend', title: 'Frontend', fallback: 'fa-code',
    skills: [
      { name: 'HTML',        role: 'Structure',  slug: 'html5' },
      { name: 'CSS',         role: 'Styling',    slug: 'css3' },
      { name: 'JavaScript',  role: 'Language',   slug: 'javascript' },
      { name: 'TypeScript',  role: 'Typed JS',   slug: 'typescript' },
      { name: 'React',       role: 'Library',    slug: 'react' },
      { name: 'Angular',     role: 'Framework',  slug: 'angular' },
      { name: 'Bootstrap',   role: 'UI kit',     slug: 'bootstrap' },
      { name: 'Material UI', role: 'Components', slug: 'mui' },
      { name: 'GSAP',        role: 'Animation',  slug: 'greensock' }
    ]
  },
  {
    id: 'backend', title: 'Backend', fallback: 'fa-server',
    skills: [
      { name: 'Java',        role: 'Language',   slug: 'openjdk' },
      { name: 'Spring Boot', role: 'Framework',  slug: 'springboot' },
      { name: 'PHP',         role: 'Language',   slug: 'php' },
      { name: 'C#',          role: 'Language',   img: DEVICON + 'csharp/csharp-original.svg', icon: 'fa-hashtag' },
      { name: 'WordPress',   role: 'CMS',        slug: 'wordpress', color: 'e8e8e8', icon: 'fa-globe' },
      { name: 'REST APIs',   role: 'Services',   icon: 'fa-plug' },
      { name: 'WebSockets',  role: 'Real-time',  icon: 'fa-tower-broadcast' }
    ]
  },
  {
    id: 'databases', title: 'Databases', fallback: 'fa-database',
    skills: [
      { name: 'MySQL',        role: 'Relational', slug: 'mysql' },
      { name: 'PostgreSQL',   role: 'Relational', slug: 'postgresql' },
      { name: 'Oracle',       role: 'Relational', img: DEVICON + 'oracle/oracle-original.svg', icon: 'fa-database' },
      { name: 'SQL / PL-SQL', role: 'Queries',    icon: 'fa-database' }
    ]
  },
  {
    id: 'devops', title: 'DevOps & Tools', fallback: 'fa-screwdriver-wrench',
    skills: [
      { name: 'Docker',         role: 'Package',     slug: 'docker' },
      { name: 'Docker Compose', role: 'Orchestrate', icon: 'fa-layer-group' },
      { name: 'Nginx',          role: 'Proxy',       slug: 'nginx' },
      { name: 'Linux',          role: 'System',      slug: 'linux' },
      { name: 'Git',            role: 'Versioning',  slug: 'git' },
      { name: 'GitHub',         role: 'Collaborate', slug: 'github', color: 'e8e8e8' },
      { name: 'Maven',          role: 'Build',       slug: 'apachemaven' },
      { name: 'Postman',        role: 'API testing', slug: 'postman' },
      { name: 'Trello',         role: 'Planning',    slug: 'trello' },
      { name: 'PowerShell',     role: 'Scripting',   slug: 'powershell' },
      { name: 'VS Code',        role: 'Editor',      img: DEVICON + 'vscode/vscode-original.svg', icon: 'fa-code' },
      { name: 'IntelliJ IDEA',  role: 'IDE',         slug: 'intellijidea', color: 'e8e8e8' },
      { name: 'Android Studio', role: 'Mobile IDE',  slug: 'androidstudio', icon: 'fa-mobile-screen' }
    ]
  },
  {
    id: 'design', title: 'Design', fallback: 'fa-pen-ruler',
    skills: [
      { name: 'UI/UX Design', role: 'Interfaces',   icon: 'fa-pen-ruler' },
      { name: 'Figma',        role: 'Prototype',    slug: 'figma' },
      { name: 'Adobe Photoshop', role: 'Graphics',  img: DEVICON + 'photoshop/photoshop-original.svg', icon: 'fa-image' },
      { name: 'Adobe InDesign',  role: 'Layout',    img: 'img/skills/adobe-indesign.png', icon: 'fa-book-open' },
      { name: 'Canva',        role: 'Social media', img: 'img/skills/canva-logo.png' }
    ]
  }
];

const skillsList = document.getElementById('skillsList');
let carouselUpdaters = [];

/* Une carte de compétence */
function buildSkillCard(skill, group) {
  const card = document.createElement('div');
  card.className = 'skill-card';

  const logo = document.createElement('div');
  logo.className = 'skill-logo';

  // Icône de secours (pas de logo, ou logo qui ne se charge pas)
  const showFallback = () => {
    logo.innerHTML = '';
    const icon = document.createElement('i');
    icon.className = 'fas ' + (skill.icon || group.fallback);
    logo.appendChild(icon);
  };

  if (skill.img || skill.slug) {
    const img = document.createElement('img');
    img.src = skill.img
      ? skill.img
      : 'https://cdn.simpleicons.org/' + skill.slug + (skill.color ? '/' + skill.color : '');
    img.alt = '';
    img.loading = 'lazy';
    img.addEventListener('error', showFallback);
    logo.appendChild(img);
  } else {
    showFallback();
  }

  const name = document.createElement('div');
  name.className = 'skill-name';
  name.textContent = skill.name;

  const role = document.createElement('div');
  role.className = 'skill-role';
  role.textContent = t('role.' + skill.role, skill.role);

  card.appendChild(logo);
  card.appendChild(name);
  card.appendChild(role);
  return card;
}

/* Flèches + état du carrousel */
function setupCarousel(carousel, track, prev, next) {
  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    const scrollable = max > 4;
    carousel.classList.toggle('no-scroll', !scrollable);
    prev.disabled = !scrollable || track.scrollLeft <= 2;
    next.disabled = !scrollable || track.scrollLeft >= max - 2;
  };
  const step = () => Math.max(track.clientWidth * 0.8, 220);

  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left:  step(), behavior: 'smooth' }));
  track.addEventListener('scroll', update, { passive: true });
  carouselUpdaters.push(update);
  update();
}

window.addEventListener('resize', () => carouselUpdaters.forEach(fn => fn()));
window.addEventListener('load',   () => carouselUpdaters.forEach(fn => fn()));

/* Construit (ou reconstruit, au changement de langue) tous les carrousels */
function renderSkills() {
  skillsList.innerHTML = '';
  carouselUpdaters = [];

  SKILL_GROUPS.forEach(group => {
    const wrap = document.createElement('div');
    wrap.className = 'skill-group';

    const titleText = t('skills.g.' + group.id, group.title);
    const title = document.createElement('h3');
    title.className = 'skill-group-title';
    title.textContent = titleText;

    const carousel = document.createElement('div');
    carousel.className = 'skill-carousel';

    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'skill-arrow';
    prev.setAttribute('aria-label', 'Previous — ' + titleText);
    prev.innerHTML = '<i class="fas fa-chevron-left"></i>';

    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'skill-arrow';
    next.setAttribute('aria-label', 'Next — ' + titleText);
    next.innerHTML = '<i class="fas fa-chevron-right"></i>';

    const track = document.createElement('div');
    track.className = 'skill-track';
    track.tabIndex = 0;
    track.setAttribute('aria-label', titleText);

    group.skills.forEach((skill, i) => {
      if (i > 0) {
        const link = document.createElement('span');
        link.className = 'skill-link';
        link.setAttribute('aria-hidden', 'true');
        track.appendChild(link);
      }
      track.appendChild(buildSkillCard(skill, group));
    });

    carousel.appendChild(prev);
    carousel.appendChild(track);
    carousel.appendChild(next);

    wrap.appendChild(title);
    wrap.appendChild(carousel);
    skillsList.appendChild(wrap);

    setupCarousel(carousel, track, prev, next);
  });

  buildRail();
}

/* ── Ligne ondulante de progression (à gauche des compétences) ── */
const skillRail  = document.getElementById('skillRail');
const railSvg    = document.getElementById('railSvg');
const railBase   = document.getElementById('railBase');
const railProg   = document.getElementById('railProgress');
const railNodes  = document.getElementById('railNodes');
const railDot    = document.getElementById('railDot');
const SVG_NS     = 'http://www.w3.org/2000/svg';
let railState    = null;

function buildRail() {
  // Masquée sur petit écran (display:none) : rien à construire
  if (!skillRail || skillRail.offsetWidth === 0) { railState = null; return; }

  const W = skillRail.offsetWidth;
  const H = skillsList.offsetHeight;
  if (H === 0) { railState = null; return; }

  const listTop = skillsList.getBoundingClientRect().top;
  const groups  = Array.from(skillsList.querySelectorAll('.skill-group'));

  // Position verticale de chaque nœud = milieu du titre de la catégorie
  const ys = groups.map(g => {
    const r = g.querySelector('.skill-group-title').getBoundingClientRect();
    return r.top - listTop + r.height / 2;
  });
  // Les nœuds alternent à gauche / à droite pour dessiner la vague
  const xs = ys.map((_, i) => (i % 2 === 0) ? 22 : 46);

  const pts = [{ x: 34, y: 0 }]
    .concat(ys.map((y, i) => ({ x: xs[i], y: y })))
    .concat([{ x: 34, y: H }]);

  // Courbes en S entre chaque point
  let d = 'M ' + pts[0].x + ' ' + pts[0].y;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const mid = (a.y + b.y) / 2;
    d += ' C ' + a.x + ' ' + mid + ', ' + b.x + ' ' + mid + ', ' + b.x + ' ' + b.y;
  }

  railSvg.setAttribute('width', W);
  railSvg.setAttribute('height', H);
  railBase.setAttribute('d', d);
  railProg.setAttribute('d', d);

  const len = railBase.getTotalLength();
  railProg.style.strokeDasharray  = len;
  railProg.style.strokeDashoffset = len;

  // Nœuds + libellé de la catégorie en cours
  railNodes.innerHTML = '';
  const nodes = ys.map((y, i) => {
    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('class', 'rail-node');

    const c = document.createElementNS(SVG_NS, 'circle');
    c.setAttribute('cx', xs[i]);
    c.setAttribute('cy', y);
    c.setAttribute('r', 7);

    const label = document.createElementNS(SVG_NS, 'text');
    label.setAttribute('x', xs[i] + 16);
    label.setAttribute('y', y + 4);
    label.textContent = t('skills.g.' + SKILL_GROUPS[i].id, SKILL_GROUPS[i].title);

    g.appendChild(c);
    g.appendChild(label);
    railNodes.appendChild(g);
    return g;
  });

  railState = { H: H, ys: ys, nodes: nodes, len: len };
  updateRail();
}

function updateRail() {
  if (!railState) return;
  const H = railState.H, ys = railState.ys, nodes = railState.nodes, len = railState.len;

  // Repère = milieu de l'écran, exprimé dans le repère de la liste
  const top  = skillsList.getBoundingClientRect().top;
  const refY = Math.min(Math.max(window.innerHeight * 0.5 - top, 0), H);

  // Longueur du tracé correspondant à refY (recherche dichotomique)
  let lo = 0, hi = len;
  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) / 2;
    if (railBase.getPointAtLength(mid).y < refY) lo = mid; else hi = mid;
  }
  const cur = (lo + hi) / 2;

  railProg.style.strokeDashoffset = len - cur;
  const p = railBase.getPointAtLength(cur);
  railDot.setAttribute('cx', p.x);
  railDot.setAttribute('cy', p.y);
  railDot.style.opacity = refY <= 0 ? 0 : 1;

  let current = -1;
  ys.forEach((y, i) => { if (y <= refY) current = i; });
  nodes.forEach((n, i) => {
    n.classList.toggle('active', i <= current);
    n.classList.toggle('current', i === current);
  });
}

let railTick = false;
window.addEventListener('scroll', () => {
  if (railTick) return;
  railTick = true;
  requestAnimationFrame(() => { railTick = false; updateRail(); });
}, { passive: true });

// Reconstruit la ligne si la taille de la liste change (fenêtre, polices, langue)
if ('ResizeObserver' in window) {
  new ResizeObserver(() => buildRail()).observe(skillsList);
} else {
  window.addEventListener('resize', buildRail);
}

/* ── DESIGN FILTERS ── */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.design-card').forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ── LIGHTBOX (clic sur un design → image en grand) ── */
const lightbox        = document.getElementById('lightbox');
const lightboxImg     = document.getElementById('lightboxImg');
const lightboxTitle   = document.getElementById('lightboxTitle');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxClose   = document.getElementById('lightboxClose');
const lightboxPrev    = document.getElementById('lightboxPrev');
const lightboxNext    = document.getElementById('lightboxNext');

let lightboxList  = [];   // cartes visibles (selon le filtre actif)
let lightboxIndex = 0;

function showLightboxImage(index) {
  const card  = lightboxList[index];
  const img   = card.querySelector('img');
  const title = card.querySelector('.design-title').textContent.trim();

  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxTitle.textContent   = title;
  lightboxCounter.textContent = (index + 1) + ' / ' + lightboxList.length;

  const single = lightboxList.length <= 1;
  lightboxPrev.classList.toggle('hidden', single);
  lightboxNext.classList.toggle('hidden', single);
}

function openLightbox(card) {
  lightboxList  = Array.from(document.querySelectorAll('.design-card:not(.hidden)'));
  lightboxIndex = lightboxList.indexOf(card);
  showLightboxImage(lightboxIndex);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function stepLightbox(dir) {
  lightboxIndex = (lightboxIndex + dir + lightboxList.length) % lightboxList.length;
  showLightboxImage(lightboxIndex);
}

document.querySelectorAll('.design-card').forEach(card => {
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.addEventListener('click', () => openLightbox(card));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(card);
    }
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', e => { e.stopPropagation(); stepLightbox(-1); });
lightboxNext.addEventListener('click', e => { e.stopPropagation(); stepLightbox(1); });

// Clic sur le fond sombre = fermer
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

// Clavier : Échap pour fermer, flèches pour naviguer
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  stepLightbox(-1);
  if (e.key === 'ArrowRight') stepLightbox(1);
});

/* ═══════════════════════════════════════════════════════════
   PROJETS — ÉTUDES DE CAS (fenêtre de détail au clic)
   ═══════════════════════════════════════════════════════════
   Les cartes de la grille restent identiques (icône, titre, tags,
   boutons). Tout le détail apparaît dans la fenêtre « Case study ».
   Un champ vide ('' ou []) n'est pas affiché : rien ne casse.
   Les versions françaises de ces textes sont dans PROJECT_TRANSLATIONS
   (en haut de ce fichier).

   - type       : ex. 'Fullstack web application'
   - period     : ex. 'Feb 2025 — Apr 2025'
   - summary    : le contexte du projet
   - challenges : liste « problème → solution »
   - result     : ce que le projet a donné
   - stack      : technologies utilisées
   - images     : captures dans img/projects/ (affichées dans la fenêtre).
                  Un fichier absent est simplement ignoré.
   - demo       : lien du site en ligne (bouton dans la fenêtre)
   - note       : petite remarque affichée sous les boutons
   Le lien GitHub est lu automatiquement depuis la carte dans index.html.
   ═══════════════════════════════════════════════════════════ */
const PROJECTS = {
  'event-app': {
    title: 'Event App',
    type: 'Fullstack web application',
    period: '',
    summary: 'A fullstack event management application. The Angular frontend communicates with a Spring Boot backend and a SQL database.',
    challenges: [],
    result: '',
    stack: ['Angular', 'Spring Boot', 'SQL'],
    images: [],
    demo: '',
    note: ''
  },

  'cv-editor': {
    title: 'CV Editor',
    type: 'Frontend web application',
    period: '',
    summary: 'A React web application for creating and editing CVs in an interactive and intuitive way.',
    challenges: [],
    result: '',
    stack: ['React', 'JavaScript', 'HTML/CSS'],
    images: [],
    demo: '',
    note: ''
  },

  'calorie-tracker': {
    title: 'Calorie & Protein Tracker',
    type: 'Web application · React',
    period: 'Jul 2024',
    summary: 'A React web application that calculates a user\'s daily calorie and protein needs from age, weight, height, activity level and goal (maintenance, weight loss or muscle gain). It runs entirely in the browser, without a database, and is deployed online. Developed while learning React during my initiation internship at NOVELIS.',
    challenges: [
      'Estimating needs without a backend → the Harris–Benedict equation computes the basal metabolic rate (BMR) in the browser, then the result is adjusted to the chosen activity level and goal.',
      'Making the result immediately readable → a simple form and a pop-up window that shows the daily calorie and protein estimates after each calculation.'
    ],
    result: 'Deployed online. Example: a 20-year-old user (65 kg, 175 cm, moderately active, aiming for muscle gain) gets an estimate of 3,056 kcal and 130 g of protein per day.',
    stack: ['React', 'JavaScript', 'CSS'],
    images: [
      'img/projects/calorie-tracker-1.png',
      'img/projects/calorie-tracker-2.png'
    ],
    demo: 'https://yousssef-hm.github.io/Calorie-Protein-Tracker',
    note: ''
  },

  'dut-plus': {
    title: 'DUT+',
    type: 'Final year project (PFE) · Team of 3',
    period: 'Feb 2025 — Apr 2025',
    summary: 'A web platform that helps EST Oujda students explore their options after a DUT: engineering schools, licences, studying abroad and competitive exams, organised by department. It offers three spaces: visitor, student and administrator.',
    challenges: [
      'Real-time exchange between students → a live chat built on WebSockets with PHP (Ratchet).',
      'Different access levels → visitors are invited to create an account when they open a restricted page; after login, each user is redirected to the student or administrator space, and reported accounts cannot sign in.',
      'Contact requests that must not get lost → each message is stored in the database and also emailed to the administrators through the Brevo API.',
      'Avoiding duplicate orders for the guidance services → the system checks the database before registering an order and alerts the user if the service was already ordered.'
    ],
    result: 'Presented and defended at EST Oujda in April 2025. Features include favourites, profile management (photo, academic path, password), an orientation-services cart with order history, and an admin panel to manage admins, users and orders.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'WebSockets (Ratchet)', 'Bootstrap', 'GSAP'],
    images: [
      'img/projects/dut-plus-1.png',
      'img/projects/dut-plus-2.png',
      'img/projects/dut-plus-3.png',
      'img/projects/dut-plus-4.png',
      'img/projects/dut-plus-5.png'
    ],
    demo: '',
    note: ''
  },

  'docker-project': {
    title: 'Docker Project',
    type: 'Deployment / DevOps · Initiation internship',
    period: 'Jul 2024',
    summary: 'Deployment of an existing fullstack application cloned from GitHub (React frontend, Spring Boot backend, MySQL database). Each part is containerized with Docker, orchestrated with Docker Compose and exposed through an Nginx reverse proxy.',
    challenges: [
      'One image per service → a Dockerfile for the React frontend and a multi-stage Dockerfile for the Spring Boot backend (a Maven build stage, then a lightweight OpenJDK runtime image).',
      'Running frontend, backend and database together → a docker-compose file defining the services, a shared network, startup dependencies and a named volume that persists the MySQL data.',
      'A single entry point for the application → Nginx as a reverse proxy: requests to / go to the frontend and requests to /api/ go to the backend.',
      'Repeatable deployments → two PowerShell scripts: one clones the repository and builds and starts everything, the other updates the images and restarts the services.'
    ],
    result: 'The whole stack (frontend, backend, MySQL and Nginx) starts with a single docker-compose command and is served at http://localhost, where users can be added, edited and deleted.',
    stack: ['Docker', 'Docker Compose', 'Nginx', 'React', 'Spring Boot', 'MySQL', 'PowerShell', 'Linux'],
    images: [
      'img/projects/docker-project-1.png',
      'img/projects/docker-project-2.png',
      'img/projects/docker-project-3.png'
    ],
    demo: '',
    note: ''
  },

  'toubkal': {
    title: 'Toubkal',
    type: 'Fullstack web application · Team internship project',
    period: '',
    summary: 'An IT asset management platform built with Angular and Spring Boot, on a PostgreSQL database. It centralizes information about a company\'s IT equipment: Sophos conformity, Active Directory users and computers, and Windows OS and encryption status.',
    challenges: [
      'Displaying large lists of assets clearly → reusable data-table and page-header components, with filters and pagination on the Sophos conformity page.',
      'Working with live infrastructure data → Active Directory user and computer dashboards connected to the real API.',
      'A multilingual interface → internationalization with ngx-translate.',
      'Keeping the code reliable in a team → every frontend change went through code review, and TypeScript typing issues were fixed along the way.'
    ],
    result: '',
    stack: ['Angular', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'ngx-translate'],
    images: [
      'img/projects/toubkal-1.png',
      'img/projects/toubkal-2.png',
      'img/projects/toubkal-3.png'
    ],
    demo: '',
    note: ''
  },

  'support-requests': {
    title: 'Support Requests Management',
    type: 'Final year internship · NOVELIS',
    period: 'Apr 2025 — Jun 2025',
    summary: 'An internal web platform to manage support tickets. Employees submit requests (predefined or custom, with a type and a priority) and follow their status, while support agents process the requests assigned to them. Built during an 8-week internship, after two weeks of self-training on React and Spring Boot, using a Trello board and one Git branch per ticket merged through pull requests.',
    challenges: [
      'Role-based interfaces → employees consult only their own requests (read-only), while support agents see only the requests assigned to them and can change only the status.',
      'Finding a request quickly → a title search plus filters by priority, type and status, displayed as removable tags with a reset button.',
      'Tracking progress → five statuses (open, on hold, in progress, resolved, closed) updated from a side drawer, with a status-history table in the data model.',
      'Faster ticket creation → predefined requests grouped by type, with a confirmation dialog before the ticket is created.'
    ],
    result: 'Delivered and presented in June 2025. Notifications and comments were scoped as separate follow-up tickets.',
    stack: ['React', 'Material UI', 'Spring Boot', 'MySQL', 'REST API', 'Postman', 'Git & GitHub', 'Trello'],
    images: [
      'img/projects/support-requests-1.png',
      'img/projects/support-requests-2.png',
      'img/projects/support-requests-3.png',
      'img/projects/support-requests-4.png',
      'img/projects/support-requests-5.png'
    ],
    demo: '',
    note: 'The source code is in a private repository (internship project).'
  }
};

/* ── Éléments de la fenêtre ── */
const pModal     = document.getElementById('projectModal');
const pmScroll   = document.getElementById('pmScroll');
const pmGallery  = document.getElementById('pmGallery');
const pmMeta     = document.getElementById('pmMeta');
const pmTitle    = document.getElementById('pmTitle');
const pmSections = document.getElementById('pmSections');
const pmLinks    = document.getElementById('pmLinks');
const pmClose    = document.getElementById('pmClose');

let pmCurrent   = null;   // projet affiché
let pmImages    = [];     // captures du projet affiché
let pmIndex     = 0;      // capture affichée
let pmLastFocus = null;   // élément à refocaliser à la fermeture

/* Utilitaire : crée un élément (texte inséré en toute sécurité) */
function pmEl(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls)  n.className = cls;
  if (text) n.textContent = text;
  return n;
}

/* Ne garde que les images qui existent vraiment (un fichier absent est ignoré) */
function pmFilterImages(list) {
  return Promise.all(list.map(src => new Promise(resolve => {
    const probe = new Image();
    probe.onload  = () => resolve(src);
    probe.onerror = () => resolve(null);
    probe.src = src;
  }))).then(found => found.filter(Boolean));
}

/* ── Galerie de captures ── */
function pmNavBtn(cls, label, icon, handler) {
  const b = pmEl('button', 'pm-nav ' + cls);
  b.type = 'button';
  b.setAttribute('aria-label', label);
  b.innerHTML = '<i class="fas ' + icon + '"></i>';
  b.addEventListener('click', handler);
  return b;
}

function pmUpdateGallery() {
  const img = document.getElementById('pmImg');
  if (!img || !pmCurrent) return;
  img.src = pmImages[pmIndex];
  img.alt = pmCurrent.title + ' — screenshot ' + (pmIndex + 1);
  pmGallery.querySelectorAll('.pm-dot').forEach((d, i) => {
    d.classList.toggle('active', i === pmIndex);
  });
}

function pmStep(dir) {
  if (pmImages.length < 2) return;
  pmIndex = (pmIndex + dir + pmImages.length) % pmImages.length;
  pmUpdateGallery();
}

function pmRenderGallery(p, iconClass) {
  pmGallery.innerHTML = '';
  pmImages = Array.isArray(p.images) ? p.images : [];
  pmIndex  = 0;
  pmGallery.classList.toggle('is-banner', pmImages.length === 0);

  // Pas de capture : bannière avec l'icône du projet
  if (pmImages.length === 0) {
    const banner = pmEl('div', 'pm-banner');
    banner.appendChild(pmEl('i', iconClass || 'fas fa-code'));
    pmGallery.appendChild(banner);
    return;
  }

  const img = pmEl('img', 'pm-img');
  img.id = 'pmImg';
  pmGallery.appendChild(img);

  if (pmImages.length > 1) {
    pmGallery.appendChild(pmNavBtn('pm-prev', 'Previous screenshot', 'fa-chevron-left',  () => pmStep(-1)));
    pmGallery.appendChild(pmNavBtn('pm-next', 'Next screenshot',     'fa-chevron-right', () => pmStep(1)));

    const dots = pmEl('div', 'pm-dots');
    pmImages.forEach((_, i) => {
      const d = pmEl('button', 'pm-dot');
      d.type = 'button';
      d.setAttribute('aria-label', 'Screenshot ' + (i + 1));
      d.addEventListener('click', () => { pmIndex = i; pmUpdateGallery(); });
      dots.appendChild(d);
    });
    pmGallery.appendChild(dots);
  }
  pmUpdateGallery();
}

/* ── Contenu texte ── */
function pmAddSection(label, node) {
  const s = pmEl('div', 'pm-section');
  s.appendChild(pmEl('h4', 'pm-label', label));
  s.appendChild(node);
  pmSections.appendChild(s);
}

function pmRenderBody(p, card) {
  const meta = [p.type, p.period].filter(Boolean).join('  ·  ');
  pmMeta.textContent = meta;
  pmMeta.style.display = meta ? '' : 'none';
  pmTitle.textContent = p.title;

  pmSections.innerHTML = '';
  if (p.summary) pmAddSection(t('m.overview', 'Overview'), pmEl('p', 'pm-text', p.summary));

  if (p.challenges && p.challenges.length) {
    const ul = pmEl('ul', 'pm-list');
    p.challenges.forEach(c => ul.appendChild(pmEl('li', '', c)));
    pmAddSection(t('m.challenges', 'Challenges & solutions'), ul);
  }

  if (p.result) pmAddSection(t('m.result', 'Result'), pmEl('p', 'pm-text', p.result));

  if (p.stack && p.stack.length) {
    const wrap = pmEl('div', 'pm-tags');
    p.stack.forEach(s => wrap.appendChild(pmEl('span', 'tag', s)));
    pmAddSection(t('m.stack', 'Tech stack'), wrap);
  }

  // Liens : GitHub (lu depuis la carte), Live Demo (si renseigné) et note
  pmLinks.innerHTML = '';
  const gh = card.querySelector('a.project-link');
  if (gh) {
    const a = pmEl('a', 'btn-primary');
    a.href = gh.href; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = '<i class="fab fa-github"></i> ' + t('m.github', 'View on GitHub');
    pmLinks.appendChild(a);
  }
  if (p.demo) {
    const a = pmEl('a', 'btn-outline');
    a.href = p.demo; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = '<i class="fas fa-arrow-up-right-from-square"></i> ' + t('m.demo', 'Live Demo');
    pmLinks.appendChild(a);
  }
  if (p.note) {
    const n = pmEl('p', 'pm-note');
    n.appendChild(pmEl('i', 'fas fa-lock'));
    n.appendChild(document.createTextNode(' ' + p.note));
    pmLinks.appendChild(n);
  }
}

/* ── Ouvrir / fermer ── */
async function openProject(id, card) {
  const base = PROJECTS[id];
  if (!base) return;

  // Textes français s'ils existent (langue FR), sinon l'anglais d'origine
  const tr = (PROJECT_TRANSLATIONS[currentLang] && PROJECT_TRANSLATIONS[currentLang][id]) || {};

  const images = await pmFilterImages(Array.isArray(base.images) ? base.images : []);
  pmCurrent   = Object.assign({}, base, tr, { images: images });
  pmLastFocus = card.querySelector('.project-more') || card;

  const iconEl = card.querySelector('.project-icon i');
  pmRenderGallery(pmCurrent, iconEl ? iconEl.className : '');
  pmRenderBody(pmCurrent, card);

  pmScroll.scrollTop = 0;
  pModal.classList.add('open');
  pModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  pmClose.focus();
}

function closeProject() {
  pModal.classList.remove('open');
  pModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (pmLastFocus) pmLastFocus.focus();
}

pmClose.addEventListener('click', closeProject);

// Clic sur le fond sombre = fermer
pModal.addEventListener('click', e => {
  if (e.target === pModal) closeProject();
});

// Clavier : Échap, flèches (captures) et Tab (reste dans la fenêtre)
document.addEventListener('keydown', e => {
  if (!pModal.classList.contains('open')) return;

  if (e.key === 'Escape')     { closeProject(); return; }
  if (e.key === 'ArrowLeft')  pmStep(-1);
  if (e.key === 'ArrowRight') pmStep(1);

  if (e.key === 'Tab') {
    const focusables = pModal.querySelectorAll('a[href], button:not([disabled])');
    if (!focusables.length) return;
    const first = focusables[0];
    const last  = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }
});

/* ── Cartes projets : un clic (hors liens) ouvre la fenêtre ── */
document.querySelectorAll('.project-card[data-project]').forEach(card => {
  const id = card.dataset.project;
  if (!PROJECTS[id]) return;

  card.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    openProject(id, card);
  });
});

/* ═══════════════════════════════════════════════════════════
   LANGUE INITIALE
   Choix mémorisé, sinon langue du navigateur (fr), sinon anglais.
   Pour toujours démarrer en anglais, remplacez la ligne « const initial »
   par :   const initial = saved || 'en';
   ═══════════════════════════════════════════════════════════ */
(function initLang() {
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* ignore */ }
  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
  const initial = saved || (browser === 'fr' ? 'fr' : 'en');
  setLang(initial, false);
})();