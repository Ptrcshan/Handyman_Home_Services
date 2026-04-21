/* =========================================
   HANDYMAN HOME SERVICES — MAIN JAVASCRIPT
   ★ EmailJS: Replace 3 IDs below to activate
   ========================================= */

const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

/* ============================================================
   SERVICE DATA — all 6 categories
   ============================================================ */
const SERVICES = {
  assembly: {
    title: 'Furniture Assembly',
    subtitle: 'Flat-pack, IKEA, beds, wardrobes & more — assembled professionally.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>`,
    items: [
      { name: 'Furniture Assembly',      sub: 'General flat-pack' },
      { name: 'Patio Furniture Assembly', sub: 'Outdoor chairs, tables' },
      { name: 'Desk Assembly',           sub: 'Office & study desks' },
      { name: 'Dresser Assembly',        sub: 'Drawers & cabinets' },
      { name: 'Bed Assembly',            sub: 'All bed types & frames' },
      { name: 'Bookshelf Assembly',      sub: 'Freestanding & wall-fixed' },
      { name: 'Couch Assembly',          sub: 'Sofas & sectionals' },
      { name: 'Chair Assembly',          sub: 'Office & dining chairs' },
      { name: 'Wardrobe Assembly',       sub: 'Sliding & freestanding' },
      { name: 'Table Assembly',          sub: 'Dining & coffee tables' },
      { name: 'Disassemble Furniture',   sub: 'Moving or disposal prep' },
    ]
  },
  mounting: {
    title: 'Mounting & Installation',
    subtitle: 'TVs, shelves, mirrors, blinds, artwork — hung perfectly every time.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><line x1="7" y1="9" x2="17" y2="9" stroke-width="2.2"/></svg>`,
    items: [
      { name: 'TV Mounting',                    sub: 'All TV sizes & wall types' },
      { name: 'General Mounting',               sub: 'Anything that needs hanging' },
      { name: 'Install Shelves, Rods & Hooks',  sub: 'Storage & organisation' },
      { name: 'Install Blinds & Window Treatments', sub: 'Roller, venetian, curtains' },
      { name: 'Hang Art, Mirror & Decor',       sub: 'Precision picture hanging' },
      { name: 'Doorbell Installation',          sub: 'Smart & wired doorbells' },
      { name: 'Hang Christmas Lights',          sub: 'Indoor & outdoor festive lighting' },
    ]
  },
  handyman: {
    title: 'Handyman & Home Repairs',
    subtitle: 'Doors, drywall, carpentry, appliances — no job too small.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>`,
    items: [
      { name: 'Home Repairs',                     sub: 'General repair & maintenance' },
      { name: 'Door, Cabinet & Furniture Repair', sub: 'Hinges, locks, sticky doors' },
      { name: 'Appliance Installation & Repairs', sub: 'Dishwashers, ovens, more' },
      { name: 'Drywall Repair',                   sub: 'Holes, cracks & patching' },
      { name: 'Window & Blinds Repair',           sub: 'Broken frames & mechanisms' },
      { name: 'Sealing & Caulking',               sub: 'Bathrooms, kitchens, gaps' },
      { name: 'Home Maintenance',                 sub: 'Seasonal checks & fixes' },
      { name: 'Carpentry Services',               sub: 'Custom timber work' },
      { name: 'Cabinet Installation',             sub: 'Kitchen & bathroom cabinets' },
      { name: 'Wallpapering',                     sub: 'Hang, strip & paste' },
      { name: 'Deck Restoration',                 sub: 'Sanding, staining, repairs' },
      { name: 'Fence Installation & Repair',      sub: 'Timber, Colorbond & more' },
    ]
  },
  electrical: {
    title: 'Electrical & Smart Home',
    subtitle: 'Licensed electricians for lights, fans, smart devices & more.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    items: [
      { name: 'Electrical Help',          sub: 'General electrical tasks' },
      { name: 'Ceiling Fan Installation', sub: 'Supply & install' },
      { name: 'Light Installation',       sub: 'Downlights, pendants, strip' },
      { name: 'Smart Home Installation',  sub: 'Google Home, Alexa, sensors' },
      { name: 'Home Theater Installing',  sub: 'AV setup & cable management' },
    ]
  },
  plumbing: {
    title: 'Plumbing & HVAC',
    subtitle: 'Taps, drains, toilets, and air conditioning — fast response.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10"/><path d="M12 6v6l4 2"/><circle cx="19" cy="5" r="3"/></svg>`,
    items: [
      { name: 'Plumbing',               sub: 'Leaks, taps, pipes & drains' },
      { name: 'Install Air Conditioner', sub: 'Split system & window units' },
    ]
  },
  improvement: {
    title: 'Home Improvement',
    subtitle: 'Flooring, painting, closets, and safety upgrades.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    items: [
      { name: 'Flooring & Tiling Help',    sub: 'Tile, laminate & hardwood' },
      { name: 'Painting',                  sub: 'Interior walls & ceilings' },
      { name: 'Closet Organization',       sub: 'Custom shelving & storage' },
      { name: 'Baby Proofing',             sub: 'Gates, locks & corner guards' },
    ]
  }
};

/* Item icon map — each task gets a relevant SVG */
const ITEM_ICONS = {
  'Furniture Assembly':                `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>`,
  'Bed Assembly':                      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 20v-8a2 2 0 012-2h16a2 2 0 012 2v8"/><path d="M2 14h20"/><path d="M7 14V9"/><path d="M17 14V9"/></svg>`,
  'Desk Assembly':                     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="7" width="20" height="4" rx="2"/><path d="M5 11v8M19 11v8M5 19h14"/></svg>`,
  'Wardrobe Assembly':                 `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="2"/><line x1="12" y1="2" x2="12" y2="22"/><circle cx="8" cy="12" r="1"/><circle cx="16" cy="12" r="1"/></svg>`,
  'Bookshelf Assembly':                `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="8" height="20" rx="1"/><rect x="14" y="8" width="8" height="14" rx="1"/><line x1="2" y1="12" x2="10" y2="12"/></svg>`,
  'Disassemble Furniture':             `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>`,
  'TV Mounting':                       `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
  'Hang Art, Mirror & Decor':          `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="5"/></svg>`,
  'Install Blinds & Window Treatments':`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="2" width="18" height="2" rx="1"/><line x1="3" y1="7" x2="21" y2="7"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="17" x2="21" y2="17"/><line x1="3" y1="22" x2="21" y2="22"/></svg>`,
  'Doorbell Installation':             `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>`,
  'Hang Christmas Lights':             `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93l-1.41 1.41M5.34 18.66l-1.41 1.41M12 2v2M12 20v2M4.93 4.93l1.41 1.41M18.66 18.66l1.41 1.41M2 12h2M20 12h2"/></svg>`,
  'Drywall Repair':                    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  'Sealing & Caulking':                `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22V12M5 12H2a10 10 0 0020 0h-3"/><path d="M12 12a5 5 0 100-10 5 5 0 000 10z"/></svg>`,
  'Carpentry Services':                `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>`,
  'Appliance Installation & Repairs':  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="18" rx="2"/><line x1="2" y1="9" x2="22" y2="9"/><circle cx="7" cy="6" r="1"/><circle cx="11" cy="6" r="1"/></svg>`,
  'Ceiling Fan Installation':          `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="2"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
  'Light Installation':                `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0018 8 6 6 0 006 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 018.91 14"/></svg>`,
  'Smart Home Installation':           `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><circle cx="12" cy="14" r="3"/><path d="M12 11v-3M12 17v3"/></svg>`,
  'Home Theater Installing':           `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><circle cx="12" cy="10" r="3"/></svg>`,
  'Plumbing':                          `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  'Install Air Conditioner':           `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="1" y="3" width="22" height="10" rx="2"/><path d="M7 17v1a2 2 0 002 2h6a2 2 0 002-2v-1M7 13v4M17 13v4M12 13v4"/></svg>`,
  'Flooring & Tiling Help':            `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="9" height="9"/><rect x="13" y="2" width="9" height="9"/><rect x="2" y="13" width="9" height="9"/><rect x="13" y="13" width="9" height="9"/></svg>`,
  'Painting':                          `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18.37 2.63L14 7l-1.59-1.59a2 2 0 00-2.82 0L8 7l9 9 1.59-1.59a2 2 0 000-2.82L17 10l4.37-4.37a2.12 2.12 0 00-3-3z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/></svg>`,
  'Baby Proofing':                     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
  'Closet Organization':               `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="2"/><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="9" x2="22" y2="9"/><line x1="2" y1="16" x2="22" y2="16"/></svg>`,
};

// Fallback icon for any item not in the map
const DEFAULT_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>`;

/* ============================================================
   PAGE ROUTING
   ============================================================ */
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(`page-${pageId}`);
  if (target) target.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMobileMenu();
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function openServicePage(cat) {
  showPage('services');
  renderServicePage(cat);
}

/* ============================================================
   RENDER SERVICE PAGE
   ============================================================ */
function renderServicePage(cat) {
  const allCats = Object.keys(SERVICES);
  const activeCat = allCats.includes(cat) ? cat : allCats[0];
  const data = SERVICES[activeCat];

  // Update title + subtitle + icon
  document.getElementById('sp-page-title').textContent = data.title;
  document.getElementById('sp-page-subtitle').textContent = data.subtitle;
  document.getElementById('sp-breadcrumb-current').textContent = data.title;
  document.getElementById('sp-big-icon').innerHTML = data.icon;

  // Update tab active states
  document.querySelectorAll('.sp-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.cat === activeCat);
  });

  // Render grid
  const grid = document.getElementById('sp-grid');
  grid.innerHTML = '';

  const arrow = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;

  // If 'all', show all categories as section headers
  if (cat === 'all') {
    grid.style.gridTemplateColumns = 'repeat(3,1fr)';
    allCats.forEach(key => {
      const d = SERVICES[key];
      const card = document.createElement('div');
      card.className = 'sp-item';
      card.innerHTML = `
        <div class="sp-item-icon">${d.icon}</div>
        <div class="sp-item-text">
          <strong>${d.title}</strong>
          <span>${d.items.length} tasks available</span>
        </div>
        <div class="sp-item-arrow">${arrow}</div>`;
      card.addEventListener('click', () => renderServicePage(key));
      grid.appendChild(card);
    });
    document.getElementById('sp-page-title').textContent = 'All Services';
    document.getElementById('sp-page-subtitle').textContent = 'Choose a category to explore all available tasks.';
    document.getElementById('sp-breadcrumb-current').textContent = 'All Services';
    document.getElementById('sp-big-icon').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`;
    document.querySelectorAll('.sp-tab').forEach(t => t.classList.remove('active'));
    return;
  }

  data.items.forEach(item => {
    const icon = ITEM_ICONS[item.name] || DEFAULT_ICON;
    const card = document.createElement('div');
    card.className = 'sp-item';
    card.innerHTML = `
      <div class="sp-item-icon">${icon}</div>
      <div class="sp-item-text">
        <strong>${item.name}</strong>
        <span>${item.sub}</span>
      </div>
      <div class="sp-item-arrow">${arrow}</div>`;
    card.addEventListener('click', () => {
      // Pre-fill booking form and go to it
      showPage('home');
      setTimeout(() => {
        const sel = document.getElementById('serviceType');
        for (let i = 0; i < sel.options.length; i++) {
          if (sel.options[i].value === item.name || sel.options[i].text === item.name) {
            sel.selectedIndex = i;
            break;
          }
        }
        scrollToId('booking');
      }, 60);
    });
    grid.appendChild(card);
  });
}

/* ============================================================
   HERO SEARCH
   ============================================================ */
function handleHeroSearch() {
  const query = document.getElementById('heroSearch').value.trim().toLowerCase();
  if (!query) return;

  // Find matching service item
  for (const [cat, data] of Object.entries(SERVICES)) {
    for (const item of data.items) {
      if (item.name.toLowerCase().includes(query) || query.includes(item.name.toLowerCase().split(' ')[0])) {
        openServicePage(cat);
        return;
      }
    }
    if (data.title.toLowerCase().includes(query)) {
      openServicePage(cat);
      return;
    }
  }
  // No match — open all services
  openServicePage('all');
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  emailjs.init(EMAILJS_PUBLIC_KEY);

  /* ── Navbar scroll ── */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    backToTop.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  /* ── Hamburger ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const overlay = document.getElementById('mobile-overlay');

  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', open);
    overlay.classList.toggle('show', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  overlay.addEventListener('click', closeMobileMenu);

  /* ── Back to top ── */
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── Category buttons on hero ── */
  document.querySelectorAll('.cat-btn[data-cat]').forEach(btn => {
    btn.addEventListener('click', () => openServicePage(btn.dataset.cat));
  });

  /* ── Trending cards ── */
  document.querySelectorAll('.trend-card[data-cat]').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      openServicePage(card.dataset.cat);
    });
  });

  /* ── Footer service links ── */
  document.querySelectorAll('[data-footer-cat]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      openServicePage(link.dataset.footerCat);
    });
  });

  /* ── SP tabs ── */
  document.querySelectorAll('.sp-tab').forEach(tab => {
    tab.addEventListener('click', () => renderServicePage(tab.dataset.cat));
  });

  /* ── Search bar ── */
  document.getElementById('searchBtn')?.addEventListener('click', handleHeroSearch);
  document.getElementById('heroSearch')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleHeroSearch();
  });

  /* ── Date min ── */
  const dateInput = document.getElementById('serviceDate');
  if (dateInput) {
    const t = new Date();
    dateInput.setAttribute('min', `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`);
  }

  /* ── Time buttons ── */
  document.querySelectorAll('.time-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('preferredTime').value = btn.dataset.time;
      document.getElementById('customTime').value = '';
      clearFieldError('preferredTime');
    });
  });
  document.getElementById('customTime')?.addEventListener('change', (e) => {
    if (e.target.value) {
      document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
      document.getElementById('preferredTime').value = e.target.value;
      clearFieldError('preferredTime');
    }
  });

  /* ── Char count ── */
  document.getElementById('problemDescription')?.addEventListener('input', function() {
    const el = document.getElementById('charCount');
    if (el) { el.textContent = this.value.length; el.style.color = this.value.length > 450 ? '#d97706' : ''; }
  });

  /* ── Live validation ── */
  setupLive('fullName',   v => !v ? 'Please enter your full name.' : v.length < 2 ? 'Too short.' : '');
  setupLive('email',      v => !v ? 'Please enter your email.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Invalid email address.' : '');
  setupLive('phone',      v => !v ? 'Please enter your phone number.' : !/^[\d\s\+\-\(\)]{7,15}$/.test(v) ? 'Invalid phone number.' : '');
  setupLive('serviceType',v => !v ? 'Please select a service.' : '');
  setupLive('serviceDate',v => { if (!v) return 'Please select a date.'; const d = new Date(v); const n = new Date(); n.setHours(0,0,0,0); return d < n ? 'Please choose a future date.' : ''; });
  setupLive('address',    v => !v ? 'Please enter your address.' : v.length < 10 ? 'Please enter a full address.' : '');
  setupLive('problemDescription', v => !v ? 'Please describe your problem.' : v.length < 20 ? 'Please provide more detail.' : '');

  /* ── Form submit ── */
  document.getElementById('bookingForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideNotifs();
    if (!validateAll()) {
      document.querySelector('#bookingForm .error, #bookingForm .field-error.show')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setLoading(true);
    const time = document.getElementById('preferredTime').value || document.getElementById('customTime').value;
    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name:           document.getElementById('fullName').value.trim(),
        from_email:          document.getElementById('email').value.trim(),
        phone:               document.getElementById('phone').value.trim(),
        service_type:        document.getElementById('serviceType').value,
        service_date:        fmtDate(document.getElementById('serviceDate').value),
        preferred_time:      fmtTime(time),
        address:             document.getElementById('address').value.trim(),
        problem_description: document.getElementById('problemDescription').value.trim(),
        reply_to:            document.getElementById('email').value.trim(),
      });
      document.getElementById('notif-success').style.display = 'flex';
      document.getElementById('bookingForm').reset();
      document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
      document.getElementById('preferredTime').value = '';
      document.getElementById('charCount').textContent = '0';
      document.getElementById('notif-success').scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (err) {
      console.error(err);
      document.getElementById('notif-error').style.display = 'flex';
      document.getElementById('notif-error').scrollIntoView({ behavior: 'smooth', block: 'center' });
    } finally {
      setLoading(false);
    }
  });

  /* ── Scroll animations ── */
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

  document.querySelectorAll('.trend-card, .why-item, .cta-inner').forEach((el, i) => {
    el.style.cssText += `opacity:0;transform:translateY(22px);transition:opacity .5s ease ${i*.06}s,transform .5s ease ${i*.06}s;`;
    obs.observe(el);
  });

});

/* ── Helpers ── */
function closeMobileMenu() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('nav-links').classList.remove('open');
  document.getElementById('mobile-overlay').classList.remove('show');
  document.body.style.overflow = '';
}

function setLoading(on) {
  const btn = document.getElementById('submitBtn');
  btn.disabled = on;
  btn.querySelector('.btn-text').style.display  = on ? 'none' : 'flex';
  btn.querySelector('.btn-loading').style.display = on ? 'flex' : 'none';
}

function hideNotifs() {
  document.getElementById('notif-success').style.display = 'none';
  document.getElementById('notif-error').style.display   = 'none';
}

function showFieldError(id, msg) {
  const err = document.getElementById(`err-${id}`);
  const inp = document.getElementById(id) || document.querySelector(`[name="${id}"]`);
  if (err) { err.textContent = msg; err.classList.add('show'); }
  if (inp) inp.classList.add('error');
}
function clearFieldError(id) {
  const err = document.getElementById(`err-${id}`);
  const inp = document.getElementById(id) || document.querySelector(`[name="${id}"]`);
  if (err) { err.textContent = ''; err.classList.remove('show'); }
  if (inp) inp.classList.remove('error');
}
function setupLive(id, fn) {
  const el = document.getElementById(id);
  if (!el) return;
  ['input','change','blur'].forEach(ev => el.addEventListener(ev, () => {
    const m = fn(el.value.trim()); m ? showFieldError(id, m) : clearFieldError(id);
  }));
}
function validateAll() {
  let ok = true;
  const checks = [
    ['fullName', v => !v ? 'Please enter your full name.' : v.length < 2 ? 'Too short.' : ''],
    ['email',    v => !v ? 'Please enter your email.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Invalid email.' : ''],
    ['phone',    v => !v ? 'Please enter your phone.' : !/^[\d\s\+\-\(\)]{7,15}$/.test(v) ? 'Invalid number.' : ''],
    ['serviceType', v => !v ? 'Please select a service.' : ''],
    ['serviceDate', v => { if (!v) return 'Please select a date.'; const d = new Date(v); const n = new Date(); n.setHours(0,0,0,0); return d < n ? 'Choose a future date.' : ''; }],
    ['address', v => !v ? 'Please enter your address.' : v.length < 10 ? 'Enter a full address.' : ''],
    ['problemDescription', v => !v ? 'Please describe your problem.' : v.length < 20 ? 'Provide more detail.' : ''],
  ];
  checks.forEach(([id, fn]) => {
    const el = document.getElementById(id);
    const m = fn(el ? el.value.trim() : '');
    if (m) { showFieldError(id, m); ok = false; } else clearFieldError(id);
  });
  const time = document.getElementById('preferredTime').value || document.getElementById('customTime').value;
  if (!time) { showFieldError('preferredTime', 'Please select a time.'); ok = false; } else clearFieldError('preferredTime');
  return ok;
}
function fmtDate(s) {
  if (!s) return '';
  const [y,m,d] = s.split('-');
  return `${parseInt(d)} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][m-1]} ${y}`;
}
function fmtTime(s) {
  if (!s) return '';
  const [h,m] = s.split(':').map(Number);
  return `${h%12||12}:${String(m).padStart(2,'0')} ${h>=12?'PM':'AM'}`;
}
