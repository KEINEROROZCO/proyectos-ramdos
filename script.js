const pageShell = document.getElementById('pageShell');
const loadingScreen = document.getElementById('loadingScreen');
const progressBar = document.getElementById('progressBar');
const topbar = document.getElementById('topbar');
const menuButton = document.getElementById('menuButton');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
const mobileLinks = document.querySelectorAll('.mobile-nav a');
const galleryFilters = document.getElementById('galleryFilters');
const galleryGrid = document.getElementById('galleryGrid');
const galleryTemplate = document.getElementById('galleryItemTemplate');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const quoteText = document.getElementById('quoteText');
const quoteSource = document.getElementById('quoteSource');
const nextQuoteButton = document.getElementById('nextQuote');
const toggleSoundButton = document.getElementById('toggleSound');
const ambientAudio = document.getElementById('ambientAudio');
const talentTabs = document.getElementById('talentTabs');
const talentDetail = document.getElementById('talentDetail');
const combatActions = document.getElementById('combatActions');
const combatVisual = document.getElementById('combatVisual');
const combatCopy = document.getElementById('combatCopy');
const constellationNodes = document.getElementById('constellationNodes');
const constellationDetail = document.getElementById('constellationDetail');
const weaponGrid = document.getElementById('weaponGrid');
const artifactGrid = document.getElementById('artifactGrid');
const teamGrid = document.getElementById('teamGrid');
const timelineShell = document.getElementById('timelineShell');
const heroParticles = document.getElementById('heroParticles');
const menuLinks = document.querySelectorAll('.nav-links a');
let currentQuoteIndex = 0;

const sections = document.querySelectorAll('section');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function animateLoading() {
  const steps = [20, 42, 64, 84, 100];
  steps.forEach((value, index) => {
    setTimeout(() => {
      progressBar.style.width = `${value}%`;
      if (value === 100) {
        setTimeout(() => {
          loadingScreen.style.opacity = '0';
          loadingScreen.style.pointerEvents = 'none';
          pageShell.setAttribute('aria-hidden', 'false');
          document.body.classList.add('is-loaded');
          setTimeout(() => loadingScreen.remove(), 600);
        }, prefersReducedMotion ? 120 : 400);
      }
    }, 200 * (index + 1));
  });
}

function handleScroll() {
  if (window.scrollY > 40) {
    topbar.classList.add('scrolled');
  } else {
    topbar.classList.remove('scrolled');
  }
}

function toggleMobileMenu() {
  const open = mobileMenu.classList.toggle('open');
  mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
  menuButton.setAttribute('aria-expanded', String(open));
}

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  mobileMenu.setAttribute('aria-hidden', 'true');
  menuButton.setAttribute('aria-expanded', 'false');
}

function buildTimeline() {
  const timelineItems = [
    { title: 'Origin', text: 'Un miembro enigmático del House of the Hearth, inscrito en los Fatui.', disclaimer: 'Información basada en lore disponible públicamente.' },
    { title: 'House of the Hearth', text: 'Aparece ligado a Fontaine y su maquinaria política.', disclaimer: 'Interpreted from canonical faction connections.' },
    { title: 'The Knave', text: 'Su alias revela una posición de confianza dentro de la jerarquía de los Harbingers.', disclaimer: 'Interpretación basada en su título y comportamiento narrativo.' },
    { title: 'Fatui Harbinger', text: 'Forma parte de los Fatui, una fuerza implacable en Teyvat.', disclaimer: 'Dato oficial: es un Harbinger de los Fatui.' },
    { title: 'Fontaine', text: 'Relacionada con los eventos y el estilo de esa región.', disclaimer: 'Información confirmada por narrativa del juego.' },
    { title: 'Current Story', text: 'Mantiene un papel reservado, envuelto en misterio y fuego.', disclaimer: 'Solamente interpretación para ambientación visual.' },
  ];

  timelineItems.forEach((entry) => {
    const step = document.createElement('article');
    step.className = 'timeline-step';
    step.innerHTML = `<h3>${entry.title}</h3><p>${entry.text}</p><p style="margin-top:1rem;color:var(--color-muted);font-size:.95rem;">${entry.disclaimer}</p>`;
    timelineShell.append(step);
  });
}

function buildTalents() {
  talentsData.forEach((talent, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'talent-button';
    button.textContent = talent.title;
    button.addEventListener('click', () => selectTalent(index));
    talentTabs.append(button);
  });
  selectTalent(0);
}

function selectTalent(index) {
  const buttons = talentTabs.querySelectorAll('button');
  buttons.forEach((button, idx) => button.classList.toggle('active', idx === index));
  const talent = talentsData[index];
  talentDetail.innerHTML = `<h3>${talent.title}</h3><p><strong>${talent.type}</strong></p><p>${talent.description}</p><p style="margin-top:1rem;color:var(--color-muted);font-size:.95rem;">${talent.note}</p>`;
}

function buildCombatPanel() {
  const combatItems = [
    { key: 'normal', label: 'NORMAL ATTACK', description: 'Visualiza un ataque rápido y letal.', visual: 'Normal attack energy.' },
    { key: 'skill', label: 'ELEMENTAL SKILL', description: 'Activa una técnica Pyro que domina el terreno.', visual: 'Flare effect and shadows.' },
    { key: 'burst', label: 'ELEMENTAL BURST', description: 'Desata un estallido ardiente con presencia cinematográfica.', visual: 'Surge of crimson flame.' },
  ];

  combatItems.forEach((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'combat-option';
    button.textContent = item.label;
    button.addEventListener('click', () => selectCombat(index, item));
    combatActions.append(button);
  });
  selectCombat(0, combatItems[0]);
}

function selectCombat(index, item) {
  const buttons = combatActions.querySelectorAll('button');
  buttons.forEach((button, idx) => button.classList.toggle('active', idx === index));
  combatVisual.innerHTML = `<div style="position:absolute;inset:0;background:radial-gradient(circle at 40% 30%, rgba(192,31,31,0.24), transparent 24%),linear-gradient(180deg,rgba(0,0,0,0.18),rgba(0,0,0,0.6));"></div><div style="position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-family:var(--font-display);font-size:2rem;letter-spacing:.12em;">${item.label}</div>`;
  combatCopy.innerHTML = `<h3>${item.label}</h3><p>${item.description}</p><p style="margin-top:1rem;color:var(--color-muted);font-size:.95rem;">Interfaz de combate interactiva con animación y efectos Pyro.</p>`;
}

function buildConstellation() {
  constellationData.forEach((entry, index) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = 'constellation-node';
    node.innerHTML = `<span>${entry.number}</span><strong>${entry.name}</strong>`;
    node.addEventListener('click', () => selectConstellation(index));
    constellationNodes.append(node);
  });
  selectConstellation(0);
}

function selectConstellation(index) {
  const nodes = constellationNodes.querySelectorAll('button');
  nodes.forEach((button, idx) => button.classList.toggle('active', idx === index));
  const entry = constellationData[index];
  constellationDetail.innerHTML = `<h3>${entry.number}: ${entry.name}</h3><p>${entry.description}</p><p style="margin-top:1rem;color:var(--color-muted);font-size:.95rem;">${entry.source}</p>`;
}

function buildWeapons() {
  weaponsData.forEach((weapon) => {
    const card = document.createElement('article');
    card.className = 'weapon-card';
    card.innerHTML = `<h4>${weapon.name}</h4><span class="rarity">${weapon.rarity}</span><p>${weapon.description}</p><div class="weapon-meta"><span>Tipo: ${weapon.type}</span><span>${weapon.recommendation}</span></div>`;
    weaponGrid.append(card);
  });
}

function buildArtifacts() {
  artifactsData.forEach((artifact) => {
    const card = document.createElement('article');
    card.className = 'artifact-card';
    card.innerHTML = `<h4>${artifact.set}</h4><span class="rarity">${artifact.pieces}</span><p>Main stats: ${artifact.mainStats.join(', ')}</p><p>Substats: ${artifact.substats.join(', ')}</p><p style="margin-top:1rem;color:var(--color-muted);font-size:.95rem;">${artifact.note}</p>`;
    artifactGrid.append(card);
  });
}

function buildTeam() {
  const teamMembers = [
    { name: 'Xiangling', role: 'Sub-DPS', synergy: 'Complementa daño Pyro y ofrece apoyo con ataque elemental.' },
    { name: 'Sangonomiya Kokomi', role: 'Healer', synergy: 'Mantiene la supervivencia mientras Arlecchino presiona la ofensiva.' },
    { name: 'Cyno', role: 'Electro Support', synergy: 'Activa reacciones con Pyro para mayor daño explosivo.' },
  ];

  teamMembers.forEach((member) => {
    const card = document.createElement('article');
    card.className = 'team-card';
    card.innerHTML = `<h4>${member.name}</h4><span class="role">${member.role}</span><p>${member.synergy}</p><div class="team-meta"><span>Example composition</span></div>`;
    teamGrid.append(card);
  });
}

function buildGallery() {
  const categories = [...new Set(galleryData.map((item) => item.category))];
  categories.unshift('All');
  categories.forEach((category) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-button';
    button.textContent = category;
    button.addEventListener('click', () => filterGallery(category, button));
    galleryFilters.append(button);
  });
  filterGallery('All', galleryFilters.querySelector('button'));
}

function filterGallery(selected, activeButton) {
  galleryFilters.querySelectorAll('button').forEach((btn) => btn.classList.toggle('active', btn === activeButton));
  galleryGrid.innerHTML = '';
  const filtered = selected === 'All' ? galleryData : galleryData.filter((item) => item.category === selected);
  filtered.forEach((item) => {
    const card = galleryTemplate.content.cloneNode(true);
    const button = card.querySelector('button');
    const label = card.querySelector('.gallery-label');
    label.textContent = item.title;
    button.style.backgroundImage = `url('${item.src}')`;
    button.style.backgroundSize = 'cover';
    button.style.backgroundPosition = 'center';
    button.setAttribute('aria-label', `Abrir ${item.title}`);
    button.addEventListener('click', () => openLightbox(item));
    galleryGrid.append(card);
  });
}

function openLightbox(item) {
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  lightboxCaption.textContent = `${item.title} — ${item.category}`;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

function buildQuotes() {
  updateQuote();
  nextQuoteButton.addEventListener('click', () => {
    currentQuoteIndex = (currentQuoteIndex + 1) % quotesData.length;
    updateQuote();
  });
}

function updateQuote() {
  const quote = quotesData[currentQuoteIndex];
  quoteText.textContent = quote.text;
  quoteSource.textContent = quote.source;
}

function bindEvents() {
  window.addEventListener('scroll', handleScroll);
  menuButton.addEventListener('click', toggleMobileMenu);
  closeMenu.addEventListener('click', closeMobileMenu);
  mobileLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  toggleSoundButton.addEventListener('click', () => {
    const isPlaying = !ambientAudio.paused;
    if (isPlaying) {
      ambientAudio.pause();
      toggleSoundButton.textContent = 'SOUND ON';
      toggleSoundButton.setAttribute('aria-pressed', 'false');
    } else {
      ambientAudio.play().catch(() => {});
      toggleSoundButton.textContent = 'SOUND OFF';
      toggleSoundButton.setAttribute('aria-pressed', 'true');
    }
  });
}

function createParticles() {
  const amount = window.innerWidth < 900 ? 18 : 32;
  for (let i = 0; i < amount; i += 1) {
    const particle = document.createElement('span');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.width = `${Math.random() * 5 + 4}px`;
    particle.style.height = particle.style.width;
    particle.style.opacity = `${Math.random() * 0.6 + 0.3}`;
    heroParticles.append(particle);
    requestAnimationFrame(() => {
      const offsetX = Math.random() * 120 - 60;
      const offsetY = Math.random() * 80 - 40;
      particle.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
      particle.style.opacity = `${Math.random() * 0.7 + 0.2}`;
    });
  }
}

function initScrollReveal() {
  if (prefersReducedMotion) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('.animate-on-scroll').forEach((element) => observer.observe(element));
}

function initHeroParallax() {
  const hero = document.querySelector('.hero');
  const portrait = document.querySelector('.hero-portrait');
  if (!hero || prefersReducedMotion) return;
  hero.addEventListener('mousemove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    portrait.style.transform = `translate3d(${x * 12}px, ${y * 12}px, 0)`;
  });
}

function init() {
  animateLoading();
  bindEvents();
  buildTimeline();
  buildTalents();
  buildCombatPanel();
  buildConstellation();
  buildWeapons();
  buildArtifacts();
  buildTeam();
  buildGallery();
  buildQuotes();
  createParticles();
  initScrollReveal();
  initHeroParallax();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
