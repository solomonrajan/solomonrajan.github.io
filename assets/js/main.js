/**
 * Solomon Rajan Portfolio - Google Dashboard Core Logic
 */

// Anti-Clickjacking Frame Buster
if (window.self !== window.top) {
  window.top.location.replace(window.self.location.href);
}

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // 1. Mobile Drawer Portal & Toggle + Active Nav Highlighter
  initSidebarToggle();
  highlightActiveNav();
  initNavLiquidPill();

  // 3. Shared M3 Footer (all subpages matching index.html)
  initSharedFooter();

  // 4. Theme Toggle (Dark/Light Mode)
  initThemeToggle();

  // 5. Live Indian Standard Time (IST) Clock & Weather
  initLiveISTClock();

  // 5. Apps Dropdown Toggle
  if (typeof initAppsDropdown === 'function') {
    initAppsDropdown();
  }

  // 6. Profile Picture Modal
  initProfileModal();

  // 7. Force Uninstall PWA (Crucial for users with cached PWA)
  uninstallPWA();

  // 8. Index Design Language: Google AI-Era Flowing Ambient Gradient Planes
  initAmbientBackdrop();

  // 9. Index Design Language: Anchored In-Glass Liquid Flow, Water-Drop Buttons & Kinetic Headings
  initLiquidInteractions();
  initWaterDropButtons();
  initKineticHeadings();
});

function initAmbientBackdrop() {
  if (document.querySelector('.md-ambient-glow')) return;
  const glow = document.createElement('div');
  glow.className = 'md-ambient-glow';
  glow.setAttribute('aria-hidden', 'true');
  ['blue', 'green', 'yellow', 'red'].forEach((tone) => {
    const plane = document.createElement('div');
    plane.className = `md-ai-plane md-ai-plane--${tone}`;
    glow.appendChild(plane);
  });
  document.body.insertBefore(glow, document.body.firstChild);
}

function initLiquidInteractions() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.google-btn, .google-nav-link, .google-menu-btn, .google-fab, .md-icon-circle, .theme-btn, .google-app-item').forEach((el) => {
    let rafId = null;
    let latestEvent = null;
    let rect = null;

    const updateLiquid = () => {
      rafId = null;
      if (!latestEvent || !rect) return;
      const relX = latestEvent.clientX - rect.left;
      const relY = latestEvent.clientY - rect.top;
      el.style.setProperty('--liq-x', `${relX.toFixed(1)}px`);
      el.style.setProperty('--liq-y', `${relY.toFixed(1)}px`);
    };

    el.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      rect = el.getBoundingClientRect();
    });

    el.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      latestEvent = e;
      if (!rect) rect = el.getBoundingClientRect();
      if (!rafId) rafId = requestAnimationFrame(updateLiquid);
    });

    el.addEventListener('pointerleave', () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      latestEvent = null;
      rect = null;
    });
  });
}

function initWaterDropButtons() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.google-btn--water-drop').forEach((btn) => {
    const bead = btn.querySelector('.google-water-bead');
    let btnRect = null;
    let lastX = null;
    let stretchTimer = null;
    let btnTimer = null;

    const pulseButtonTension = (sx, sy) => {
      btn.style.setProperty('--btn-sx', sx.toFixed(3));
      btn.style.setProperty('--btn-sy', sy.toFixed(3));
      clearTimeout(btnTimer);
      btnTimer = setTimeout(() => {
        btn.style.setProperty('--btn-sx', '1');
        btn.style.setProperty('--btn-sy', '1');
      }, 170);
    };

    const moveBead = (clientX, isEnter) => {
      if (!bead) return;
      if (!btnRect) btnRect = btn.getBoundingClientRect();
      const bw = 64;
      const bh = 34;
      const maxX = Math.max(2, btnRect.width - bw - 2);
      const x = Math.min(maxX, Math.max(2, clientX - btnRect.left - bw / 2));
      const y = Math.round((btnRect.height - bh) / 2);

      bead.style.setProperty('--bead-x', `${x.toFixed(1)}px`);
      bead.style.setProperty('--bead-y', `${y}px`);
      bead.style.opacity = '1';

      if (isEnter || lastX === null) {
        bead.style.setProperty('--bead-sx', '1.18');
        bead.style.setProperty('--bead-sy', '0.88');
        pulseButtonTension(1.045, 0.96);
      } else {
        const dx = Math.abs(x - lastX);
        const sx = dx > 1.5 ? Math.min(1.28, 1.06 + dx * 0.015) : 1.04;
        const sy = dx > 1.5 ? Math.max(0.82, 0.96 - dx * 0.008) : 0.98;
        bead.style.setProperty('--bead-sx', sx.toFixed(2));
        bead.style.setProperty('--bead-sy', sy.toFixed(2));
      }

      clearTimeout(stretchTimer);
      stretchTimer = setTimeout(() => {
        bead.style.setProperty('--bead-sx', '1');
        bead.style.setProperty('--bead-sy', '1');
      }, 150);

      lastX = x;
    };

    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      btnRect = btn.getBoundingClientRect();
      moveBead(e.clientX, true);
    });

    btn.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      moveBead(e.clientX, false);
    });

    btn.addEventListener('pointerleave', () => {
      clearTimeout(stretchTimer);
      if (bead) {
        bead.style.opacity = '0';
        bead.style.setProperty('--bead-sx', '0.84');
        bead.style.setProperty('--bead-sy', '0.84');
      }
      pulseButtonTension(0.985, 1.015);
      btnRect = null;
      lastX = null;
    });

    btn.addEventListener('pointerdown', (e) => {
      btnRect = btn.getBoundingClientRect();
      if (e.pointerType === 'touch') moveBead(e.clientX, true);
      const ripple = document.createElement('span');
      ripple.className = 'google-water-ripple';
      ripple.style.setProperty('--rx', `${(e.clientX - btnRect.left).toFixed(1)}px`);
      ripple.style.setProperty('--ry', `${(e.clientY - btnRect.top).toFixed(1)}px`);
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    });
  });
}

function initKineticHeadings() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const html = document.documentElement;
  const kineticConfigs = {
    bloom: {
      radius: 95,
      apply: (ch, e) => {
        const wght = Math.round(600 + e * 200);
        const wdth = Math.round(92 + e * 8);
        const opsz = Math.round(24 + e * 56);
        ch.style.fontVariationSettings = `'opsz' ${opsz}, 'wdth' ${wdth}, 'wght' ${wght}`;
        ch.style.transform = e > 0.02 ? `translate3d(0, ${(-2.0 * e).toFixed(2)}px, 0)` : '';
      }
    },
    bounce: {
      radius: 90,
      apply: (ch, e) => {
        const wght = Math.round(580 + e * 220);
        const wdth = Math.round(96 - e * 14);
        const opsz = Math.round(24 + e * 72);
        ch.style.fontVariationSettings = `'opsz' ${opsz}, 'wdth' ${wdth}, 'wght' ${wght}`;
        ch.style.transform = e > 0.02 ? `translate3d(0, ${(-3.5 * e).toFixed(2)}px, 0) scale(${(1 + e * 0.07).toFixed(3)})` : '';
        ch.style.color = e > 0.45 ? 'var(--google-blue)' : '';
      }
    },
    stretch: {
      radius: 95,
      apply: (ch, e) => {
        const wght = Math.round(560 + e * 220);
        const wdth = Math.round(82 + e * 18);
        const opsz = Math.round(24 + e * 44);
        ch.style.fontVariationSettings = `'opsz' ${opsz}, 'wdth' ${wdth}, 'wght' ${wght}`;
        ch.style.transform = e > 0.02 ? `scaleX(${(1 + e * 0.06).toFixed(3)})` : '';
      }
    },
    editorial: {
      radius: 90,
      apply: (ch, e) => {
        const wght = Math.round(640 - e * 340);
        const wdth = Math.round(96 - e * 16);
        const opsz = Math.round(20 + e * 76);
        const skew = (-6 * e).toFixed(2);
        ch.style.fontVariationSettings = `'opsz' ${opsz}, 'wdth' ${wdth}, 'wght' ${wght}`;
        ch.style.transform = e > 0.02 ? `translate3d(${(1.4 * e).toFixed(2)}px, 0, 0) skewX(${skew}deg)` : '';
        ch.style.color = e > 0.5 ? 'var(--google-blue)' : '';
      }
    },
    pulse: {
      radius: 82,
      apply: (ch, e) => {
        const wght = Math.round(560 + e * 220);
        const wdth = Math.round(90 + e * 10);
        const opsz = Math.round(18 + e * 42);
        ch.style.fontVariationSettings = `'opsz' ${opsz}, 'wdth' ${wdth}, 'wght' ${wght}`;
        ch.style.transform = e > 0.02 ? `translate3d(0, ${(-1.5 * e).toFixed(2)}px, 0) scale(${(1 + e * 0.08).toFixed(3)})` : '';
      }
    },
    precision: {
      radius: 82,
      apply: (ch, e) => {
        const wght = Math.round(560 + e * 240);
        const wdth = Math.round(96 - e * 21);
        const opsz = Math.round(18 + e * 34);
        ch.style.fontVariationSettings = `'opsz' ${opsz}, 'wdth' ${wdth}, 'wght' ${wght}`;
        ch.style.transform = e > 0.02 ? `scaleY(${(1 + e * 0.07).toFixed(3)})` : '';
        ch.style.color = e > 0.45 ? 'var(--google-blue)' : '';
      }
    }
  };

  const modes = ['bloom', 'bounce', 'stretch', 'editorial', 'pulse', 'precision'];
  const headings = document.querySelectorAll('.google-page-header h1, .google-card-header h2, .google-card-header h1, [data-kinetic]');
  const mainScroller = document.querySelector('.google-main-content');

  headings.forEach((heading, idx) => {
    if (heading.children.length > 0) return;
    const mode = heading.getAttribute('data-kinetic') || modes[idx % modes.length];
    const cfg = kineticConfigs[mode];
    if (!cfg) return;

    const rawText = heading.textContent.trim();
    if (!rawText) return;
    heading.setAttribute('aria-label', rawText);
    heading.textContent = '';

    const chars = [];
    const words = rawText.split(/\s+/);
    words.forEach((word, wIdx) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'md-kinetic-word';
      wordSpan.setAttribute('aria-hidden', 'true');
      for (const letter of word) {
        const chSpan = document.createElement('span');
        chSpan.className = 'md-kinetic-char';
        chSpan.textContent = letter;
        wordSpan.appendChild(chSpan);
        chars.push(chSpan);
      }
      heading.appendChild(wordSpan);
      if (wIdx < words.length - 1) {
        heading.appendChild(document.createTextNode(' '));
      }
    });

    let kRaf = null;
    let ptrX = null;
    let ptrY = null;
    let cachedPts = null;
    const baseG = () => (html.getAttribute('data-theme') === 'dark' ? 0 : 12);

    const measurePts = () => {
      cachedPts = chars.map((ch) => {
        const r = ch.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
    };

    const invalidatePts = () => { cachedPts = null; };
    window.addEventListener('resize', invalidatePts, { passive: true });
    if (mainScroller) mainScroller.addEventListener('scroll', invalidatePts, { passive: true });

    const renderWave = () => {
      kRaf = null;
      if (ptrX === null || ptrY === null) return;
      if (!cachedPts) measurePts();
      const g = baseG();
      for (let i = 0; i < chars.length; i++) {
        const pt = cachedPts[i];
        const dist = Math.hypot(ptrX - pt.x, ptrY - pt.y);
        const t = Math.max(0, 1 - dist / cfg.radius);
        const eased = t * t * (3 - 2 * t);
        cfg.apply(chars[i], eased, g);
      }
    };

    const resetWave = () => {
      ptrX = null;
      ptrY = null;
      if (kRaf) {
        cancelAnimationFrame(kRaf);
        kRaf = null;
      }
      heading.classList.remove('is-tracking');
      chars.forEach((ch) => {
        ch.style.fontVariationSettings = '';
        ch.style.transform = '';
        ch.style.color = '';
      });
    };

    heading.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      heading.classList.add('is-tracking');
      measurePts();
    });

    heading.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      ptrX = e.clientX;
      ptrY = e.clientY;
      if (!kRaf) kRaf = requestAnimationFrame(renderWave);
    });

    heading.addEventListener('pointerleave', resetWave);

    // Touch tap variable wave ripple for mobile parity
    let touchTimers = [];
    heading.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch') return;
      touchTimers.forEach(clearTimeout);
      touchTimers = [];
      const g = baseG();
      chars.forEach((ch, idx) => {
        touchTimers.push(setTimeout(() => {
          cfg.apply(ch, 1, g);
          touchTimers.push(setTimeout(() => {
            ch.style.fontVariationSettings = '';
            ch.style.transform = '';
            ch.style.color = '';
          }, 220));
        }, idx * 22));
      });
    });
  });
}

function initVintageDoodles() {
  const container = document.querySelector('.google-main-content');
  if (!container) return;

  // Vintage ambient doodles are strictly designed for wide desktop screens with outer margins (>992px)
  // On mobile/tablet screens, cards take full width, so disable doodles to prevent card bleed and transparency
  if (window.innerWidth <= 992) return;

  // Resolve base asset path dynamically so it works from root pages (assets/images/) and subdirectories like assets/blog/ (../images/)
  let basePath = 'assets/images/';
  const scriptTag = document.querySelector('script[src*="main.js"]');
  if (scriptTag) {
    const src = scriptTag.getAttribute('src');
    if (src.startsWith('../')) {
      basePath = '../images/';
    }
  } else if (window.location.pathname.includes('/blog/') || window.location.pathname.includes('\\blog\\')) {
    basePath = '../images/';
  }

  const doodles = [
    { file: 'ksrtc-bus.jpg', alt: 'Vintage KSRTC Bus', sizeDesktop: 200 },
    { file: 'tea-stall.jpg', alt: 'Vintage Tea Stall', sizeDesktop: 180 },
    { file: 'coconut-tree.jpg', alt: 'Coconut Tree Doodle', sizeDesktop: 150 },
    { file: 'elephant.jpg', alt: 'Temple Elephant Doodle', sizeDesktop: 150 },
    { file: 'trees.jpg', alt: 'Tropical Trees Doodle', sizeDesktop: 180 },
    { file: 'houseboat-v2.jpg', alt: 'Kerala Houseboat', sizeDesktop: 200 },
    { file: 'kathakali.jpg', alt: 'Kathakali Face Mask', sizeDesktop: 180 },
    { file: 'snakeboat.jpg', alt: 'Chundan Vallam Snake Boat', sizeDesktop: 220 },
    { file: 'autorickshaw.jpg', alt: 'Indian Auto Rickshaw', sizeDesktop: 160 },
    { file: 'royal-enfield.jpg', alt: 'Vintage Royal Enfield', sizeDesktop: 160 }
  ];

  const shuffled = doodles.sort(() => 0.5 - Math.random());

  // Small timeout to ensure DOM layout is complete for accurate scrollHeight
  setTimeout(() => {
    const containerHeight = container.scrollHeight;
    
    // Track the current Y position for both columns to mathematically prevent overlap
    let leftY = 40; 
    let rightY = 160; // Stagger the right side

    shuffled.forEach((doodle) => {
      const size = doodle.sizeDesktop;
      
      // Always place on the side that is highest up
      const isLeft = leftY <= rightY;
      const topPos = isLeft ? leftY : rightY;

      // Prevent doodles from rendering past the bottom of the page content
      if (topPos + size > containerHeight - 50) {
        return; 
      }

      const img = document.createElement('img');
      img.src = `${basePath}${doodle.file}`;
      img.alt = doodle.alt;
      img.className = 'vintage-sticker';
      img.setAttribute('aria-hidden', 'true');
      img.style.width = `${size}px`;
      img.style.top = `${topPos}px`;
      img.onerror = () => { img.remove(); };

      const margin = Math.floor(Math.random() * 4) + 1; // 1% to 4% margin
      
      if (isLeft) {
        img.style.left = `${margin}%`;
        // Advance the left Y position by the image size + a strict minimum gap of 80px + random variance
        leftY += size + 80 + (Math.random() * 80); 
      } else {
        img.style.right = `${margin}%`;
        rightY += size + 80 + (Math.random() * 80);
      }

      const rotation = Math.floor(Math.random() * 30) - 15;
      img.style.transform = `rotate(${rotation}deg)`;

      container.appendChild(img);
    });
  }, 150);
}

function normalizePageName(url) {
  if (!url) return 'index';
  let path = url.split(/[?#]/)[0].split('/').filter(Boolean).pop() || 'index';
  path = path.replace(/\.html$/i, '').toLowerCase();
  if (path.startsWith('blog-post-')) return 'blog';
  return (path === '' || path === 'index') ? 'index' : path;
}

function highlightActiveNav() {
  const currentPage = normalizePageName(window.location.pathname);
  const links = document.querySelectorAll('.google-nav-link');

  links.forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:')) return;
    const targetPage = normalizePageName(href);
    
    if (targetPage === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function initNavLiquidPill() {
  const navList = document.querySelector('.google-nav-list');
  if (!navList) return;

  const links = Array.from(navList.querySelectorAll('.google-nav-link'));
  if (!links.length) return;

  const pill = document.createElement('span');
  pill.className = 'google-nav-pill';
  pill.setAttribute('aria-hidden', 'true');
  navList.insertBefore(pill, navList.firstChild);
  navList.classList.add('has-liquid-pill');

  let activeLink = links.find((l) => l.classList.contains('active')) || null;
  let currentTarget = activeLink;

  const movePillTo = (target, instant) => {
    links.forEach((l) => l.classList.toggle('is-pill-target', l === target));

    if (!target) {
      pill.style.opacity = '0';
      currentTarget = null;
      return;
    }

    if (instant) {
      pill.style.transition = 'none';
    }

    const x = target.offsetLeft;
    const y = target.offsetTop;
    const w = target.offsetWidth;
    const h = target.offsetHeight;

    pill.style.width = `${w}px`;
    pill.style.height = `${h}px`;
    pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    pill.style.opacity = '1';
    currentTarget = target;

    if (instant) {
      void pill.offsetWidth;
      pill.style.transition = '';
    }
  };

  movePillTo(activeLink, true);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (currentTarget) movePillTo(currentTarget, true);
    });
  }

  window.addEventListener('resize', () => {
    movePillTo(currentTarget || activeLink, true);
  }, { passive: true });

  const sidebarToggle = document.getElementById('sidebar-toggle');
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
      requestAnimationFrame(() => movePillTo(activeLink, true));
    });
  }

  links.forEach((link) => {
    link.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      navList.classList.add('is-hovering');
      movePillTo(link, !currentTarget);
    });

    link.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch') return;
      navList.classList.add('is-hovering');
      movePillTo(link, !currentTarget);
    });

    link.addEventListener('focus', () => {
      navList.classList.add('is-hovering');
      movePillTo(link, !currentTarget);
    });

    link.addEventListener('click', () => {
      activeLink = link;
      navList.classList.remove('is-hovering');
      movePillTo(link, false);
    });
  });

  const restoreActive = () => {
    navList.classList.remove('is-hovering');
    movePillTo(activeLink, false);
  };

  const themeGroup = navList.querySelector('.google-theme-control-container');
  if (themeGroup) {
    themeGroup.addEventListener('pointerenter', restoreActive);
  }

  navList.addEventListener('pointerleave', restoreActive);
  navList.addEventListener('focusout', (e) => {
    if (!navList.contains(e.relatedTarget)) {
      restoreActive();
    }
  });
}

function initSidebarToggle() {
  const toggleBtn = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('google-sidebar');

  if (!toggleBtn || !sidebar) return;

  const originalParent = sidebar.parentElement;
  const originalNextSibling = sidebar.nextElementSibling;

  // Portal drawer to document.body on <= 900px so frosted blur works outside .google-app-bar's backdrop root
  const syncSidebarMount = () => {
    const isMobile = window.innerWidth <= 900;
    if (isMobile) {
      if (sidebar.parentElement !== document.body) {
        document.body.appendChild(sidebar);
      }
    } else {
      sidebar.classList.remove('open');
      if (originalParent && sidebar.parentElement !== originalParent) {
        originalParent.insertBefore(sidebar, originalNextSibling);
      }
    }
  };

  syncSidebarMount();
  window.addEventListener('resize', syncSidebarMount, { passive: true });

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebar.classList.toggle('open');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') sidebar.classList.remove('open');
  });

  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 900 && !sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
      sidebar.classList.remove('open');
    }
  });
}

function showFooterToast(message) {
  if (typeof window.showSnackbar === 'function') {
    window.showSnackbar(message);
    return;
  }
  let snackbar = document.getElementById('md-shared-snackbar');
  if (!snackbar) {
    snackbar = document.createElement('div');
    snackbar.id = 'md-shared-snackbar';
    snackbar.className = 'md-snackbar';
    snackbar.setAttribute('role', 'status');
    snackbar.setAttribute('aria-live', 'polite');
    document.body.appendChild(snackbar);
  }
  snackbar.textContent = message;
  snackbar.classList.add('is-visible');
  clearTimeout(snackbar._hideTimer);
  snackbar._hideTimer = setTimeout(() => {
    snackbar.classList.remove('is-visible');
  }, 2600);
}

function initSharedFooter() {
  if (document.querySelector('footer.md-footer')) return;
  const main = document.querySelector('.google-main-content');
  if (!main) return;

  Array.from(main.children).forEach((child) => {
    if (child.tagName === 'FOOTER') child.remove();
  });

  const footer = document.createElement('footer');
  footer.className = 'md-footer';
  footer.innerHTML = `
    <div class="md-footer__meta">
      <span>&copy; 2026 Solomon Rajan</span>
      <span class="md-footer__sep">&middot;</span>
      <span>Kottayam, Kerala</span>
      <span class="md-footer__sep">&middot;</span>
      <span><span class="md-mono" id="ist-live-clock">--:--:--</span> IST</span>
      <span class="md-footer__sep">&middot;</span>
      <span id="kottayam-weather">Loading...</span>
    </div>

    <div class="md-footer__right">
      <div class="md-footer__links" aria-label="Social links">
        <a href="https://github.com/solomonrajan" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://linkedin.com/in/solomonrajan" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://liberapay.com/solomon.rajan" target="_blank" rel="noopener noreferrer">Liberapay</a>
      </div>

      <div class="md-footer__actions">
        <button type="button" class="md-icon-circle md-icon-circle--sm md-ripple-host" id="m3-share-btn" aria-label="Share or copy profile link" title="Share profile">
          <span class="material-symbols-outlined">share</span>
        </button>
        <button type="button" class="md-icon-circle md-icon-circle--sm md-ripple-host" id="m3-theme-toggle" aria-label="Switch to dark theme" title="Switch to dark theme">
          <span class="material-symbols-outlined" id="m3-theme-icon">dark_mode</span>
        </button>
      </div>
    </div>
  `;

  main.appendChild(footer);

  if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    footer.querySelectorAll('.md-ripple-host').forEach((host) => {
      host.addEventListener('pointerdown', (e) => {
        if (e.button && e.button !== 0) return;
        const rect = host.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const wave = document.createElement('span');
        wave.className = 'md-ripple-wave';
        wave.style.width = `${size}px`;
        wave.style.height = `${size}px`;
        wave.style.left = `${e.clientX - rect.left - size / 2}px`;
        wave.style.top = `${e.clientY - rect.top - size / 2}px`;
        host.appendChild(wave);
        wave.addEventListener('animationend', () => wave.remove(), { once: true });
      });
    });
  }

  const shareBtn = footer.querySelector('#m3-share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'Solomon Rajan | Officer, Labour Relations',
            text: 'People. Purpose. Progress. — HR & Labour Relations portfolio of Solomon Rajan.',
            url: window.location.href
          });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(window.location.href);
        }
        showFooterToast('Link copied to clipboard');
      } catch (err) {
        showFooterToast('Unable to copy link');
      }
    });
  }
}

function initThemeToggle() {
  const themeGroup = document.getElementById('theme-toggle-group');
  const buttons = themeGroup ? themeGroup.querySelectorAll('.theme-btn') : [];
  const footerThemeBtn = document.getElementById('m3-theme-toggle');
  const footerThemeIcon = document.getElementById('m3-theme-icon');
  if (!themeGroup && !footerThemeBtn) return;

  const html = document.documentElement;

  function syncFooterThemeButton() {
    if (!footerThemeBtn || !footerThemeIcon) return;
    const current = html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    footerThemeIcon.textContent = next === 'dark' ? 'dark_mode' : 'light_mode';
    const label = `Switch to ${next} theme`;
    footerThemeBtn.setAttribute('aria-label', label);
    footerThemeBtn.setAttribute('title', label);
  }

  let activeIndex = 0;
  let currentDropIndex = 0;
  let stretchTimer = null;

  const triggerWaterDropGlide = (targetIndex, stretchScale = 1.24) => {
    if (!themeGroup) return;
    const distance = Math.abs(targetIndex - currentDropIndex);
    currentDropIndex = targetIndex;
    themeGroup.style.setProperty('--drop-index', targetIndex);

    buttons.forEach((btn, i) => {
      btn.classList.toggle('is-drop-target', i === targetIndex);
    });

    if (distance > 0) {
      const sx = distance > 1 ? stretchScale + 0.08 : stretchScale;
      const sy = distance > 1 ? 0.80 : 0.85;
      themeGroup.style.setProperty('--drop-sx', sx.toFixed(2));
      themeGroup.style.setProperty('--drop-sy', sy.toFixed(2));
      clearTimeout(stretchTimer);
      stretchTimer = setTimeout(() => {
        themeGroup.style.setProperty('--drop-sx', '1');
        themeGroup.style.setProperty('--drop-sy', '1');
      }, 150);
    } else {
      themeGroup.style.setProperty('--drop-sx', '1.06');
      themeGroup.style.setProperty('--drop-sy', '0.95');
      clearTimeout(stretchTimer);
      stretchTimer = setTimeout(() => {
        themeGroup.style.setProperty('--drop-sx', '1');
        themeGroup.style.setProperty('--drop-sy', '1');
      }, 140);
    }
  };

  function updateActiveButton(preference) {
    buttons.forEach((btn, index) => {
      if (btn.getAttribute('data-theme-value') === preference) {
        btn.classList.add('active');
        activeIndex = index;
      } else {
        btn.classList.remove('active');
      }
    });
    if (themeGroup) {
      themeGroup.style.setProperty('--active-index', activeIndex);
      if (!themeGroup.classList.contains('is-hovering')) {
        currentDropIndex = activeIndex;
        themeGroup.style.setProperty('--drop-index', activeIndex);
        buttons.forEach((btn, i) => btn.classList.toggle('is-drop-target', i === activeIndex));
      }
    }
  }

  const savedPreference = localStorage.getItem('solomon-theme-preference') || 'system';
  updateActiveButton(savedPreference);

  let initialTheme = savedPreference;
  if (savedPreference === 'system') {
    initialTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  html.setAttribute('data-theme', initialTheme);
  html.setAttribute('data-theme-preference', savedPreference);
  syncFooterThemeButton();

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', (e) => {
      const currentPref = localStorage.getItem('solomon-theme-preference') || 'system';
      if (currentPref === 'system') {
        html.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        syncFooterThemeButton();
      }
    });
  }

  const applyThemePreference = (value) => {
    localStorage.setItem('solomon-theme-preference', value);
    let themeToApply = value;
    if (value === 'system') {
      themeToApply = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    html.classList.add('theme-transitioning');
    html.setAttribute('data-theme', themeToApply);
    html.setAttribute('data-theme-preference', value);
    updateActiveButton(value);
    syncFooterThemeButton();
    setTimeout(() => html.classList.remove('theme-transitioning'), 380);
  };

  buttons.forEach((btn, index) => {
    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || !themeGroup) return;
      themeGroup.classList.add('is-hovering');
      triggerWaterDropGlide(index, 1.24);
    });

    btn.addEventListener('focus', () => {
      if (!themeGroup) return;
      themeGroup.classList.add('is-hovering');
      triggerWaterDropGlide(index, 1.2);
    });

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (themeGroup) {
        themeGroup.classList.remove('is-hovering');
        triggerWaterDropGlide(index, 1.26);
        if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
          const ripple = document.createElement('span');
          ripple.className = 'theme-drop-ripple';
          btn.appendChild(ripple);
          ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
        }
      }
      applyThemePreference(btn.getAttribute('data-theme-value'));
    });
  });

  if (themeGroup) {
    const settleWaterDrop = () => {
      themeGroup.classList.remove('is-hovering');
      triggerWaterDropGlide(activeIndex, 1.18);
    };
    themeGroup.addEventListener('pointerleave', settleWaterDrop);
    themeGroup.addEventListener('focusout', (e) => {
      if (!themeGroup.contains(e.relatedTarget)) settleWaterDrop();
    });
  }

  if (footerThemeBtn) {
    footerThemeBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      applyThemePreference(current === 'dark' ? 'light' : 'dark');
    });
  }
}

function initLiveISTClock() {
  const clockEl = document.getElementById('ist-live-clock');
  const weatherEl = document.getElementById('kottayam-weather');
  if (!clockEl) return;

  const istFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });

  function updateClock() {
    try {
      const now = new Date();
      clockEl.textContent = `${istFormatter.format(now)}`;
    } catch (e) {
      // Fallback
      clockEl.textContent = new Date().toLocaleTimeString();
    }
  }

  function getWeatherMetadata(code, isDay) {
    switch (code) {
      case 0: return { icon: isDay ? 'clear_day' : 'clear_night', desc: isDay ? 'Clear' : 'Clear Night' };
      case 1:
      case 2: return { icon: isDay ? 'partly_cloudy_day' : 'partly_cloudy_night', desc: 'Partly Cloudy' };
      case 3: return { icon: 'cloudy', desc: 'Cloudy' };
      case 45:
      case 48: return { icon: 'foggy', desc: 'Foggy' };
      case 51: case 53: case 55: case 56: case 57: return { icon: 'rainy', desc: 'Drizzle' };
      case 61: case 63: case 65: case 66: case 67: case 80: case 81: case 82: return { icon: 'rainy', desc: 'Rainy' };
      case 71: case 73: case 75: case 77: return { icon: 'snowing', desc: 'Snow' };
      case 95: case 96: case 99: return { icon: 'thunderstorm', desc: 'Thunderstorm' };
      default: return { icon: isDay ? 'clear_day' : 'cloudy', desc: 'Clear' };
    }
  }

  async function fetchKottayamWeather() {
    if (!weatherEl) return;
    try {
      const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=9.5916&longitude=76.5222&current=temperature_2m,is_day,weather_code&timezone=Asia%2FKolkata');
      if (!response.ok) throw new Error(`Weather fetch failed`);
      const data = await response.json();
      if (data && data.current) {
        const temp = Math.round(data.current.temperature_2m);
        const code = data.current.weather_code || 0;
        const isDay = data.current.is_day === 1;
        const meta = getWeatherMetadata(code, isDay);
        
        weatherEl.textContent = '';
        const wrapper = document.createElement('span');
        wrapper.style.cssText = 'display:flex; align-items:center; gap:8px;';
        wrapper.textContent = `${meta.desc}, ${temp}°C `;
        const icon = document.createElement('span');
        icon.className = 'material-symbols-outlined';
        icon.style.cssText = 'font-size: 18px;';
        icon.textContent = meta.icon;
        wrapper.appendChild(icon);
        weatherEl.appendChild(wrapper);
      }
    } catch (err) {
      console.warn('Unable to load live Kottayam weather:', err);
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
  fetchKottayamWeather();
  setInterval(fetchKottayamWeather, 300000); // 5 mins
}

function initAppsDropdown() {
  const toggleBtn = document.getElementById('google-apps-toggle');
  const dropdown = document.getElementById('google-apps-dropdown');
  if (!toggleBtn || !dropdown) return;

  // Move outside .google-app-bar backdrop/transform root so card frosted blur works over page content
  if (dropdown.parentElement !== document.body) {
    document.body.appendChild(dropdown);
  }

  // Water-drop fluid floating highlight inside .google-apps-grid
  const grid = dropdown.querySelector('.google-apps-grid');
  const items = grid ? Array.from(grid.querySelectorAll('.google-app-item')) : [];
  let drop = null;
  let lastX = null;
  let lastY = null;
  let stretchTimer = null;
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (grid && items.length) {
    drop = document.createElement('span');
    drop.className = 'google-apps-drop';
    drop.setAttribute('aria-hidden', 'true');
    grid.insertBefore(drop, grid.firstChild);

    const moveAppDrop = (item) => {
      const x = item.offsetLeft;
      const y = item.offsetTop;
      const w = item.offsetWidth;
      const h = item.offsetHeight;

      items.forEach((it) => it.classList.toggle('is-drop-target', it === item));
      drop.style.width = `${w}px`;
      drop.style.height = `${h}px`;
      drop.style.setProperty('--drop-x', `${x}px`);
      drop.style.setProperty('--drop-y', `${y}px`);

      if (lastX === null) {
        drop.style.setProperty('--drop-sx', '0.86');
        drop.style.setProperty('--drop-sy', '0.86');
        requestAnimationFrame(() => {
          drop.style.opacity = '1';
          drop.style.setProperty('--drop-sx', '1');
          drop.style.setProperty('--drop-sy', '1');
        });
      } else {
        drop.style.opacity = '1';
        const dx = Math.abs(x - lastX);
        const dy = Math.abs(y - lastY);
        if (dx > 2 || dy > 2) {
          const sx = dx >= dy ? 1.15 : 0.90;
          const sy = dx >= dy ? 0.88 : 1.14;
          drop.style.setProperty('--drop-sx', sx.toFixed(2));
          drop.style.setProperty('--drop-sy', sy.toFixed(2));
          clearTimeout(stretchTimer);
          stretchTimer = setTimeout(() => {
            drop.style.setProperty('--drop-sx', '1');
            drop.style.setProperty('--drop-sy', '1');
          }, 150);
        }
      }

      lastX = x;
      lastY = y;
    };

    const clearAppDrop = () => {
      clearTimeout(stretchTimer);
      items.forEach((it) => it.classList.remove('is-drop-target'));
      drop.style.opacity = '0';
      lastX = null;
      lastY = null;
    };

    items.forEach((item) => {
      item.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'touch') return;
        moveAppDrop(item);
      });
      item.addEventListener('focus', () => moveAppDrop(item));
      item.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'touch') moveAppDrop(item);
        if (!prefersReduced) {
          const ripple = document.createElement('span');
          ripple.className = 'theme-drop-ripple';
          item.appendChild(ripple);
          ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
        }
      });
    });

    grid.addEventListener('pointerleave', clearAppDrop);
    grid.addEventListener('focusout', (e) => {
      if (!grid.contains(e.relatedTarget)) clearAppDrop();
    });
  }

  const closeDropdown = () => {
    dropdown.classList.remove('active');
    if (drop) {
      items.forEach((it) => it.classList.remove('is-drop-target'));
      drop.style.opacity = '0';
      lastX = null;
      lastY = null;
    }
  };

  const positionDropdown = () => {
    const rect = toggleBtn.getBoundingClientRect();
    const top = Math.round(rect.bottom + 12);
    const right = Math.max(12, Math.round(window.innerWidth - rect.right));
    dropdown.style.top = `${top}px`;
    dropdown.style.right = `${right}px`;
  };

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const opening = !dropdown.classList.contains('active');
    if (opening) {
      positionDropdown();
      dropdown.classList.add('active');
    } else {
      closeDropdown();
    }
  });

  window.addEventListener('resize', () => {
    if (dropdown.classList.contains('active')) positionDropdown();
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDropdown();
  });

  document.addEventListener('click', (e) => {
    if (dropdown.classList.contains('active') && !dropdown.contains(e.target) && !toggleBtn.contains(e.target)) {
      closeDropdown();
    }
  });
}

function initProfileModal() {
  const avatarRing = document.querySelector('.google-avatar-ring');
  if (!avatarRing) return;

  const avatarImg = avatarRing.querySelector('img');
  if (!avatarImg) return;

  const modal = document.createElement('div');
  modal.className = 'google-profile-modal-overlay';
  modal.id = 'profile-modal';
  modal.style.display = 'none';

  const modalInner = document.createElement('div');
  modalInner.className = 'google-profile-modal';

  const header = document.createElement('div');
  header.className = 'google-profile-modal-header';
  
  const h2 = document.createElement('h2');
  h2.style.cssText = 'display: flex; align-items: center; justify-content: center; gap: 6px; text-align: center; width: 100%;';
  h2.textContent = 'Certified Labour Welfare Officer ';
  
  const icon = document.createElement('span');
  icon.className = 'material-symbols-outlined';
  icon.style.cssText = 'color: #0f9d58; font-size: 24px;';
  icon.textContent = 'verified';
  
  h2.appendChild(icon);
  header.appendChild(h2);

  const body = document.createElement('div');
  body.className = 'google-profile-modal-body';
  body.style.cssText = 'display: flex; flex-direction: column; align-items: center;';
  
  const img = document.createElement('img');
  img.src = avatarImg.src;
  img.alt = 'Profile';
  img.className = 'google-profile-modal-img';

  const p = document.createElement('p');
  p.style.cssText = 'margin-top: 12px; color: var(--google-text-secondary); font-size: 18px; text-align: center; font-weight: 500;';
  p.textContent = 'Solomon Rajan';

  body.appendChild(img);
  body.appendChild(p);

  modalInner.appendChild(header);
  modalInner.appendChild(body);
  modal.appendChild(modalInner);

  document.body.appendChild(modal);

  avatarRing.style.cursor = 'pointer';
  avatarRing.addEventListener('click', (e) => {
    e.stopPropagation();
    modal.style.display = 'flex';
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });
}

function uninstallPWA() {
  // Unregister all service workers
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(function(registrations) {
      for (let registration of registrations) {
        registration.unregister().then(function(boolean) {
          console.log('Service worker unregistered:', boolean);
        });
      }
    });
  }

  // Clear all caches
  if ('caches' in window) {
    caches.keys().then(function(keyList) {
      return Promise.all(keyList.map(function(key) {
        return caches.delete(key).then(function(boolean) {
          console.log('Cache deleted:', key, boolean);
        });
      }));
    });
  }
}

