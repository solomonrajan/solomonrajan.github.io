/**
 * Solomon Rajan Portfolio - Google Dashboard Core Logic
 */

// Anti-Clickjacking Frame Buster
if (window.self !== window.top) {
  window.top.location.replace(window.self.location.href);
}

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // 1. Highlight Active Nav Item & Liquid Sliding Highlighter
  highlightActiveNav();
  initNavLiquidPill();

  // 2. Sidebar Toggle (Mobile)
  initSidebarToggle();

  // 3. Theme Toggle (Dark/Light Mode)
  initThemeToggle();

  // 4. Live Indian Standard Time (IST) Clock & Weather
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

  // 9. Index Design Language: Anchored In-Glass Liquid Flow & Kinetic Variable Headings
  initLiquidInteractions();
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
  document.querySelectorAll('.google-btn, .google-nav-link, .google-menu-btn, .google-fab').forEach((el) => {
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

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebar.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 900 && !sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
      sidebar.classList.remove('open');
    }
  });
}

function initThemeToggle() {
  const themeGroup = document.getElementById('theme-toggle-group');
  if (!themeGroup) return;
  
  const buttons = themeGroup.querySelectorAll('.theme-btn');
  const html = document.documentElement;
  
  function updateActiveButton(preference) {
    let activeIndex = 0;
    buttons.forEach((btn, index) => {
      if (btn.getAttribute('data-theme-value') === preference) {
        btn.classList.add('active');
        activeIndex = index;
      } else {
        btn.classList.remove('active');
      }
    });
    themeGroup.style.setProperty('--active-index', activeIndex);
  }

  const savedPreference = localStorage.getItem('solomon-theme-preference') || 'system';
  updateActiveButton(savedPreference);
  
  // Apply initial theme based on preference
  let initialTheme = savedPreference;
  if (savedPreference === 'system') {
    initialTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  html.setAttribute('data-theme', initialTheme);
  html.setAttribute('data-theme-preference', savedPreference);

  // Listen for system theme changes if set to system
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', e => {
      const currentPref = localStorage.getItem('solomon-theme-preference') || 'system';
      if (currentPref === 'system') {
        html.setAttribute('data-theme', e.matches ? 'dark' : 'light');
      }
    });
  }
  
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const value = btn.getAttribute('data-theme-value');
      localStorage.setItem('solomon-theme-preference', value);
      
      let themeToApply = value;
      if (value === 'system') {
        themeToApply = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      
      html.classList.add('theme-transitioning');
      html.setAttribute('data-theme', themeToApply);
      html.setAttribute('data-theme-preference', value);
      updateActiveButton(value);

      setTimeout(() => html.classList.remove('theme-transitioning'), 380);
    });
  });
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
  toggleBtn.addEventListener('click', (e) => { e.stopPropagation(); dropdown.classList.toggle('active'); });
  document.addEventListener('click', (e) => { if (dropdown.classList.contains('active') && !dropdown.contains(e.target) && !toggleBtn.contains(e.target)) { dropdown.classList.remove('active'); } });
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

