/* ============================================================
   CAFÉ TEMPLATE — main.js
   Lenis · GSAP · ScrollTrigger · Interactions
   ============================================================ */

import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/* ── 1. LENIS SMOOTH SCROLL ────────────────────────────────── */
const lenis = new Lenis({
  duration: 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 0.85,
  smoothTouch: false,
  touchMultiplier: 1.8,
});

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);
lenis.on('scroll', ScrollTrigger.update);


/* ── 2. PAGE TRANSITION ─────────────────────────────────────── */
function initPageTransitions() {
  const overlay = document.querySelector('.page-overlay');
  if (!overlay) return;

  // On load — slide the overlay upward to reveal the page
  gsap.to(overlay, {
    yPercent: -100,
    duration: 0.85,
    ease: 'power2.inOut',
    delay: 0.1,
    onComplete: () => {
      overlay.style.display = 'none';
    }
  });

  // Handle all internal link clicks
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    const isInternal = href &&
      !href.startsWith('http') &&
      !href.startsWith('//') &&
      !href.startsWith('#') &&
      !href.startsWith('tel:') &&
      !href.startsWith('mailto:') &&
      href !== '';

    if (isInternal) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        overlay.style.display = 'block';
        overlay.style.transform = 'translateY(100%)';

        gsap.to(overlay, {
          yPercent: 0,
          duration: 0.6,
          ease: 'power2.inOut',
          onComplete: () => {
            window.location.href = href;
          }
        });
      });
    }
  });
}


/* ── 3. CUSTOM CURSOR ───────────────────────────────────────── */
function initCursor() {
  const cursor = document.querySelector('.cursor');
  const dot = document.querySelector('.cursor-dot');
  if (!cursor || !dot) return;

  let mouseX = 0, mouseY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.05 });
    gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.45, ease: 'power2.out' });
  });

  // Hover states
  const hoverTargets = document.querySelectorAll('a, button, .gallery-item, .menu-card, .stack-card__cta');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hovering'));
  });

  // Dark sections — invert cursor
  const darkSections = document.querySelectorAll('.hero, .page-hero, .gallery-section, .story-excerpt, .marquee-section, .stats-bar, .story-values, .events-section, .footer');
  darkSections.forEach(section => {
    section.addEventListener('mouseenter', () => {
      cursor.classList.add('is-dark');
      dot.classList.add('is-dark');
    });
    section.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-dark');
      dot.classList.remove('is-dark');
    });
  });
}


/* ── 4. NAV SECTION THEMING ─────────────────────────────────── */
// Adds/removes .nav--light when the viewport top crosses a light section.
// Sections marked data-nav-theme="light" flip the nav to dark text + cream bg.
function initNavTheme() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const lightSections = document.querySelectorAll('[data-nav-theme="light"]');

  lightSections.forEach(section => {
    ScrollTrigger.create({
      trigger: section,
      // Fire when the section top hits the nav's approximate bottom (~70px)
      start: 'top 70px',
      end: 'bottom 70px',
      onEnter: () => nav.classList.add('nav--light'),
      onLeave: () => nav.classList.remove('nav--light'),
      onEnterBack: () => nav.classList.add('nav--light'),
      onLeaveBack: () => nav.classList.remove('nav--light'),
    });
  });
}


/* ── 5. NAVIGATION SCROLL BEHAVIOR ─────────────────────────── */
function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  ScrollTrigger.create({
    start: 'top -60',
    end: 99999,
    onToggle: ({ isActive }) => {
      nav.classList.toggle('scrolled', isActive);
    }
  });

  // Mobile hamburger
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileMenu = document.querySelector('.nav__mobile');
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    lenis.stop();

    if (!isOpen) lenis.start();
  });

  // Close mobile nav on link click
  document.querySelectorAll('.nav__mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      lenis.start();
    });
  });
}


/* ── 5. HERO ANIMATIONS ─────────────────────────────────────── */
function initHero() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

  // Eyebrow label
  tl.to('.hero__eyebrow', {
    opacity: 1, y: 0, duration: 0.8
  }, 0.4);

  // Title lines
  tl.to('.hero__title .line-inner', {
    y: '0%',
    duration: 1.2,
    stagger: 0.09,
  }, 0.55);

  // Subtitle
  tl.to('.hero__subtitle', {
    opacity: 1, y: 0, duration: 0.9
  }, 0.85);

  // CTAs
  tl.to('.btn-ghost, .btn-fill', {
    opacity: 1, y: 0, duration: 0.7, stagger: 0.1
  }, 1.05);

  // Scroll indicator
  tl.to('.hero__scroll', {
    opacity: 1, duration: 0.7
  }, 1.3);

  // Parallax on hero image as user scrolls
  gsap.to('.hero__bg img', {
    y: '18%',
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    }
  });
}


/* ── 6. STACKED CARDS PARALLAX ──────────────────────────────── */
function initStackedCards() {
  const wrapper = document.querySelector('.stack-wrapper');
  if (!wrapper) return;

  // Set wrapper height to accommodate sticky stacking
  const cards = wrapper.querySelectorAll('.stack-card');
  wrapper.style.height = `${cards.length * 100}vh`;

  // Parallax image per card
  cards.forEach((card) => {
    const img = card.querySelector('.stack-card__img-wrap img');
    if (!img) return;

    gsap.to(img, {
      yPercent: -15,
      ease: 'none',
      scrollTrigger: {
        trigger: card,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      }
    });
  });
}


/* ── 7. HORIZONTAL GALLERY SCROLL ───────────────────────────── */
function initHorizontalGallery() {
  const section = document.querySelector('.gallery-section');
  const track = document.querySelector('.gallery-track');
  const progressFill = document.querySelector('.gallery-progress__fill');
  if (!section || !track) return;

  const getScrollWidth = () => track.scrollWidth - window.innerWidth;

  // Flag so we only fire the snap once
  let snapFired = false;

  gsap.to(track, {
    x: () => -getScrollWidth(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${getScrollWidth()}`,
      pin: true,
      scrub: 1.8,
      anticipatePin: 1,
      invalidateOnRefresh: true,

      // Update the progress bar as the user scrolls through
      onUpdate: (self) => {
        if (progressFill) {
          progressFill.style.width = (self.progress * 100) + '%';
        }
      },

      // When the gallery scroll finishes and the user keeps scrolling,
      // intercept and scroll smoothly to the next section instead of
      // letting momentum carry them through
      onLeave: () => {
        if (snapFired) return;
        snapFired = true;

        const nextSection =
          document.querySelector('.stats-bar') ||
          document.querySelector('.story-excerpt') ||
          section.nextElementSibling;

        if (nextSection) {
          // scrollTo with lock:true prevents user input until the
          // animation completes, eliminating the momentum bleed-through
          lenis.scrollTo(nextSection, {
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            lock: true,
            force: true,
          });
        }
      },

      // Reset flag when user scrolls back into the gallery
      onEnterBack: () => {
        snapFired = false;
      },
    }
  });
}


/* ── 8. TEXT REVEAL ANIMATIONS ──────────────────────────────── */
function initTextReveals() {
  document.querySelectorAll('.reveal-wrap').forEach(el => {
    const inner = el.querySelector('.reveal-inner');
    if (!inner) return;

    gsap.to(inner, {
      y: '0%',
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
      }
    });
  });
}


/* ── 9. FADE-UP ELEMENTS ────────────────────────────────────── */
function initFadeUps() {
  const selectors = [
    '.intro__no', '.intro__quote', '.intro__body', '.intro__link',
    '.stat', '.menu-preview__desc', '.menu-card',
    '.location-block', '.footer__cols', '.footer__top',
    '.hours-row', '.value-card', '.story-grid__text',
    '.story-grid__img', '.story-excerpt__inner',
  ];

  selectors.forEach(sel => {
    gsap.utils.toArray(sel).forEach((el, i) => {
      gsap.from(el, {
        y: 35,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        delay: i * 0.05,
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        }
      });
    });
  });
}


/* ── 10. MENU SECTION HEADERS ───────────────────────────────── */
function initMenuAnimations() {
  gsap.utils.toArray('.menu-section__title').forEach(el => {
    gsap.from(el, {
      x: -30,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        once: true,
      }
    });
  });

  gsap.utils.toArray('.menu-item').forEach((el, i) => {
    gsap.from(el, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      delay: (i % 8) * 0.05,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        once: true,
      }
    });
  });
}


/* ── 11. STATS COUNTER ANIMATION ────────────────────────────── */
function initCounters() {
  const stats = document.querySelectorAll('[data-count]');
  stats.forEach(stat => {
    const target = stat.getAttribute('data-count');
    const isText = isNaN(parseInt(target));

    if (!isText) {
      ScrollTrigger.create({
        trigger: stat,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: parseInt(target),
            duration: 1.5,
            ease: 'power2.out',
            onUpdate: () => {
              stat.textContent = Math.round(obj.val) + (stat.dataset.suffix || '');
            }
          });
        }
      });
    }
  });
}


/* ── 12. GALLERY ITEM ENTRANCE ──────────────────────────────── */
function initGalleryEntrance() {
  // Header above the gallery track
  gsap.from('.gallery-header', {
    opacity: 0,
    y: -20,
    duration: 0.8,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.gallery-section',
      start: 'top 80%',
      once: true,
    }
  });
}


/* ── 13. FOOTER WATERMARK PARALLAX ─────────────────────────── */
function initFooterParallax() {
  const watermark = document.querySelector('.footer__bg-name');
  if (!watermark) return;

  gsap.to(watermark, {
    x: '-5%',
    ease: 'none',
    scrollTrigger: {
      trigger: '.footer',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 2,
    }
  });
}


/* ── 14. STORY EXCERPT ZOOM ─────────────────────────────────── */
function initStoryExcerpt() {
  const el = document.querySelector('.story-excerpt__watermark-text');
  if (!el) return;

  gsap.from(el, {
    scale: 0.9,
    ease: 'none',
    scrollTrigger: {
      trigger: '.story-excerpt',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 2,
    }
  });
}


/* ── 15. INTRO IMAGE PARALLAX ────────────────────────────────── */
function initIntroParallax() {
  const img = document.querySelector('.intro__img-wrap img');
  if (!img) return;

  gsap.to(img, {
    yPercent: -8,
    ease: 'none',
    scrollTrigger: {
      trigger: '.intro',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.5,
    }
  });
}


/* ── 16. INIT ALL ───────────────────────────────────────────── */
function init() {
  gsap.registerPlugin(ScrollTrigger);

  initPageTransitions();
  initCursor();
  initNavTheme();
  initNav();
  initHero();
  initStackedCards();
  initHorizontalGallery();
  initTextReveals();
  initFadeUps();
  initMenuAnimations();
  initCounters();
  initGalleryEntrance();
  initFooterParallax();
  initStoryExcerpt();
  initIntroParallax();

  // Recalculate on resize
  window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
  });
}

// Boot when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
