/**
 * Trenning — Main Application Controller
 * Handles page-level interactions, scroll animations, counters, and tooltips
 */
(function () {
  'use strict';

  // ── Mobile Nav Hamburger Toggle ───────────────────────────
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileNavDrawer');

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = hamburgerBtn.classList.toggle('is-active');
      mobileDrawer.classList.toggle('is-open', isOpen);
      mobileDrawer.setAttribute('aria-hidden', !isOpen);
      hamburgerBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close drawer when a mobile nav link is clicked
    mobileDrawer.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('is-active');
        mobileDrawer.classList.remove('is-open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        hamburgerBtn.setAttribute('aria-expanded', 'false');

        // Sync active state
        mobileDrawer.querySelectorAll('.mobile-nav-link').forEach(l => l.classList.remove('active'));
        link.classList.add('active');

        // Also sync desktop nav if visible
        const desktopNav = document.querySelectorAll('.navbar-nav .nav-link');
        desktopNav.forEach(l => l.classList.remove('active'));
        const idx = Array.from(mobileDrawer.querySelectorAll('.mobile-nav-link')).indexOf(link);
        if (desktopNav[idx]) desktopNav[idx].classList.add('active');
      });
    });

    // Close drawer on outside click
    document.addEventListener('click', (e) => {
      if (!hamburgerBtn.contains(e.target) && !mobileDrawer.contains(e.target)) {
        hamburgerBtn.classList.remove('is-active');
        mobileDrawer.classList.remove('is-open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Close drawer on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        hamburgerBtn.classList.remove('is-active');
        mobileDrawer.classList.remove('is-open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ── Intersection Observer: Animate elements on scroll ─────
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.1
  };

  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        animationObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all animated elements
  document.querySelectorAll(
    '.animate-fade-in, .animate-fade-in-up, .animate-fade-in-down, .animate-slide-in-right'
  ).forEach(el => {
    animationObserver.observe(el);
  });

  // ── Counter Animation ─────────────────────────────────────
  function animateCounters() {
    const counters = document.querySelectorAll('.animate-counter');
    counters.forEach(counter => {
      const target = parseInt(counter.textContent, 10);
      if (isNaN(target)) return;

      const duration = 1200;
      const startTime = performance.now();
      const startValue = 0;

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(startValue + (target - startValue) * eased);

        counter.textContent = currentValue;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  // ── Progress Ring Animation ───────────────────────────────
  function animateProgressRings() {
    const rings = document.querySelectorAll('.completion-ring-fill, .goal-ring-fill');
    rings.forEach(ring => {
      const target = parseFloat(ring.dataset.target);
      if (isNaN(target)) return;

      const circumference = parseFloat(ring.getAttribute('stroke-dasharray'));
      // Start from full offset (no fill)
      ring.style.strokeDashoffset = circumference;

      setTimeout(() => {
        ring.style.transition = 'stroke-dashoffset 800ms ease-in-out';
        ring.style.strokeDashoffset = target;
      }, 600);
    });
  }

  // ── Wave Emoji Replay on Hover ────────────────────────────
  const waveEmoji = document.querySelector('.wave-emoji');
  if (waveEmoji) {
    waveEmoji.addEventListener('mouseenter', () => {
      waveEmoji.classList.remove('animate-wave');
      // Force reflow
      void waveEmoji.offsetWidth;
      waveEmoji.classList.add('animate-wave');
    });
  }

  // ── Card Hover Ripple Effect ──────────────────────────────
  document.querySelectorAll('.enrollment-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const image = card.querySelector('.enrollment-card-image');
      if (image) {
        image.style.filter = 'brightness(1.05)';
      }
    });

    card.addEventListener('mouseleave', () => {
      const image = card.querySelector('.enrollment-card-image');
      if (image) {
        image.style.filter = '';
      }
    });
  });

  // ── Progress Card Hover Enhancement ───────────────────────
  document.querySelectorAll('.progress-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const btn = card.querySelector('.btn');
      if (btn && btn.classList.contains('btn-outline')) {
        btn.style.borderColor = 'var(--color-primary)';
        btn.style.color = 'var(--color-primary)';
      }
    });

    card.addEventListener('mouseleave', () => {
      const btn = card.querySelector('.btn');
      if (btn && btn.classList.contains('btn-outline')) {
        btn.style.borderColor = '';
        btn.style.color = '';
      }
    });
  });

  // ── Stat Badge Hover Pulse ────────────────────────────────
  document.querySelectorAll('.stat-badge').forEach(badge => {
    badge.addEventListener('mouseenter', () => {
      const num = badge.querySelector('.stat-badge-number');
      if (num) {
        num.style.transform = 'scale(1.1)';
        num.style.transition = 'transform 200ms ease';
      }
    });

    badge.addEventListener('mouseleave', () => {
      const num = badge.querySelector('.stat-badge-number');
      if (num) {
        num.style.transform = '';
      }
    });
  });

  // ── Sidebar Arrow Animation on Hover ──────────────────────
  document.querySelectorAll('.sidebar-stat-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const number = card.querySelector('.sidebar-stat-number');
      if (number) {
        number.style.color = 'var(--color-primary)';
        number.style.transition = 'color 150ms ease';
      }
    });

    card.addEventListener('mouseleave', () => {
      const number = card.querySelector('.sidebar-stat-number');
      if (number) {
        number.style.color = '';
      }
    });
  });

  // ── Tooltip System ────────────────────────────────────────
  const tooltipEls = document.querySelectorAll('[data-tooltip]');
  let activeTooltip = null;

  tooltipEls.forEach(el => {
    el.addEventListener('mouseenter', (e) => {
      showTooltip(e.target, e.target.dataset.tooltip);
    });
    el.addEventListener('mouseleave', hideTooltip);
  });

  function showTooltip(anchor, text) {
    hideTooltip();
    const tip = document.createElement('div');
    tip.className = 'tooltip';
    tip.textContent = text;
    tip.style.cssText = `
      position: fixed;
      padding: 6px 10px;
      background: var(--color-text-primary);
      color: var(--color-text-on-primary);
      font-size: 12px;
      font-weight: 500;
      border-radius: 6px;
      white-space: nowrap;
      pointer-events: none;
      z-index: 9999;
      animation: tooltipAppear 150ms ease both;
    `;

    document.body.appendChild(tip);
    activeTooltip = tip;

    const rect = anchor.getBoundingClientRect();
    tip.style.left = `${rect.left + rect.width / 2 - tip.offsetWidth / 2}px`;
    tip.style.top = `${rect.bottom + 8}px`;
  }

  function hideTooltip() {
    if (activeTooltip) {
      activeTooltip.remove();
      activeTooltip = null;
    }
  }

  // ── Nav Active State ──────────────────────────────────────
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      // Only prevent default for placeholder links (#)
      if (link.getAttribute('href') === '#') {
        e.preventDefault();
      }
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // ── Init ──────────────────────────────────────────────────
  function init() {
    // Delay counter/ring animations for visual impact
    setTimeout(animateCounters, 300);
    setTimeout(animateProgressRings, 500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
