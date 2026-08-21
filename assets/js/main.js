/* ==========================================================================
   Technowizteam Solutions — main.js
   Progressive enhancement ONLY. Every feature on this site works without JS:
   the nav falls back to in-page links, the FAQ uses native <details>, and the
   forms post straight to Netlify with server-side validation.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   * PILOT SLOTS
   * EDIT THIS ONE NUMBER AS SLOTS FILL. Never let it show a number you
   * cannot honour. At 0 the counter switches to a waitlist message and
   * every consultation form changes its subject line to match.
   * ------------------------------------------------------------------ */
  var PILOT_SLOTS_REMAINING = 10;
  var PILOT_SLOTS_TOTAL = 10;

  var doc = document;
  var root = doc.documentElement;

  root.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- *
   * 1. Header shadow after 40px of scroll
   * ---------------------------------------------------------------- */
  var header = doc.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------------------------------------------------------------- *
   * 2. Mobile navigation — full-screen panel, focus trap, Escape to close
   * ---------------------------------------------------------------- */
  var navToggle = doc.querySelector('.nav-toggle');
  var mobileNav = doc.getElementById('mobile-nav');

  if (navToggle && mobileNav) {
    var lastFocused = null;
    var FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

    var openNav = function () {
      lastFocused = doc.activeElement;
      mobileNav.hidden = false;
      doc.body.classList.add('is-locked');
      navToggle.setAttribute('aria-expanded', 'true');
      var first = mobileNav.querySelector(FOCUSABLE);
      if (first) { first.focus(); }
    };

    var closeNav = function () {
      mobileNav.hidden = true;
      doc.body.classList.remove('is-locked');
      navToggle.setAttribute('aria-expanded', 'false');
      if (lastFocused && lastFocused.focus) { lastFocused.focus(); }
    };

    navToggle.addEventListener('click', function () {
      if (mobileNav.hidden) { openNav(); } else { closeNav(); }
    });

    var closeBtn = mobileNav.querySelector('.mobile-nav__close');
    if (closeBtn) { closeBtn.addEventListener('click', closeNav); }

    doc.addEventListener('keydown', function (e) {
      if (mobileNav.hidden) { return; }
      if (e.key === 'Escape') { closeNav(); return; }
      if (e.key !== 'Tab') { return; }

      var items = Array.prototype.filter.call(
        mobileNav.querySelectorAll(FOCUSABLE),
        function (el) { return el.offsetParent !== null; }
      );
      if (!items.length) { return; }
      var first = items[0];
      var last = items[items.length - 1];

      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    // Any link inside the panel closes it (same-page anchors need this).
    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { closeNav(); }
    });
  }

  /* ---------------------------------------------------------------- *
   * 3. Fade-and-rise on scroll, staggered 80ms across siblings
   * ---------------------------------------------------------------- */
  var reveals = doc.querySelectorAll('.reveal');
  var revealAll = function () {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add('is-visible'); });
  };

  // .reveal starts at opacity 0 once .js is set, so anything that goes wrong in
  // here would leave the page blank. Every failure path shows the content.
  try {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealAll();
    } else {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) { return; }
          var el = entry.target;
          var siblings = el.parentNode ? Array.prototype.filter.call(el.parentNode.children, function (n) {
            return n.classList && n.classList.contains('reveal');
          }) : [el];
          var index = siblings.indexOf(el);
          el.style.transitionDelay = (index > 0 ? Math.min(index, 6) * 80 : 0) + 'ms';
          el.classList.add('is-visible');
          observer.unobserve(el);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

      Array.prototype.forEach.call(reveals, function (el) { observer.observe(el); });
    }
  } catch (err) {
    revealAll();
  }

  /* ---------------------------------------------------------------- *
   * 3b. Hero video — a pause control, and no motion for anyone who has
   *     asked for less of it (WCAG 2.2.2, Pause Stop Hide).
   *     The button is injected here rather than written into the HTML so
   *     that a JS-less visitor never sees a control that cannot work.
   * ---------------------------------------------------------------- */
  var heroVideo = doc.querySelector('video[data-slot="hero-video"]');
  if (heroVideo) {
    var PLAY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><polygon points="6 4 20 12 6 20"/></svg>';
    var PAUSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';

    var toggle = doc.createElement('button');
    toggle.type = 'button';
    toggle.className = 'video-toggle';

    var syncToggle = function () {
      var playing = !heroVideo.paused;
      toggle.innerHTML = (playing ? PAUSE_ICON : PLAY_ICON) +
        '<span class="visually-hidden">' +
        (playing ? 'Pause the background video' : 'Play the background video') +
        '</span>';
      toggle.setAttribute('aria-pressed', playing ? 'false' : 'true');
    };

    toggle.addEventListener('click', function () {
      if (heroVideo.paused) { heroVideo.play(); } else { heroVideo.pause(); }
    });
    heroVideo.addEventListener('play', syncToggle);
    heroVideo.addEventListener('pause', syncToggle);

    if (reduceMotion) {
      heroVideo.removeAttribute('autoplay');
      heroVideo.pause();
    }
    syncToggle();
    if (heroVideo.parentNode) { heroVideo.parentNode.appendChild(toggle); }
  }

  /* ---------------------------------------------------------------- *
   * 4. Pilot slot counter — honest rendering only.
   *    No countdown timers, no random decrementing.
   * ---------------------------------------------------------------- */
  var slotNodes = doc.querySelectorAll('[data-slots-counter]');
  var slotsFull = PILOT_SLOTS_REMAINING <= 0;

  Array.prototype.forEach.call(slotNodes, function (node) {
    var label = node.querySelector('[data-slots-label]');
    if (!label) { return; }
    if (slotsFull) {
      node.classList.add('slots--full');
      label.textContent = 'Pilot programme full — join the waitlist';
    } else {
      label.textContent = 'Pilot slots remaining: ' + PILOT_SLOTS_REMAINING + ' of ' + PILOT_SLOTS_TOTAL;
    }
  });

  if (slotsFull) {
    // Swap CTA wording and the form subject line when the programme is full.
    Array.prototype.forEach.call(doc.querySelectorAll('[data-slots-cta]'), function (el) {
      el.textContent = 'Join the waitlist';
    });
    Array.prototype.forEach.call(doc.querySelectorAll('input[name="subject"]'), function (input) {
      input.value = 'Pilot waitlist request';
    });
    Array.prototype.forEach.call(doc.querySelectorAll('[data-slots-heading]'), function (el) {
      el.textContent = 'The pilot programme is full. Join the waitlist.';
    });
  }

  /* ---------------------------------------------------------------- *
   * 5. Form validation — inline messages, accessible, non-blocking.
   *    If this script fails, the form still posts and Netlify validates.
   * ---------------------------------------------------------------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var messageFor = function (field) {
    var label = field.getAttribute('data-label') || 'This field';
    if (field.validity && field.validity.valueMissing) {
      if (field.type === 'checkbox') { return 'Please tick this box to continue.'; }
      return label + ' is required.';
    }
    if (field.type === 'email' && field.value && !EMAIL_RE.test(field.value)) {
      return 'Please enter a valid email address, like name@example.com.';
    }
    if (field.validity && field.validity.tooShort) {
      return label + ' needs at least ' + field.minLength + ' characters.';
    }
    return label + ' is not valid yet.';
  };

  var validateField = function (field) {
    var errorId = field.getAttribute('aria-describedby');
    var errorEl = errorId ? doc.getElementById(errorId) : null;
    var valid = field.checkValidity() &&
      !(field.type === 'email' && field.value && !EMAIL_RE.test(field.value));

    if (errorEl) { errorEl.textContent = valid ? '' : messageFor(field); }
    field.setAttribute('aria-invalid', valid ? 'false' : 'true');
    return valid;
  };

  Array.prototype.forEach.call(doc.querySelectorAll('form[data-validate]'), function (form) {
    var fields = Array.prototype.slice.call(form.querySelectorAll('[required], input[type="email"]'));

    fields.forEach(function (field) {
      field.addEventListener('blur', function () { validateField(field); });
      field.addEventListener('input', function () {
        if (field.getAttribute('aria-invalid') === 'true') { validateField(field); }
      });
    });

    form.addEventListener('submit', function (e) {
      var firstBad = null;
      fields.forEach(function (field) {
        if (!validateField(field) && !firstBad) { firstBad = field; }
      });
      if (firstBad) {
        e.preventDefault();
        firstBad.focus();
        firstBad.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });

    // Turn off the browser's own bubbles; ours are inline and screen-reader friendly.
    form.setAttribute('novalidate', 'novalidate');
  });

  /* ---------------------------------------------------------------- *
   * 6. Thank-you page — serve the right blueprint from ?doc=
   * ---------------------------------------------------------------- */
  var docPicker = doc.querySelector('[data-doc-target]');
  if (docPicker) {
    var params = new URLSearchParams(window.location.search);
    var requested = params.get('doc');
    var panels = doc.querySelectorAll('[data-doc]');

    if (requested) {
      var matched = false;
      Array.prototype.forEach.call(panels, function (panel) {
        var isMatch = panel.getAttribute('data-doc') === requested;
        panel.hidden = !isMatch;
        if (isMatch) { matched = true; }
      });
      // Unknown value in the query string: fall back to offering both.
      if (!matched) {
        Array.prototype.forEach.call(panels, function (panel) { panel.hidden = false; });
      }
    }
  }

  /* ---------------------------------------------------------------- *
   * 7. Media debug mode — ?media=debug outlines and labels every slot
   * ---------------------------------------------------------------- */
  if (window.location.search.indexOf('media=debug') !== -1) {
    doc.body.classList.add('media-debug');
    // <picture> and <video> can't carry an ::after label, so mirror the slot
    // id onto the wrapper element that can.
    Array.prototype.forEach.call(doc.querySelectorAll('[data-slot]'), function (el) {
      var tag = el.tagName.toLowerCase();
      if (tag !== 'picture' && tag !== 'video') { return; }
      var parent = el.parentNode;
      if (parent && parent.nodeType === 1 && !parent.hasAttribute('data-slot')) {
        parent.setAttribute('data-slot', el.getAttribute('data-slot'));
        parent.classList.add('media-slot-wrap');
      }
    });
    var count = doc.querySelectorAll('[data-slot]').length;
    console.info('[media=debug] ' + count + ' media slots outlined on this page. See MEDIA-SWAP.md.');
  }

  /* ---------------------------------------------------------------- *
   * 8. Current year in the footer (keeps the copyright honest)
   * ---------------------------------------------------------------- */
  Array.prototype.forEach.call(doc.querySelectorAll('[data-year]'), function (el) {
    el.textContent = String(new Date().getFullYear());
  });
}());
