(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const root = document.documentElement;
const reduce = root.classList.contains('reduce');

/* ---------- Données ---------- */
const MAIL = { main: ['bredoukouassiadjouakouasolange', 'gmail.com'], alt: ['bredou926', 'gmail.com'] };
const mail = k => MAIL[k].join('@');
const WORDS = ['la cybersécurité', 'le développement web et mobile', 'l’intelligence artificielle', 'l’innovation utile'];
const MARQUEE = ['Cybersécurité', 'Développement', 'Intelligence artificielle', 'Innovation', 'Leadership', 'Design'];

const SKILLS = [
  { icon: 'shield', name: 'Réseaux & cybersécurité', detail: 'TCP/IP, Cisco Packet Tracer, initiation TryHackMe. Certifiée Analyste Junior en Cybersécurité (Force N).' },
  { icon: 'code', name: 'Développement web', detail: 'HTML, CSS, JavaScript, Tailwind CSS, bases de React. Sites livrés à de vrais clients, déployés sur Netlify.' },
  { icon: 'phone', name: 'Développement mobile', detail: 'Kotlin, XML et Android Studio : AgriSanté, application développée seule.' },
  { icon: 'palette', name: 'UI/UX Design', detail: 'Maquettes Figma : AgriSanté et Love Alarm. Conception centrée sur l’utilisateur.' },
  { icon: 'bot', name: 'Intelligence artificielle', detail: 'Prototype Digital Eye IA, usages responsables des outils d’IA, formation Easter Tech Camp.' },
  { icon: 'users', name: 'Leadership & transmission', detail: 'Présidente de MiCI, RSI Girls, mentorat en robotique, masterclass LinkedIn.' }
];

const PROJECTS = [
  { cat: 'Application mobile · Agritech', title: 'AgriSanté', badge: '3e PLACE · PITCH GENIE', img: 'agrisante-figma', contain: true,
    desc: 'Application Android de diagnostic des maladies des plantes pour les productrices maraîchères : photographier une feuille, obtenir un diagnostic et des conseils. Développée seule ; maquettes réalisées sur Figma.',
    tags: ['Kotlin', 'XML', 'Android Studio', 'Figma'], links: [] },
  { cat: 'Prototype · Intelligence artificielle', title: 'Digital Eye IA', badge: 'PROTOTYPE', img: 'digital-eye',
    desc: 'Prototype de plateforme d’IA pour la détection précoce des maladies et des infestations sur les palmiers à huile, conçu pour PALMCI au Design Sprint Universitaire. Les chiffres affichés sont illustratifs.',
    tags: ['IA', 'Dashboard', 'Prototype'], links: [{ label: 'Voir le prototype', href: 'https://digitaleyeia.netlify.app/' }] },
  { cat: 'E-commerce · Client réel', title: 'Amyra Shop', img: 'amyra-shop',
    desc: 'Boutique en ligne de vêtements et d’accessoires pour hommes et femmes, avec commande via WhatsApp et paiement à la livraison partout en Côte d’Ivoire.',
    tags: ['HTML', 'CSS', 'JavaScript', 'WhatsApp'], links: [{ label: 'Voir le site', href: 'https://amyrashop.netlify.app/' }] },
  { cat: 'Marketplace · Client réel', title: 'BétailCI', img: 'betailci',
    desc: 'Plateforme de présentation et de vente de bétail à Abidjan et à l’intérieur du pays : catalogue des animaux, tarifs et commande via WhatsApp.',
    tags: ['HTML', 'CSS', 'JavaScript', 'WhatsApp'], links: [{ label: 'Voir le site', href: 'https://betailci.netlify.app/' }] },
  { cat: 'Site vitrine · Client réel', title: 'Ramé Plus VIP', img: 'rame-plus',
    desc: 'Site vitrine d’un bar-lounge VIP : présentation des salons, calendrier des événements et réservation directe par WhatsApp.',
    tags: ['HTML', 'CSS', 'JavaScript', 'WhatsApp'], links: [{ label: 'Voir le site', href: 'https://rameplusbarvip.netlify.app/' }] },
  { cat: 'Site institutionnel · Client réel', title: 'EconoHealth', img: 'econo-health',
    desc: 'Site d’un cabinet international indépendant spécialisé en économie de la santé : évaluation d’impact, data science, innovation numérique et politiques publiques. Publié sur un nom de domaine dédié.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'], links: [{ label: 'Voir le site', href: 'https://www.econo-health.com' }] },
  { cat: 'Événement · Site officiel', title: 'Miss Informatique CI', img: 'mici',
    desc: 'Site officiel du concours Miss Informatique Côte d’Ivoire, dont je suis la fondatrice et la présidente : candidatures, vote, catalogue, équipe et version bilingue FR/EN.',
    tags: ['HTML', 'CSS', 'JavaScript', 'FR / EN'], links: [{ label: 'Voir le site', href: 'https://missinformatiquesci.netlify.app/' }] },
  { cat: 'Maquette · UI/UX', title: 'Love Alarm', badge: 'MAQUETTE', img: 'love-alarm', contain: true,
    desc: 'Maquette Figma d’une application mobile : écran de démarrage, connexion, accueil avec alarme et profil utilisateur.',
    tags: ['Figma', 'UI/UX', 'Mobile'], links: [] },
  { cat: 'Formation · Services numériques', title: 'Aris Labs', img: 'aris-logo', contain: true,
    desc: 'Marque de formations et de services numériques : IA, développement web et mobile, LinkedIn, création de visuels et rédaction de cahiers des charges.',
    tags: ['Formation', 'IA', 'LinkedIn', 'Services'], links: [{ label: 'Voir les offres', gallery: ['aris-prestations', 'aris-formations'] }, { label: 'TikTok', href: 'https://www.tiktok.com/@aris_labs145' }] }
];

const CERTS = [
  { icon: 'shield', year: '2026', title: 'Analyste Junior en Cybersécurité', by: 'Programme Force N', star: true },
  { icon: 'award', year: '2026', title: 'Fellowship WICE', by: 'Women In Cybersecurity Education · Cyber 221', star: true },
  { icon: 'award', year: '2026', title: '3e place · compétition de pitch GENIE', by: 'DigiFemmes Côte d’Ivoire · KOICA · GGGI · cohorte 2 (18 mai – 20 août 2026)', star: true },
  { icon: 'cpu', year: '2026', title: 'Modélisation 3D, programmation et robotique', by: 'Andrew Young Center · 13 avril – 3 juillet 2026' },
  { icon: 'cpu', year: '2026', title: 'Robotique éducative, première cohorte', by: 'Tech4Girls · DynExcAfrica' },
  { icon: 'users', year: '2026', title: 'Formateur et encadreur · Championnat national de robotique', by: 'DynExcAfrica · 3e édition · certificat du 10 juin 2026' },
  { icon: 'shield', year: '2025', title: 'Introduction à la cybersécurité', by: 'Cybrary IT Academy' },
  { icon: 'bot', year: '2026', title: 'Easter Tech Camp', by: 'Introduction à l’IA et à l’analyse de données' },
  { icon: 'code', year: '2025', title: 'Développeur Full Stack · orientation entrepreneuriale', by: 'DigiFemmes Academy · 27 janvier – 28 mars 2025' },
  { icon: 'users', year: '2025', title: 'MTN Skills Academy · Parcours Étudiant', by: 'Recherche d’emploi et insertion professionnelle · DigiFemmes × MTN · 8 août – 30 septembre 2025' }
];

const TOOLS = [
  { n: 'HTML5', i: 'html5' }, { n: 'CSS3', i: 'css3' }, { n: 'JavaScript', i: 'javascript' }, { n: 'Tailwind CSS', i: 'tailwind' },
  { n: 'React', i: 'react', s: 'bases' }, { n: 'Kotlin', i: 'kotlin' }, { n: 'Figma', i: 'figma' }, { n: 'GitHub', i: 'github' }
];
const TOOLS_MORE = 'Aussi : XML · Android Studio · Git · Cisco Packet Tracer · Netlify · TryHackMe (initiation)';
const GALLERY = {
  'cert-force-n': 'Analyste Junior en Cybersécurité · Force N',
  'cert-genie': '3e place · compétition de pitch · programme GENIE',
  'cert-tech4girls': 'Tech4Girls · DynExcAfrica · 1er avril 2026',
  'cert-robotique': 'Championnat national de robotique · DynExcAfrica · 10 juin 2026',
  'cert-digifemmes-academy': 'Développeur Full Stack · DigiFemmes Academy · 2025',
  'cert-mtn': 'MTN Skills Academy · DigiFemmes · 2025',
  'aris-prestations': 'Prestations et services · Aris Labs',
  'aris-formations': 'Formations numériques · Aris Labs'
};

const DECK = [
  { title: 'Amyra Shop', cat: 'E-commerce', img: 'amyra-shop', href: 'https://amyrashop.netlify.app/' },
  { title: 'BétailCI', cat: 'Marketplace', img: 'betailci', href: 'https://betailci.netlify.app/' },
  { title: 'Ramé Plus VIP', cat: 'Site vitrine', img: 'rame-plus', href: 'https://rameplusbarvip.netlify.app/' },
  { title: 'EconoHealth', cat: 'Site institutionnel', img: 'econo-health', href: 'https://www.econo-health.com' },
  { title: 'Digital Eye IA', cat: 'Prototype IA', img: 'digital-eye', href: 'https://digitaleyeia.netlify.app/' },
  { title: 'Miss Informatique CI', cat: 'Événement', img: 'mici', href: 'https://missinformatiquesci.netlify.app/' },
  { title: 'AgriSanté', cat: 'Application mobile', img: 'agrisante-figma', contain: true, href: '#projects' }
];

const CHIPS = ['Tech’Elles · 23 janvier 2026', 'Forum 10 000 Codeurs', 'Ivoire Tech Forum', 'Design Sprint Universitaire', 'Focus group Green', 'Séminaire du RERSI', 'Programme GENIE'];

/* ---------- Vitrine photos du parcours ---------- */
const TIKTOK_MICI = 'https://www.tiktok.com/@miciofficielci';
const TIKTOK_RSI = 'https://www.tiktok.com/@rersi.uvci.ci';
// [fichier dans assets/img, description, lien facultatif]
const SHOWCASE = [
  ['show-mici-2', 'Les lauréates de Miss Informatique 2026', TIKTOK_MICI],
  ['show-rsi', 'Séminaire des membres du bureau du RERSI', TIKTOK_RSI],
  ['show-robotique', 'Les Innovatrices au championnat national de robotique'],
  ['show-mici-1', 'Prise de parole à Miss Informatique', TIKTOK_MICI],
  ['show-kali', 'Ordinateur sous Kali Linux']
];

function initShowcase() {
  const box = document.getElementById('showcase');
  if (!box) return;
  const link = (cls, label, url) => {
    const a = h('a', cls, label); a.href = url;
    if (url[0] !== '#') { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    return a;
  };

  const info = h('div', 'show-info'), stats = h('div', 'show-stats');
  [['60+', 'participants à la masterclass'], ['2e', 'place en robotique']].forEach(([n, t]) => {
    const s = h('div'); s.append(h('strong', null, n), h('span', null, t)); stats.append(s);
  });
  const follow = h('div', 'show-follow');
  follow.append(h('span', null, 'SUIVRE'), link('show-pill', 'TikTok MICI', TIKTOK_MICI), link('show-pill', 'TikTok RERSI', TIKTOK_RSI));
  info.append(stats, follow, link('show-cta', 'Me contacter  ↗', '#contact'));

  const view = h('div', 'show-view'), track = h('div', 'show-track');
  [...SHOWCASE, ...SHOWCASE, ...SHOWCASE, ...SHOWCASE].forEach(([file, alt, url], i) => {
    const card = url ? link('show-card', '', url) : h('div', 'show-card');
    const copy = i >= SHOWCASE.length;
    const im = document.createElement('img');
    im.src = 'assets/img/' + file + '.webp'; im.alt = copy ? '' : alt; im.draggable = false;
    card.draggable = false; card.append(im);
    if (url) card.append(h('span', 'show-arrow', '↗'));
    if (copy) { card.setAttribute('aria-hidden', 'true'); if (url) card.tabIndex = -1; }
    track.append(card);
  });
  view.append(track);

  const stage = h('div', 'show-stage'), pause = h('button', 'show-pause');
  pause.type = 'button';
  stage.append(view, pause);
  box.append(info, stage);

  const bubble = h('div', 'show-cursor'); bubble.setAttribute('aria-hidden', 'true');
  document.body.append(bubble);

  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let x = 0, last = 0, over = false, focus = false, down = null, dragged = false;
  const label = () => {
    pause.textContent = paused ? '▶' : '❚❚';
    pause.setAttribute('aria-label', paused ? 'Relancer le défilement' : 'Mettre en pause');
  };
  label();
  pause.addEventListener('click', () => { paused = !paused; label(); });

  const move = () => {
    const half = track.scrollWidth / 2;
    if (half) x = ((x % half) - half) % half;
    track.style.transform = 'translate3d(' + x + 'px,0,0)';
  };
  const tick = t => {
    const dt = Math.min((t - last) / 1000, 0.05); last = t;
    if (!paused && !down && !focus) { x -= (over ? 15 : 45) * dt; move(); }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  view.addEventListener('focusin', e => {
    if (!e.target.matches(':focus-visible')) return;
    focus = true; x = -e.target.offsetLeft + 20; move();
  });
  view.addEventListener('focusout', () => { focus = false; });
  view.addEventListener('pointerdown', e => { down = { px: e.clientX, x }; dragged = false; });
  view.addEventListener('pointermove', e => {
    if (down) {
      const d = e.clientX - down.px;
      if (!dragged && Math.abs(d) > 6) { dragged = true; view.setPointerCapture(e.pointerId); }
      if (dragged) { x = down.x + d; move(); }
    }
    if (e.pointerType !== 'mouse') return;
    over = true;
    const card = e.target.closest('.show-card');
    bubble.textContent = dragged && down ? 'GLISSER' : (card && card.href ? 'VOIR' : 'GLISSER');
    bubble.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
    bubble.classList.add('on'); document.documentElement.classList.add('on-showcase');
  });
  const end = () => { down = null; };
  view.addEventListener('pointerup', end);
  view.addEventListener('pointercancel', end);
  view.addEventListener('pointerleave', () => {
    over = false; down = null;
    bubble.classList.remove('on'); document.documentElement.classList.remove('on-showcase');
  });
  view.addEventListener('click', e => { if (dragged) { e.preventDefault(); dragged = false; } }, true);
}

const JOURNEY = [
  { date: 'FORMATION ACTUELLE', title: 'Licence 3 — Réseaux & Sécurité Informatique', text: 'Université Virtuelle de Côte d’Ivoire (UVCI). Licence 1 et 2 suivies de 2024 à 2026.' },
  { date: '2026', title: 'Fondatrice et présidente — Miss Informatique Côte d’Ivoire', text: 'Initiation et coordination d’un concours national valorisant les talents féminins dans le numérique, avec un bureau de six personnes : organisation, partenariats et communication.', logo: 'mici-logo', alt: 'Logo Miss Informatique' },
  { date: '2026–2027', title: 'Responsable des activités — RSI Girls (RERSI)', text: 'Programme de formation, de mentorat et de leadership pour les étudiantes en Réseaux et Sécurité Informatique.' },
  { date: '2026', title: 'Mentore en robotique — Championnat national de robotique', text: 'Accompagnement de lycéennes du Lycée Moderne 1 d’Abobo. L’équipe accompagnée lors de la 3e édition a obtenu la 2e place.' },
  { date: 'OCTOBRE 2026', title: 'Animatrice — Masterclass LinkedIn pour les étudiants en RSI', text: 'Session en ligne organisée avec COMI-TECH et le RERSI, plus de 60 participants.' }
];

const ICONS = {
  'arrow-ur': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>', 'arrow-down': '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  'menu': '<path d="M4 6h16M4 12h16M4 18h16"/>', 'x': '<path d="M18 6 6 18M6 6l12 12"/>',
  'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  'linkedin': '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
  'play': '<path d="M6 4v16l14-8z"/>',
  'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  'code': '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
  'phone': '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  'bot': '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',
  'palette': '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/>',
  'cpu': '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
  'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  'sparkles': '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0L14.06 8.5a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/>',
  'award': '<path d="m15.48 12.89 1.51 8.53a.5.5 0 0 1-.81.47l-3.58-2.69a1 1 0 0 0-1.2 0l-3.59 2.69a.5.5 0 0 1-.81-.47l1.51-8.53"/><circle cx="12" cy="8" r="6"/>',
  'external': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  'image': '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',
  'copy': '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>', 'chevron-up': '<path d="m18 15-6-6-6 6"/>',
  'chev-l': '<path d="m15 18-6-6 6-6"/>', 'chev-r': '<path d="m9 18 6-6-6-6"/>',
  'send': '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>'
};
const svgIcon = (n, s = 16) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const setIcon = (el, n, s) => { el.innerHTML = svgIcon(n, s); };
function h(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function iconEl(n, s) { const sp = h('span', 'icon'); setIcon(sp, n, s); return sp; }

/* ---------- Construction du contenu (textContent uniquement) ---------- */
function buildContent() {
  $$('.icon[data-icon]').forEach(el => setIcon(el, el.dataset.icon, +el.dataset.size || 16));

  const sg = $('#skillsGrid');
  SKILLS.forEach((s, i) => {
    const c = h('article', 'skill-card spot');
    const ic = h('div', 'skill-icon'); setIcon(ic, s.icon, 21);
    c.append(ic, h('h3', null, s.name), h('p', null, s.detail), h('span', 'card-number', '0' + (i + 1)));
    sg.append(c);
  });

  const tr = $('#projectsTrack');
  PROJECTS.forEach((p, i) => {
    const c = h('article', 'project-card spot');
    const top = h('div', 'project-top'); top.append(h('span', null, String(i + 1).padStart(2, '0') + ' / ' + String(PROJECTS.length).padStart(2, '0')));
    const media = h('div', 'project-media' + (p.contain ? ' contain' : ''));
    const img = document.createElement('img'); img.src = 'assets/img/' + p.img + '.webp'; img.alt = 'Aperçu du projet ' + p.title; img.loading = 'lazy'; img.decoding = 'async';
    media.append(img); if (p.badge) media.append(h('span', 'project-badge', p.badge));
    const body = h('div', 'project-content');
    body.append(h('span', 'project-category', p.cat), h('h3', null, p.title), h('p', null, p.desc));
    const tags = h('div', 'tags'); p.tags.forEach(t => tags.append(h('span', null, t))); body.append(tags);
    const links = h('div', 'project-links');
    p.links.forEach(l => {
      if (l.href) { const a = h('a', 'project-link'); a.href = l.href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.append(document.createTextNode(l.label + ' '), iconEl('external', 14)); links.append(a); }
      else { const b = h('button', 'project-link'); b.type = 'button'; b.dataset.gallery = l.gallery.join(','); b.append(document.createTextNode(l.label + ' '), iconEl('image', 14)); links.append(b); }
    });
    body.append(links); c.append(top, media, body); tr.append(c);
  });

  const cg = $('#certsGrid');
  CERTS.forEach(c => {
    const a = h('article', 'cert-card spot' + (c.star ? ' star' : ''));
    const top = h('div', 'cert-top'); top.append(iconEl(c.icon, 22), h('span', 'cert-year', c.year));
    a.append(top, h('h3', null, c.title), h('p', null, c.by)); cg.append(a);
  });
  const tg = $('#toolsGrid');
  TOOLS.forEach(t => {
    const d = h('div', 'tool'); const ic = h('span', 'tool-ico'); const im = document.createElement('img');
    im.src = 'assets/img/ico-' + t.i + '.webp'; im.alt = ''; im.width = 160; im.height = 160; im.loading = 'lazy'; ic.append(im);
    const nm = h('span', 'tool-name', t.n); if (t.s) nm.append(h('small', null, t.s)); d.append(ic, nm); tg.append(d);
  });
  $('#toolsMore').textContent = TOOLS_MORE;
  const ch = $('#chips'); CHIPS.forEach(t => ch.append(h('span', null, t)));

  initShowcase();
  const tl = $('#timeline');
  JOURNEY.forEach(j => {
    const it = h('div', 'timeline-item' + (j.logo ? '' : ' no-logo'));
    it.append(h('span', 'timeline-dot'));
    if (j.logo) { const lg = h('div', 'timeline-logo'); const im = document.createElement('img'); im.src = 'assets/img/' + j.logo + '.webp'; im.alt = j.alt; im.loading = 'lazy'; lg.append(im); it.append(lg); }
    const d = h('div'); d.append(h('span', 'timeline-date', j.date), h('h3', null, j.title), h('p', null, j.text));
    it.append(d); tl.append(it);
  });

  const mq = $('#marquee');
  [...MARQUEE, ...MARQUEE].forEach(w => { const s = h('span', null, w); s.append(h('b', null, '✳')); mq.append(s); });

  setIcon($('#menuBtn'), 'menu', 22); setIcon($('#toTop'), 'chevron-up', 20);
  setIcon($('#assistantClose'), 'x', 18); setIcon($('#lightboxClose'), 'x', 20); setIcon($('#assistantForm button'), 'send', 17);

  $$('[data-copy]').forEach(b => { b.dataset.addr = mail(b.dataset.copy); b.textContent = ''; b.append(document.createTextNode(b.dataset.addr + ' '), iconEl('copy', 15)); });
  const wa = $('[data-wa]');
  if (wa) wa.href = 'https://wa.me/' + ['225', '0708210068'].join('') + '?text=' + encodeURIComponent('Bonjour Solange, je vous contacte depuis votre portfolio.');
  const mb = $('[data-mail]'); if (mb) mb.href = 'mailto:' + mail(mb.dataset.mail);
}

/* ---------- Vitrine 3D des projets (hero) ---------- */
function initDeck() {
  const deck = $('#deck'); if (!deck) return;
  const col = $('.deck-column'), n = DECK.length; let cur = 0, timer = null;
  setIcon($('#deckPrev'), 'chev-l', 18); setIcon($('#deckNext'), 'chev-r', 18);
  const cards = DECK.map((d, i) => {
    const c = h('div', 'deck-card'); c.setAttribute('role', 'group'); c.setAttribute('aria-label', d.title);
    const bar = h('div', 'deck-bar'); bar.append(h('i'), h('i'), h('i'));
    let host = 'portfolio'; try { host = d.href.startsWith('http') ? new URL(d.href).host : 'agrisante · maquettes Figma'; } catch (e) { /* ignore */ }
    bar.append(h('span', null, host));
    const shot = h('div', 'deck-shot' + (d.contain ? ' contain' : '')); const im = document.createElement('img');
    im.src = 'assets/img/' + d.img + '.webp'; im.alt = 'Aperçu de ' + d.title; im.decoding = 'async'; if (i > 1) im.loading = 'lazy'; shot.append(im);
    c.append(bar, shot);
    c.addEventListener('click', () => { if (c.dataset.pos !== '0') return go(i); open(d); });
    deck.append(c); return c;
  });
  const dotsBox = $('#deckDots'), dots = DECK.map((d, i) => { const b = h('button'); b.type = 'button'; b.setAttribute('aria-label', 'Voir ' + d.title); b.addEventListener('click', () => go(i)); dotsBox.append(b); return b; });
  function open(d) { if (d.href.startsWith('http')) window.open(d.href, '_blank', 'noopener,noreferrer'); else location.hash = d.href; }
  function render() {
    cards.forEach((c, i) => { const p = (i - cur + n) % n; c.dataset.pos = p <= 2 ? String(p) : (p === n - 1 ? 'out' : 'hidden'); c.setAttribute('aria-hidden', p === 0 ? 'false' : 'true'); });
    dots.forEach((b, i) => b.classList.toggle('on', i === cur));
    const d = DECK[cur], a = $('#deckLink'); $('#deckCat').textContent = d.cat; $('#deckTitle').textContent = d.title;
    if (d.href.startsWith('http')) { a.href = d.href; a.target = '_blank'; a.firstChild.textContent = 'Voir le site '; } else { a.href = d.href; a.removeAttribute('target'); a.firstChild.textContent = 'Voir le projet '; }
  }
  function go(i) { cur = (i + n) % n; render(); restart(); }
  function restart() { clearInterval(timer); if (!reduce) timer = setInterval(() => { if (!document.hidden) go(cur + 1); }, 4200); }
  $('#deckPrev').addEventListener('click', () => go(cur - 1)); $('#deckNext').addEventListener('click', () => go(cur + 1));
  col.addEventListener('pointerenter', () => clearInterval(timer)); col.addEventListener('pointerleave', () => { restart(); deck.style.setProperty('--rx', '0deg'); deck.style.setProperty('--ry', '0deg'); });
  col.addEventListener('pointermove', e => { if (reduce) return; const r = deck.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height; deck.style.setProperty('--rx', ((0.5 - py) * 10).toFixed(2) + 'deg'); deck.style.setProperty('--ry', ((px - 0.5) * 14).toFixed(2) + 'deg'); });
  let sx = null; deck.addEventListener('pointerdown', e => { sx = e.clientX; }); window.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); });
  render(); restart();
}

/* ---------- Interactions simples ---------- */
function bindUI() {
  const nav = $('#nav'), btn = $('#menuBtn');
  btn.addEventListener('click', () => { const o = nav.classList.toggle('nav-open'); btn.setAttribute('aria-expanded', String(o)); setIcon(btn, o ? 'x' : 'menu', 22); });
  $$('a', nav).forEach(a => a.addEventListener('click', () => { nav.classList.remove('nav-open'); btn.setAttribute('aria-expanded', 'false'); setIcon(btn, 'menu', 22); }));

  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const t = b.dataset.addr;
    try { await navigator.clipboard.writeText(t); } catch { const ta = document.createElement('textarea'); ta.value = t; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    b.textContent = ''; b.append(document.createTextNode('Copié '), iconEl('check', 15));
    setTimeout(() => { b.textContent = ''; b.append(document.createTextNode(t + ' '), iconEl('copy', 15)); }, 1800);
  }));

  // Spotlight au survol
  $$('.spot,.tilt').forEach(el => el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect(); el.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); el.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
  }));

  // Inclinaison 3D du portrait
  const pf = $('.portrait-frame');
  if (pf && !reduce) {
    pf.addEventListener('pointermove', e => { const r = pf.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height; pf.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 16}deg) rotateY(${(px - 0.5) * 16}deg)`; });
    pf.addEventListener('pointerleave', () => { pf.style.transform = ''; });
  }

  // Lightbox
  const lb = $('#lightbox'), lbBody = $('#lightboxBody'); let lastFocus = null;
  const closeLb = () => { lb.hidden = true; lbBody.textContent = ''; if (lastFocus) lastFocus.focus(); };
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-gallery]'); if (!g) return;
    lastFocus = g; lbBody.textContent = '';
    g.dataset.gallery.split(',').forEach(n => {
      if (!GALLERY[n]) return;
      const fg = document.createElement('figure'), im = document.createElement('img');
      im.src = 'assets/img/' + n + '.webp'; im.alt = GALLERY[n]; im.loading = 'lazy';
      fg.append(im, h('figcaption', null, GALLERY[n])); lbBody.append(fg);
    });
    lb.hidden = false; $('#lightboxClose').focus();
  });
  $('#lightboxClose').addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!lb.hidden) closeLb(); closeAssistant(); } });
}

/* ---------- Machine à écrire ---------- */
function typewriter() {
  const el = $('#typed'); if (!el) return;
  if (reduce) { el.textContent = WORDS[0]; return; }
  let wi = 0, txt = '', del = false;
  (function tick() {
    const w = WORDS[wi % WORDS.length]; const done = !del && txt === w; const delay = done ? 1500 : del ? 35 : 80;
    if (done) del = true; else if (del) { if (txt === '') { del = false; wi++; } else txt = w.slice(0, txt.length - 1); } else txt = w.slice(0, txt.length + 1);
    el.textContent = txt; setTimeout(tick, delay);
  })();
}

/* ---------- Animations GSAP ---------- */
function animate() {
  const g = window.gsap, ST = window.ScrollTrigger;
  g.registerPlugin(ST);
  ST.config({ ignoreMobileResize: true });

  // Intro (loader puis hero)
  const loader = $('#loader'), count = $('#loaderCount'), bar = $('#loaderBar');
  g.set('.line-inner', { yPercent: 110, visibility: 'visible' });
  const intro = () => {
    const tl = g.timeline({ defaults: { ease: 'power4.out' } });
    tl.to('.line-inner', { yPercent: 0, duration: 1.1, stagger: 0.12 })
      .fromTo('.hero-in', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, '-=0.7')
      .fromTo('.hero-portrait', { opacity: 0, scale: 0.92, rotate: 2 }, { opacity: 1, scale: 1, rotate: 0, duration: 1.2 }, '-=1.1');
    typewriter();
  };
  // Logo animé : code qui se dessine, lettres, cadenas qui se verrouille
  const word = $('#loaderWord'), wtxt = word.textContent; word.textContent = '';
  Array.from(wtxt).forEach(ch => { const sp = document.createElement('span'); sp.textContent = ch; word.append(sp); });
  g.set('#loaderWord span', { opacity: 0, y: 34 });
  g.set('#loaderShackle', { y: -5, rotation: -16, svgOrigin: '16 11' });
  const lt = g.timeline({ onComplete: () => { loader.remove(); } });
  const c = { v: 0 };
  lt.to('.loader-code path', { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 0)
    .to('#loaderWord span', { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: 'back.out(2)' }, 0.2)
    .fromTo('.loader-lock', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, transformOrigin: '50% 50%' }, 0.8)
    .to('#loaderShackle', { y: 0, rotation: 0, duration: 0.55, ease: 'bounce.out' }, 1.1)
    .to('.loader-lock', { scale: 1.18, duration: 0.14, yoyo: true, repeat: 1, transformOrigin: '50% 50%' }, 1.5)
    .to(bar, { scaleX: 1, duration: 1.5, ease: 'power2.inOut' }, 0)
    .to(c, { v: 100, duration: 1.5, ease: 'power2.inOut', onUpdate: () => { count.textContent = Math.round(c.v); } }, 0)
    .to('.loader-inner', { opacity: 0, y: -20, duration: 0.4 }, 1.85)
    .to(loader, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, 2.05)
    .add(intro, 2.35);

  // Progression + bouton haut
  const prog = $('#progress'), toTop = $('#toTop');
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  ST.create({ start: 0, end: 'max', onUpdate: s => { prog.style.transform = `scaleX(${s.progress})`; toTop.classList.toggle('show', window.scrollY > 700); } });

  // Bandeau défilant sensible à la vitesse du scroll
  const mq = g.to('#marquee', { xPercent: -50, duration: 30, ease: 'none', repeat: -1 });
  ST.create({ onUpdate: s => { const v = Math.min(Math.abs(s.getVelocity()) / 250, 7); mq.timeScale(1 + v); g.to(mq, { timeScale: 1, duration: 1.2, overwrite: true }); } });

  // Parallaxe des orbes
  $$('.hero-orb').forEach(o => g.to(o, { y: () => -300 * (+o.dataset.speed || 0.2), ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true } }));
  g.to('.deck-column', { y: -40, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true } });

  // Apparitions au scroll
  $$('.reveal').forEach(el => g.fromTo(el, { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: +el.dataset.delay || 0, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
  ['.skill-card', '.cert-card'].forEach(sel => ST.batch(sel, { start: 'top 92%', once: true, onEnter: b => g.fromTo(b, { opacity: 0, y: 60, rotateX: -10 }, { opacity: 1, y: 0, rotateX: 0, duration: 0.8, stagger: 0.09, ease: 'power3.out', overwrite: true }) }));

  // Icônes d'outils et réseaux : entrée animée au scroll
  ST.batch('.tool', { start: 'top 92%', once: true, onEnter: b => g.fromTo(b, { opacity: 0, y: 60, scale: 0.5, rotate: -14 }, { opacity: 1, y: 0, scale: 1, rotate: 0, duration: 0.9, stagger: 0.09, ease: 'back.out(1.8)', overwrite: true }) });
  ST.batch('.social-links a', { start: 'top 95%', once: true, onEnter: b => g.fromTo(b, { opacity: 0, y: 36, scale: 0.85 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.1, ease: 'back.out(1.6)', overwrite: true }) });

  // Compteurs
  $$('[data-count]').forEach(el => { const to = +el.dataset.count, o = { v: 0 }; ST.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => g.to(o, { v: to, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v); } }) }); });

  // Projets : défilement horizontal épinglé sur grand écran
  const pin = $('#projectsPin'), track = $('#projectsTrack'), vp = $('.h-viewport'), hp = $('#hProgress');
  const mm = g.matchMedia();
  mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    pin.classList.add('h-mode');
    const dist = () => Math.max(0, parseFloat(getComputedStyle(vp).paddingLeft) + track.scrollWidth - vp.clientWidth);
    g.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: pin, start: 'top top+=82', end: () => '+=' + dist(), pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true, onUpdate: s => { hp.style.transform = `scaleX(${s.progress})`; } } });
    return () => { pin.classList.remove('h-mode'); hp.style.transform = ''; };
  });
  mm.add('(max-width: 899px), (prefers-reduced-motion: reduce)', () => {
    $$('.project-card').forEach(el => g.fromTo(el, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
  });

  // Parcours : ligne qui se dessine + éléments qui glissent
  g.to('#timelineProgress', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#timeline', start: 'top 70%', end: 'bottom 70%', scrub: true } });
  $$('.timeline-item').forEach(el => g.fromTo(el, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }));

  // Menu actif
  ['home', 'about', 'skills', 'projects', 'certs', 'journey', 'contact'].forEach(id => ST.create({ trigger: '#' + id, start: 'top 55%', end: 'bottom 55%', onToggle: s => { if (s.isActive) $$('#nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id)); } }));

  // Boutons magnétiques
  $$('[data-magnetic]').forEach(b => { const qx = g.quickTo(b, 'x', { duration: 0.4, ease: 'power3' }), qy = g.quickTo(b, 'y', { duration: 0.4, ease: 'power3' }); b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); qx((e.clientX - r.left - r.width / 2) * 0.3); qy((e.clientY - r.top - r.height / 2) * 0.3); }); b.addEventListener('mouseleave', () => { qx(0); qy(0); }); });

  // Curseur 3D (cube qui tourne avec le mouvement) + halo + grille qui s'éclaire
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    root.classList.add('has-cursor');
    const c3 = $('#cursor3d'), cube = $('#cube'), ring = $('#cursorRing'), glow = $('#glow');
    const cx = g.quickTo(c3, 'x', { duration: 0.1 }), cy = g.quickTo(c3, 'y', { duration: 0.1 });
    const rx = g.quickTo(ring, 'x', { duration: 0.35, ease: 'power3' }), ry = g.quickTo(ring, 'y', { duration: 0.35, ease: 'power3' });
    const gx = g.quickTo(glow, 'x', { duration: 0.9, ease: 'power3' }), gy = g.quickTo(glow, 'y', { duration: 0.9, ease: 'power3' });
    let ax = -22, ay = 32, lx = 0, ly = 0, vx = 0, vy = 0;
    window.addEventListener('pointermove', e => {
      cx(e.clientX); cy(e.clientY); rx(e.clientX); ry(e.clientY); gx(e.clientX); gy(e.clientY);
      vx += (e.clientX - lx) * 0.5; vy += (e.clientY - ly) * 0.5; lx = e.clientX; ly = e.clientY;
      root.style.setProperty('--gx', e.clientX + 'px'); root.style.setProperty('--gy', e.clientY + 'px');
    });
    g.ticker.add(() => { ay += 0.5 + vx * 0.4; ax -= 0.3 + vy * 0.4; vx *= 0.86; vy *= 0.86; cube.style.transform = `rotateX(${ax}deg) rotateY(${ay}deg)`; });
    document.addEventListener('pointerover', e => { const on = !!e.target.closest('a,button,[data-magnetic],.project-card,.deck-card'); ring.classList.toggle('hover', on); c3.classList.toggle('hover', on); });
  }

  // Titres de sections : effet « décodage »
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/<>_';
  function scramble(el) { const fin = el.textContent; let f = 0; const id = setInterval(() => { f++; const k = Math.floor(fin.length * f / 22); el.textContent = fin.slice(0, k) + Array.from(fin.slice(k)).map(ch => (ch === ' ' || ch === '—' || ch === '·' ? ch : chars[Math.floor(Math.random() * chars.length)])).join(''); if (f >= 22) { el.textContent = fin; clearInterval(id); } }, 35); }
  $$('.section-kicker').forEach(el => ST.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => scramble(el) }));

  window.addEventListener('load', () => ST.refresh());
}

/* ---------- Assistant IA ---------- */
let closeAssistant = () => {};
async function initAssistant() {
  const box = $('#assistant'); if (!box) return;
  try { const r = await fetch('/api/assistant', { headers: { Accept: 'application/json' } }); if (!r.ok) return; const j = await r.json(); if (!j || j.enabled !== true) return; } catch { return; }
  box.hidden = false;
  const btn = $('#assistantBtn'), panel = $('#assistantPanel'), log = $('#assistantLog'), form = $('#assistantForm'), input = $('#assistantInput'), chips = $('#assistantChips');
  const history = []; let busy = false, last = 0;
  const add = (cls, text) => { const m = h('div', 'msg ' + cls, text); log.append(m); log.scrollTop = log.scrollHeight; return m; };
  const open = () => { panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); input.focus(); if (!log.childElementCount) add('bot', 'Bonjour ! Je suis l’assistant IA du portfolio de Solange. Posez-moi une question sur son parcours, ses projets ou ses compétences.'); };
  closeAssistant = () => { panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', () => (panel.hidden ? open() : closeAssistant()));
  $('#assistantClose').addEventListener('click', closeAssistant);
  ['Quels sont ses projets ?', 'Quelles certifications a-t-elle ?', 'Comment la contacter ?'].forEach(q => { const b = h('button', null, q); b.type = 'button'; b.addEventListener('click', () => send(q)); chips.append(b); });
  async function send(text) {
    text = (text || '').trim().slice(0, 300); if (!text || busy) return;
    if (Date.now() - last < 1500) return; last = Date.now(); busy = true; form.querySelector('button').disabled = true;
    add('me', text); input.value = ''; history.push({ role: 'user', content: text });
    const wait = add('bot', '…');
    try {
      const r = await fetch('/api/assistant', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history.slice(-6) }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || typeof j.reply !== 'string') throw new Error(j.error || 'erreur');
      wait.textContent = j.reply; history.push({ role: 'assistant', content: j.reply });
    } catch (e) { wait.className = 'msg err'; wait.textContent = 'Désolée, je ne peux pas répondre pour le moment. Vous pouvez écrire directement par e-mail.'; history.pop(); }
    busy = false; form.querySelector('button').disabled = false; log.scrollTop = log.scrollHeight;
  }
  form.addEventListener('submit', e => { e.preventDefault(); send(input.value); });
}

/* ---------- Démarrage ---------- */
buildContent();
initDeck();
bindUI();
if (reduce || !window.gsap || !window.ScrollTrigger) {
  root.classList.add('reduce');
  const l = $('#loader'); if (l) l.remove();
  typewriter();
} else {
  try { animate(); } catch (err) { root.classList.add('reduce'); const l = $('#loader'); if (l) l.remove(); typewriter(); }
}
initAssistant();
})();
