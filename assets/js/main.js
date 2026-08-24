import { BRAND_DATA } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  renderPartners();
  renderServices();
  renderMethodSteps();
  renderWhyUs();
  renderCaseStudies();
  renderTeam();
  renderInsights();
  initContactForm();
  initModalSystem();
  initMarquee();
  initScrollObserver();
  initPageTransitions();
  initPillarRotator();
  initActiveNavObserver();
  initPreloader();
  initCustomCursor();
  initScrollProgress();
  initParallax();
  initMagneticButtons();
});

/* ==========================================================================
   SCROLL OBSERVER & ANIMATED ENTRANCES
   ========================================================================== */
function initScrollObserver() {
  const elements = document.querySelectorAll('.reveal-on-scroll');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   PAGE-TO-PAGE CINEMATIC TRANSITIONS
   ========================================================================== */
function initPageTransitions() {
  const links = document.querySelectorAll('a[href^="#"]');
  const curtain = document.getElementById('page-curtain');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#' || !targetId) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl && curtain) {
        e.preventDefault();
        
        // Trigger curtain sweep animation
        curtain.classList.add('animating');

        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'auto' });
          curtain.classList.remove('animating');
        }, 400);
      }
    });
  });
}

/* ==========================================================================
   HERO PILLAR ROTATOR ANIMATION
   ========================================================================== */
function initPillarRotator() {
  const chipsContainer = document.querySelector('.pillar-chips');
  if (!chipsContainer) return;

  chipsContainer.style.position = 'relative';
  chipsContainer.style.zIndex = '1';

  // Create highlight element
  const highlight = document.createElement('div');
  highlight.className = 'pillar-chip-highlight';
  highlight.style.position = 'absolute';
  highlight.style.background = 'var(--color-red)';
  highlight.style.borderRadius = 'var(--radius-sm)';
  highlight.style.zIndex = '-1';
  highlight.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
  highlight.style.boxShadow = '0 0 16px rgba(217, 35, 35, 0.7)';
  highlight.style.pointerEvents = 'none';
  chipsContainer.appendChild(highlight);

  const chips = chipsContainer.querySelectorAll('.pillar-chip');
  let activeIndex = 0;

  function updateHighlight() {
    const activeChip = chips[activeIndex];
    
    highlight.style.width = `${activeChip.offsetWidth}px`;
    highlight.style.height = `${activeChip.offsetHeight}px`;
    highlight.style.left = `${activeChip.offsetLeft}px`;
    highlight.style.top = `${activeChip.offsetTop}px`;
    
    chips.forEach((chip, idx) => {
      chip.classList.remove('active'); // Remove CSS class to avoid conflicts
      if (idx === activeIndex) {
        chip.style.color = '#FFFFFF';
        chip.style.borderColor = 'transparent';
        chip.style.background = 'transparent';
        chip.style.transform = 'translateY(-2px) scale(1.06)';
      } else {
        chip.style.color = '';
        chip.style.borderColor = '';
        chip.style.background = '';
        chip.style.transform = '';
      }
    });
  }

  // Initial update
  setTimeout(updateHighlight, 50);

  // Resize observer to update highlight position if container resizes
  window.addEventListener('resize', updateHighlight);

  setInterval(() => {
    activeIndex = (activeIndex + 1) % chips.length;
    updateHighlight();
  }, 2200);

  // Allow clicking on chips to manually set active index
  chips.forEach((chip, idx) => {
    chip.addEventListener('click', () => {
      activeIndex = idx;
      updateHighlight();
    });
  });
}

/* ==========================================================================
   RENDER PARTNERS & CLIENTS
   ========================================================================== */
function renderPartners() {
  const container = document.getElementById('partners-grid-container');
  if (!container) return;

  container.innerHTML = BRAND_DATA.partners.map(p => `
    <div class="partner-card">
      <div>
        <div class="partner-logo-box">
          <img src="${p.logo || './assets/images/original_talespin_logo.png'}" alt="${p.name} Logo" class="partner-logo-img" onerror="this.onerror=null; this.style.display='none'; this.nextElementSibling.style.display='block';" />
          <div style="display:none; font-family: var(--font-display); font-weight: 800; font-size: 1.1rem; color: var(--color-teal); text-align: center;">
            ${p.name}
          </div>
        </div>

        <span class="partner-card-badge">${p.badge}</span>
        <h3 class="partner-card-name">${p.name}</h3>
        <div class="partner-card-sector">${p.sector}</div>
        <p class="partner-card-desc">${p.description}</p>
      </div>
      ${p.docUrl ? `
        <a href="${p.docUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark" style="margin-top: 1.5rem; font-size: 0.8rem; padding: 0.5rem 1rem;">
          View Official Resource ↗
        </a>
      ` : ''}
    </div>
  `).join('');
}

/* ==========================================================================
   HEADER SCROLL EFFECTS
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   ACTIVE NAVIGATION LINK OBSERVER
   ========================================================================== */
function initActiveNavObserver() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-40% 0px -40% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute('id');
        
        // Remove active class from all links
        navLinks.forEach(link => link.classList.remove('active'));
        
        // Add active class to corresponding link
        const activeLink = document.querySelector(`.nav-menu .nav-link[href="#${currentId}"]`);
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });
}

/* ==========================================================================
   MOBILE MENU TOGGLE
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const links = document.querySelectorAll('.nav-link');

  if (toggle && navMenu) {
    toggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      toggle.classList.toggle('open');
      document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        toggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }
}

/* ==========================================================================
   RENDER SERVICES MATRIX
   ========================================================================== */
function renderServices() {
  const container = document.getElementById('services-grid-container');
  if (!container) return;

  container.innerHTML = BRAND_DATA.services.map(svc => `
    <div class="service-card" data-service-id="${svc.id}">
      <div>
        <div class="service-card-top">
          <span class="service-number">${svc.number}</span>
          <div class="service-icon-box">
            ${getIconSVG(svc.icon)}
          </div>
        </div>
        <h3 class="service-card-title">${svc.title}</h3>
        <p class="service-card-desc">${svc.shortDesc}</p>
        
        <ul class="service-deliverables-list">
          ${svc.deliverables.slice(0, 3).map(item => `
            <li class="service-deliverable-item">${item}</li>
          `).join('')}
        </ul>
      </div>

      <button class="service-detail-btn" onclick="openServiceModal('${svc.id}')">
        Learn More & Deliverables →
      </button>
    </div>
  `).join('');
}

/* ==========================================================================
   RENDER PROCESS (THE TALESPIN METHOD)
   ========================================================================== */
function renderMethodSteps() {
  const container = document.getElementById('method-timeline-container');
  if (!container) return;

  container.innerHTML = BRAND_DATA.methodSteps.map(st => `
    <div class="method-step-card">
      <div class="step-badge">${st.step}</div>
      <h3 class="step-name">${st.name}</h3>
      <div class="step-title">${st.title}</div>
      <p class="step-desc">${st.description}</p>
    </div>
  `).join('');
}

/* ==========================================================================
   RENDER WHY TALESPIN
   ========================================================================== */
function renderWhyUs() {
  const container = document.getElementById('why-cards-container');
  if (!container) return;

  container.innerHTML = BRAND_DATA.whyUs.map(item => `
    <div class="why-card">
      <h3 class="why-card-headline">${item.headline}</h3>
      <p class="why-card-detail">${item.detail}</p>
    </div>
  `).join('');
}

/* ==========================================================================
   RENDER CASE STUDIES
   ========================================================================== */
function renderCaseStudies() {
  const container = document.getElementById('case-studies-container');
  if (!container) return;

  const imageMap = {
    rwamrec: './assets/images/case_study_rwamrec_1787556648158.png',
    lapsset: './assets/images/case_study_lapsset_1787556663634.png',
    trade: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80'
  };

  container.innerHTML = BRAND_DATA.caseStudies.map(cs => {
    const imgSrc = imageMap[cs.imageKey] || imageMap.rwamrec;

    return `
      <div class="case-card" onclick="openCaseStudyModal('${cs.id}')">
        <div class="case-card-image">
          <img src="${imgSrc}" alt="${cs.title}" loading="lazy" />
          <span class="case-card-category">${cs.category}</span>
        </div>
        <div class="case-card-body">
          <div class="case-card-partner">${cs.partner}</div>
          <h3 class="case-card-title">${cs.title}</h3>
          <p class="case-card-summary">${cs.summary}</p>
          <div class="case-card-link">Read Full Case Study →</div>
        </div>
      </div>
    `;
  }).join('');
}

/* ==========================================================================
   RENDER TEAM PROFILES
   ========================================================================== */
function renderTeam() {
  const container = document.getElementById('team-grid-container');
  if (!container) return;

  const imageMap = {
    rose: './assets/images/original_rose_rono.png',
    caroline: './assets/images/original_caroline_gari.png',
    jepchumba: './assets/images/original_jepchumba_kwambai.png',
    agbe: './assets/images/original_agbe_makonenn.jpg'
  };

  container.innerHTML = BRAND_DATA.team.map(member => {
    const imgSrc = imageMap[member.imageKey] || imageMap.rose;

    return `
      <div class="team-card" onclick="openTeamModal('${member.name}')">
        <div class="team-image-box">
          <img src="${imgSrc}" alt="${member.name}" loading="lazy" />
        </div>
        <div class="team-card-content">
          <h3 class="team-member-name">${member.name}</h3>
          <div class="team-member-title">${member.title}</div>
          <p class="team-member-specialty">${member.specialty}</p>
          <div class="team-read-bio-btn">View Leadership Profile →</div>
        </div>
      </div>
    `;
  }).join('');
}

/* ==========================================================================
   RENDER INSIGHTS
   ========================================================================== */
function renderInsights() {
  const container = document.getElementById('insights-grid-container');
  if (!container) return;

  container.innerHTML = BRAND_DATA.insights.map(item => `
    <div class="insight-card">
      <div class="insight-image">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
      </div>
      <div class="insight-body">
        <div class="insight-meta">
          <span class="insight-category">${item.category}</span>
          <span>${item.date}</span>
        </div>
        <h3 class="insight-title">${item.title}</h3>
        <p class="insight-excerpt">${item.excerpt}</p>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   MARQUEE ANIMATION LOOP
   ========================================================================== */
function initMarquee() {
  const track = document.getElementById('marquee-track');
  if (!track) return;

  const content = BRAND_DATA.marqueeItems.map(item => `
    <div class="marquee-item">
      <span>${item}</span>
      <span class="marquee-star">✦</span>
    </div>
  `).join('');

  track.innerHTML = content + content; // Duplicate for smooth loop
}

/* ==========================================================================
   MODAL DIALOG SYSTEM
   ========================================================================== */
function initModalSystem() {
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close-btn');

  if (closeBtn && overlay) {
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function openModal(htmlContent) {
  const overlay = document.getElementById('modal-overlay');
  const body = document.getElementById('modal-body-content');
  if (!overlay || !body) return;

  body.innerHTML = htmlContent;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

window.closeModal = function() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;

  overlay.classList.remove('active');
  document.body.style.overflow = '';
};

/* Service Modal Handler */
window.openServiceModal = function(serviceId) {
  const svc = BRAND_DATA.services.find(s => s.id === serviceId);
  if (!svc) return;

  const html = `
    <div style="padding-top: 1rem;">
      <span class="section-tag">${svc.number} — Service Vertical</span>
      <h2 style="font-size: 2.25rem; margin-bottom: 1rem;">${svc.title}</h2>
      <p style="font-size: 1.1rem; color: var(--color-text-muted); margin-bottom: 2rem; line-height: 1.7;">
        ${svc.fullDesc}
      </p>

      <h4 style="font-size: 1.1rem; text-transform: uppercase; margin-bottom: 1rem; color: var(--color-red);">
        Key Capabilities & Deliverables
      </h4>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2.5rem;">
        ${svc.deliverables.map(item => `
          <div style="background: var(--color-bg-light); padding: 1rem 1.25rem; border-radius: var(--radius-md); border-left: 3px solid var(--color-red); font-weight: 600;">
            ✓ ${item}
          </div>
        `).join('')}
      </div>

      <a href="#contact" onclick="closeModal()" class="btn btn-primary" style="width: 100%;">
        Discuss This Service Vertical →
      </a>
    </div>
  `;

  openModal(html);
};

/* Case Study Modal Handler */
window.openCaseStudyModal = function(caseId) {
  const cs = BRAND_DATA.caseStudies.find(c => c.id === caseId);
  if (!cs) return;

  const html = `
    <div>
      <span class="section-tag">${cs.category}</span>
      <h2 style="font-size: 1.85rem; margin-bottom: 0.5rem; text-transform: uppercase; line-height: 1.2;">${cs.title}</h2>
      <div style="font-family: var(--font-display); font-weight: 700; color: var(--color-red); margin-bottom: 2rem; text-transform: uppercase;">
        Client / Partner: ${cs.partner}
      </div>

      <div style="margin-bottom: 2rem;">
        <h4 style="font-size: 1.05rem; color: var(--color-text-dark); margin-bottom: 0.5rem; text-transform: uppercase;">Project Overview & Strategic Scope</h4>
        <p style="color: var(--color-text-body); line-height: 1.7; background: var(--color-bg-light); padding: 1.25rem; border-radius: var(--radius-md); font-size: 0.95rem;">
          ${cs.approach}
        </p>
      </div>

      ${(cs.docUrl || cs.presentationUrl) ? `
        <div style="display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 2rem;">
          ${cs.docUrl ? `<a href="${cs.docUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="font-size: 0.85rem;">📄 View Official Document ↗</a>` : ''}
          ${cs.presentationUrl ? `<a href="${cs.presentationUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark" style="font-size: 0.85rem;">📊 View Presentation Deck ↗</a>` : ''}
        </div>
      ` : ''}

      <div style="margin-bottom: 2rem;">
        <h4 style="font-size: 1.05rem; color: var(--color-text-dark); margin-bottom: 0.75rem; text-transform: uppercase;">Key Deliverables</h4>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
          ${cs.workDelivered.map(w => `
            <div style="font-size: 0.875rem; font-weight: 600; color: var(--color-text-dark); background: var(--color-surface-muted); padding: 0.75rem 1rem; border-radius: var(--radius-sm);">
              ✦ ${w}
            </div>
          `).join('')}
        </div>
      </div>

      <div style="background: rgba(217, 35, 35, 0.06); border: 1px solid rgba(217, 35, 35, 0.2); padding: 1.5rem; border-radius: var(--radius-md); margin-bottom: 2rem;">
        <h4 style="font-size: 0.95rem; color: var(--color-red); text-transform: uppercase; margin-bottom: 0.5rem;">Strategic Impact</h4>
        <p style="color: var(--color-text-dark); font-weight: 500; line-height: 1.6; font-size: 0.925rem;">${cs.impact}</p>
      </div>

      <a href="#contact" onclick="closeModal()" class="btn btn-outline-dark" style="width: 100%;">
        Discuss Similar Strategic Initiative →
      </a>
    </div>
  `;

  openModal(html);
};

/* Team Modal Handler */
window.openTeamModal = function(memberName) {
  const member = BRAND_DATA.team.find(m => m.name === memberName);
  if (!member) return;

  const html = `
    <div>
      <span class="section-tag">${member.title}</span>
      <h2 style="font-size: 2.25rem; margin-bottom: 0.25rem;">${member.name}</h2>
      <div style="color: var(--color-red); font-family: var(--font-display); font-weight: 700; margin-bottom: 1.5rem;">
        ${member.specialty}
      </div>

      <div style="font-size: 1rem; color: var(--color-text-body); line-height: 1.8; white-space: pre-line; background: var(--color-bg-light); padding: 1.75rem; border-radius: var(--radius-md);">
        ${member.bio}
      </div>
    </div>
  `;

  openModal(html);
};

/* ==========================================================================
   CONTACT FORM SUBMISSION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('talespin-contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('[name="name"]').value;
    const email = form.querySelector('[name="email"]').value;

    alert(`Thank you, ${name}! Your strategic enquiry has been sent to TaleSpin Studios. Our team in Kilimani, Nairobi will get back to you shortly at ${email}.`);
    form.reset();
  });
}

/* Helper Icon Selector */
function getIconSVG(name) {
  const icons = {
    'palette': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.92 0 1.7-.72 1.7-1.61 0-.43-.17-.83-.44-1.14-.28-.31-.46-.72-.46-1.18 0-.92.78-1.67 1.7-1.67h1.92c3.08 0 5.58-2.5 5.58-5.58 0-4.9-4.75-8.82-10-8.82z"/></svg>`,
    'video': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
    'trending-up': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
    'share-2': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
    'users': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    'award': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
    'pie-chart': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>`,
    'sparkles': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.4 7.2L21.6 12l-7.2 2.4L12 21.6l-2.4-7.2L2.4 12l7.2-2.4z"/></svg>`,
    'layout': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
    'building': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="9" y1="6" x2="9" y2="6.01"/><line x1="15" y1="6" x2="15" y2="6.01"/><line x1="9" y1="10" x2="9" y2="10.01"/><line x1="15" y1="10" x2="15" y2="10.01"/><line x1="9" y1="14" x2="9" y2="14.01"/><line x1="15" y1="14" x2="15" y2="14.01"/><path d="M9 22v-4h6v4"/></svg>`
  };

  return icons[name] || icons['sparkles'];
}

/* ==========================================================================
   WORLD-CLASS FEATURES (PRELOADER, CURSOR, SCROLL PROGRESS, PARALLAX, MAGNETIC)
   ========================================================================== */

function initPreloader() {
  const preloader = document.getElementById('site-preloader');
  const fill = document.getElementById('preloader-fill');
  if (!preloader || !fill) return;

  // Simulate progress
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15;
    if (progress > 90) progress = 90;
    fill.style.width = `${progress}%`;
  }, 100);

  window.addEventListener('load', () => {
    clearInterval(interval);
    fill.style.width = '100%';
    setTimeout(() => {
      preloader.classList.add('fade-out');
    }, 400);
  });
}

function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const follower = document.getElementById('custom-cursor-follower');
  if (!cursor || !follower) return;

  // Check if it's a touch device
  if (window.matchMedia("(pointer: coarse)").matches) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Smooth follow for the follower
  function render() {
    followerX += (mouseX - followerX) * 0.15;
    followerY += (mouseY - followerY) * 0.15;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);

  // Interactive hover states
  const interactives = document.querySelectorAll('a, button, .pillar-chip, .case-card, .team-card, .service-card');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('active');
      follower.classList.add('active');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('active');
      follower.classList.remove('active');
    });
  });
}

function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = `${scrollPercent}%`;
  });
}

function initParallax() {
  const heroBg = document.querySelector('.hero-bg-overlay');
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Hero background parallax
    if (heroBg && scrollY < window.innerHeight) {
      heroBg.style.transform = `translateY(${scrollY * 0.4}px)`;
    }
  });
}

function initMagneticButtons() {
  const buttons = document.querySelectorAll('.btn-primary');
  
  buttons.forEach(btn => {
    btn.classList.add('magnetic');
    
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}
