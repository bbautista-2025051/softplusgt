export function initGlobalUI() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Flight Progress Bar
  const progressBar = document.getElementById('flight-progress');
  let ticking = false;
  const updateProgress = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    },
    { passive: true }
  );
  window.requestAnimationFrame(updateProgress);

  // 2. Progressive Scroll Reveal
  const revealElements = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (prefersReducedMotion) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Precision Spotlight Hover on Surface Cards (desktop pointer only)
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll<HTMLElement>('.surface-card').forEach((card) => {
      card.addEventListener(
        'mousemove',
        (e: MouseEvent) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
          card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        },
        { passive: true }
      );
    });
  }

  // 4. Metric Counters with Grammatical Singular/Plural Accuracy
  const counters = document.querySelectorAll<HTMLElement>('[data-counter="true"]');
  if (counters.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          obs.unobserve(el);

          const target = Number(el.dataset.target || '0');
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
          const singular = el.dataset.singular || '';
          const plural = el.dataset.plural || '';
          const duration = 1100;
          const startTime = performance.now();

          const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.max(1, Math.round(eased * target));
            const unit = plural ? (current === 1 ? singular : plural) : suffix;
            el.textContent = `${prefix}${current}${unit}`;
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              const finalUnit = plural ? (target === 1 ? singular : plural) : suffix;
              el.textContent = `${prefix}${target}${finalUnit}`;
            }
          };

          requestAnimationFrame(step);
        });
      },
      { threshold: 0.35 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  }

  // 5. Desktop Services Mega-Menu
  const megaRoot = document.querySelector<HTMLElement>('[data-mega-root]');
  const megaToggle = document.querySelector<HTMLButtonElement>('[data-mega-toggle]');
  const megaPanel = document.querySelector<HTMLElement>('[data-mega-panel]');

  if (megaRoot && megaToggle && megaPanel) {
    let closeTimer: number | undefined;

    const setMegaOpen = (open: boolean) => {
      megaToggle.setAttribute('aria-expanded', String(open));
      megaPanel.hidden = !open;
    };

    megaToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = megaToggle.getAttribute('aria-expanded') === 'true';
      setMegaOpen(!isOpen);
    });

    megaRoot.addEventListener('mouseenter', () => {
      window.clearTimeout(closeTimer);
      if (window.innerWidth >= 1120) setMegaOpen(true);
    });

    megaRoot.addEventListener('mouseleave', () => {
      closeTimer = window.setTimeout(() => setMegaOpen(false), 160);
    });

    document.addEventListener('click', (e) => {
      if (!megaRoot.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && megaToggle.getAttribute('aria-expanded') === 'true') {
        setMegaOpen(false);
        megaToggle.focus();
      }
    });
  }

  // 6. Mobile Opaque Navigation Drawer
  const mobileDrawer = document.querySelector<HTMLElement>('[data-mobile-drawer]');
  const mobileOpenBtn = document.querySelector<HTMLButtonElement>('[data-mobile-open]');
  const mobileCloseBtn = document.querySelector<HTMLButtonElement>('[data-mobile-close]');

  const setDrawerOpen = (open: boolean) => {
    if (!mobileDrawer || !mobileOpenBtn) return;
    mobileDrawer.hidden = !open;
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileOpenBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      mobileCloseBtn?.focus();
    } else {
      mobileOpenBtn.focus();
    }
  };

  mobileOpenBtn?.addEventListener('click', () => setDrawerOpen(true));
  mobileCloseBtn?.addEventListener('click', () => setDrawerOpen(false));
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      document.body.style.overflow = '';
    });
  });

  // 7. Command Modal Search (Ctrl+K / Cmd+K)
  const cmdDialog = document.getElementById('command-modal') as HTMLDialogElement | null;
  const cmdInput = document.getElementById('cmd-search-input') as HTMLInputElement | null;
  const cmdItems = Array.from(document.querySelectorAll<HTMLElement>('[data-cmd-item]'));
  const cmdEmpty = document.getElementById('cmd-empty');

  const filterSearch = (query: string) => {
    const normalized = query.trim().toLowerCase();
    let visibleCount = 0;

    cmdItems.forEach((item, index) => {
      const haystack = item.dataset.search || '';
      const matches = normalized.length === 0 ? index < 10 : haystack.includes(normalized);
      item.hidden = !matches;
      if (matches) visibleCount++;
    });

    if (cmdEmpty) {
      cmdEmpty.hidden = visibleCount > 0;
    }
  };

  const openSearchModal = () => {
    if (!cmdDialog) return;
    if (mobileDrawer && !mobileDrawer.hidden) {
      mobileDrawer.hidden = true;
      document.body.style.overflow = '';
    }
    if (!cmdDialog.open) {
      cmdDialog.showModal();
    }
    if (cmdInput) {
      cmdInput.value = '';
      filterSearch('');
      window.setTimeout(() => cmdInput.focus(), 20);
    }
  };

  document.querySelectorAll('[data-open-search]').forEach((btn) => {
    btn.addEventListener('click', openSearchModal);
  });

  document.querySelector('[data-close-search]')?.addEventListener('click', () => {
    cmdDialog?.close();
  });

  cmdDialog?.addEventListener('click', (e) => {
    if (e.target === cmdDialog) {
      cmdDialog.close();
    }
  });

  cmdInput?.addEventListener('input', () => {
    filterSearch(cmdInput.value);
  });

  // 8. Nimbo+ Non-Intrusive Copilot Dock
  const nimboToggle = document.querySelector<HTMLButtonElement>('[data-nimbo-toggle]');
  const nimboPanel = document.querySelector<HTMLElement>('[data-nimbo-panel]');
  const nimboClose = document.querySelector<HTMLButtonElement>('[data-nimbo-close]');

  if (nimboToggle && nimboPanel) {
    const setNimboOpen = (open: boolean, remember = true) => {
      nimboPanel.hidden = !open;
      nimboToggle.setAttribute('aria-expanded', String(open));
      if (!remember) return;
      try {
        sessionStorage.setItem('sp_nimbo_open', open ? '1' : '0');
      } catch {
        // Ignore storage errors
      }
    };

    // Keep the panel out of the way on smaller screens and contact or legal pages.
    const isContactOrLegal = ['/contacto', '/privacidad', '/terminos'].some((p) =>
      window.location.pathname.startsWith(p)
    );
    let savedState: string | null = null;
    try {
      savedState = sessionStorage.getItem('sp_nimbo_open');
    } catch {
      savedState = null;
    }

    if (window.innerWidth >= 1220 && !isContactOrLegal && savedState !== '0') {
      setNimboOpen(true, false);
    }

    nimboToggle.addEventListener('click', () => {
      const isOpen = nimboToggle.getAttribute('aria-expanded') === 'true';
      setNimboOpen(!isOpen);
    });

    nimboClose?.addEventListener('click', () => setNimboOpen(false));
  }
}

// Global keyboard shortcuts registered once
let shortcutsBound = false;
export function bindGlobalShortcuts() {
  if (shortcutsBound) return;
  shortcutsBound = true;

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const cmdDialog = document.getElementById('command-modal') as HTMLDialogElement | null;
      const cmdInput = document.getElementById('cmd-search-input') as HTMLInputElement | null;
      if (cmdDialog) {
        if (cmdDialog.open) {
          cmdDialog.close();
        } else {
          cmdDialog.showModal();
          cmdInput?.focus();
        }
      }
    }

    if (e.key === 'Escape') {
      const mobileDrawer = document.querySelector<HTMLElement>('[data-mobile-drawer]');
      if (mobileDrawer && !mobileDrawer.hidden) {
        mobileDrawer.hidden = true;
        document.body.style.overflow = '';
      }
    }
  });
}
