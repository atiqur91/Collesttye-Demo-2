/**
 * Colle$ttye lightweight client enhancements:
 * - Hero & Discography pill-tab switching
 * - Year filter pills on /music/
 * - Click-to-play lazy YouTube embeds
 * - Impact stat count-up + scroll motion observer
 * - Mobile drawer navigation & hero loop motion toggle
 * - Client-side validation for Gang RSVP and Booking forms
 */

function initTabs() {
  const tabButtons = document.querySelectorAll('[data-tab-group][data-tab-target]');
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.getAttribute('data-tab-group');
      const targetId = btn.getAttribute('data-tab-target');

      document.querySelectorAll(`[data-tab-group="${group}"]`).forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      document.querySelectorAll(`[data-tab-panel="${group}"]`).forEach((panel) => {
        const show = panel.id === targetId;
        panel.classList.toggle('is-active', show);
        panel.hidden = !show;
      });
    });
  });
}

function initCatalogFilter() {
  const buttons = document.querySelectorAll('[data-filter-year]');
  const cards = document.querySelectorAll('[data-release-year]');
  const countEl = document.getElementById('catalog-count');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const year = btn.getAttribute('data-filter-year');
      buttons.forEach((b) => b.classList.toggle('is-active', b === btn));

      let visible = 0;
      cards.forEach((card) => {
        const match = year === 'All' || card.getAttribute('data-release-year') === year;
        card.hidden = !match;
        if (match) visible += 1;
      });

      if (countEl) {
        countEl.textContent = `${visible} RELEASE${visible === 1 ? '' : 'S'}`;
      }
    });
  });
}

function initLazyYouTube() {
  document.querySelectorAll('[data-yt-id]').forEach((card) => {
    const btn = card.querySelector('.video-play-btn');
    const media = card.querySelector('.video-card__media');
    const videoId = card.getAttribute('data-yt-id');
    const title = card.getAttribute('data-yt-title') || 'Colle$ttye music video';
    if (!btn || !media || !videoId) return;

    btn.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
      iframe.title = title;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      media.innerHTML = '';
      media.appendChild(iframe);
    });
  });
}

function initHeroMotionToggle() {
  const video = document.querySelector('[data-hero-video]');
  const toggle = document.querySelector('[data-motion-toggle]');
  if (!video) return;

  // Slow down fast music-video edits to a heavier, moody cinematic pace
  const applySlowRate = () => {
    video.playbackRate = 0.45;
  };
  video.addEventListener('loadedmetadata', applySlowRate);
  video.addEventListener('play', applySlowRate);
  applySlowRate();

  if (!toggle) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    video.pause();
    toggle.textContent = '▶ Play Video';
    toggle.setAttribute('aria-pressed', 'true');
  }

  toggle.addEventListener('click', () => {
    if (video.paused) {
      video.play().then(applySlowRate).catch(() => {});
      toggle.textContent = '❚❚ Pause Video';
      toggle.setAttribute('aria-pressed', 'false');
    } else {
      video.pause();
      toggle.textContent = '▶ Play Video';
      toggle.setAttribute('aria-pressed', 'true');
    }
  });
}

function initTracklistToggle() {
  const btn = document.querySelector('[data-tracklist-toggle]');
  const drawer = document.getElementById('ms50-drawer');
  if (!btn || !drawer) return;

  btn.addEventListener('click', () => {
    const isHidden = drawer.hidden;
    drawer.hidden = !isHidden;
    btn.setAttribute('aria-expanded', String(isHidden));
  });
}

function initImpactObserver() {
  const stickyWrap = document.querySelector('.impact-sticky-wrap');
  const counters = document.querySelectorAll('[data-count-target]');
  if (!stickyWrap && !counters.length) return;

  const animateValue = (el) => {
    if (el.dataset.counted === '1') return;
    el.dataset.counted = '1';

    const target = parseFloat(el.getAttribute('data-count-target') || '0');
    const decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
    const suffix = el.getAttribute('data-count-suffix') || '';
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = (target * eased).toFixed(decimals);
      el.textContent = `${val}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === stickyWrap) {
            stickyWrap.classList.add('is-inview');
          }
          entry.target.querySelectorAll('[data-count-target]').forEach(animateValue);
        });
      },
      { threshold: 0.25 }
    );
    if (stickyWrap) observer.observe(stickyWrap);
  }
}

function initMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const openBtns = document.querySelectorAll('[data-menu-toggle]');
  const closeBtn = document.querySelector('[data-menu-close]');
  if (!drawer || !openBtns.length) return;

  const setOpen = (isOpen) => {
    drawer.hidden = !isOpen;
    document.body.style.overflow = isOpen ? 'hidden' : '';
    openBtns.forEach((b) => b.setAttribute('aria-expanded', String(isOpen)));
  };

  openBtns.forEach((btn) => btn.addEventListener('click', () => setOpen(true)));
  if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
  drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
  });
}

function initSideShare() {
  const btn = document.querySelector('[data-share-site]');
  if (!btn) return;
  const toast = btn.querySelector('.side-dock-toast');

  btn.addEventListener('click', async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url: shareUrl });
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // Ignore canceled share dialogs
    }

    if (toast) {
      toast.hidden = false;
      setTimeout(() => {
        toast.hidden = true;
      }, 1800);
    }
  });
}
function initForms() {
  document.querySelectorAll('[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = form.querySelector('input[type="email"]');
      const feedback = form.querySelector('.form-feedback');
      const kind = form.getAttribute('data-demo-form');
      if (!emailInput || !feedback) return;

      const email = emailInput.value.trim();
      if (!email || !email.includes('@')) {
        feedback.textContent = 'Please enter a valid email address.';
        emailInput.focus();
        return;
      }

      if (typeof window.gtag === 'function') {
        window.gtag('event', 'form_submit', { form_kind: kind });
      }
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Lead', { content_name: kind });
      }

      if (kind === 'gang' || kind === 'live-rsvp') {
        const city = form.querySelector('select[name="city"]')?.value || 'your city';
        feedback.textContent = `You’re on the list for ${city} drops & tour alerts. (Connect your ESP / WhatsApp webhook before launch.)`;
      } else {
        feedback.textContent = 'Request captured! Connect Formspree / Framer / backend endpoint to route enquiries to @flipside.org.in.';
      }
      form.reset();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initCatalogFilter();
  initLazyYouTube();
  initHeroMotionToggle();
  initTracklistToggle();
  initImpactObserver();
  initMobileDrawer();
  initSideShare();
  initForms();
});
