/* =============================================================
   米国とイランの戦争 2026.4.20 - 共通 JS
   ============================================================= */

// ----- Drawer (Side menu) -----
(function initDrawer() {
  const btn = document.querySelector('[data-drawer-open]');
  const close = document.querySelector('[data-drawer-close]');
  const backdrop = document.querySelector('[data-drawer-backdrop]');
  const drawer = document.querySelector('[data-drawer]');

  if (!btn || !drawer) return;

  function open() {
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeFn() {
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  btn.addEventListener('click', open);
  if (close) close.addEventListener('click', closeFn);
  if (backdrop) backdrop.addEventListener('click', closeFn);

  // Close on esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeFn();
  });
})();

// ----- Accordion -----
(function initAccordion() {
  const heads = document.querySelectorAll('.acc__head');
  heads.forEach((h) => {
    h.addEventListener('click', () => {
      const acc = h.closest('.acc');
      const body = acc.querySelector('.acc__body');
      const isOpen = acc.classList.contains('is-open');

      if (isOpen) {
        body.style.maxHeight = '0px';
        acc.classList.remove('is-open');
      } else {
        acc.classList.add('is-open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
})();

// ----- Tabs -----
(function initTabs() {
  const groups = document.querySelectorAll('[data-tab-group]');
  groups.forEach((group) => {
    const tabs = group.querySelectorAll('.tab');
    const panels = document.querySelectorAll(
      `[data-tab-panel-group="${group.dataset.tabGroup}"] [data-tab-panel]`
    );

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const id = tab.dataset.tab;
        tabs.forEach((t) => t.classList.remove('is-active'));
        tab.classList.add('is-active');

        panels.forEach((p) => {
          if (p.dataset.tabPanel === id) {
            p.style.display = '';
          } else {
            p.style.display = 'none';
          }
        });
      });
    });

    // init
    const first = group.querySelector('.tab.is-active') || group.querySelector('.tab');
    if (first) first.click();
  });
})();

// ----- Reveal on scroll -----
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || els.length === 0) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -50px 0px', threshold: 0.05 }
  );
  els.forEach((el) => io.observe(el));
})();

// ----- Casualty bar animation -----
(function initCasbar() {
  const bars = document.querySelectorAll('.casbar__fill[data-pct]');
  if (!('IntersectionObserver' in window)) {
    bars.forEach((b) => (b.style.width = b.dataset.pct + '%'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const el = e.target;
          setTimeout(() => {
            el.style.width = el.dataset.pct + '%';
          }, 60);
          io.unobserve(el);
        }
      });
    },
    { threshold: 0.2 }
  );
  bars.forEach((b) => io.observe(b));
})();

// ----- Clock (current simulated date) -----
(function initClock() {
  const el = document.querySelector('[data-clock]');
  if (!el) return;
  // Show "2026-04-20" as fixed simulated date
  el.textContent = '2026.04.20';
})();
