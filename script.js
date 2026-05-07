/* ═══════════════════════════════════════════════
   ABC PLUMBING — script.js
   ═══════════════════════════════════════════════ */

'use strict';

/* ── NAVBAR SCROLL ── */
(function () {
  var navbar = document.getElementById('navbar');
  if (!navbar) return;
  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
})();

/* ── HAMBURGER MOBILE MENU ── */
(function () {
  var hamburger = document.getElementById('hamburger');
  var navLinks  = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', function (e) {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    }
  });
})();

/* ── SMOOTH SCROLL ── */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var id = this.getAttribute('href').slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      var navH = parseInt(
        getComputedStyle(document.documentElement).getPropertyValue('--nav-h')
      ) || 70;
      /* Account for emergency banner (~40px) + navbar height */
      var offset = navH + 44;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    });
  });
})();

/* ── SCROLL REVEAL ── */
(function () {
  var items = [];

  function register() {
    document.querySelectorAll(
      '.service-card, .why-card, .review-card, .area-chip, .contact-card, .contact-big-btn, ' +
      '.gallery-section, .new-home-content, .new-home-visual, .section-header'
    ).forEach(function (el) {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
        items.push(el);
      }
    });
    /* stagger grid cards */
    document.querySelectorAll('.service-card').forEach(function (c, i) {
      c.style.transitionDelay = (i % 3) * 0.07 + 's';
    });
    document.querySelectorAll('.why-card').forEach(function (c, i) {
      c.style.transitionDelay = (i % 4) * 0.07 + 's';
    });
    document.querySelectorAll('.review-card').forEach(function (c, i) {
      c.style.transitionDelay = i * 0.1 + 's';
    });
  }

  function check() {
    var h = window.innerHeight;
    items.forEach(function (el) {
      if (!el.classList.contains('visible') && el.getBoundingClientRect().top < h - 60) {
        el.classList.add('visible');
      }
    });
  }

  register();
  check();
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check, { passive: true });
})();

/* ── ACTIVE NAV LINK ── */
(function () {
  var ids   = ['home', 'services', 'gallery', 'why-us', 'areas', 'new-home', 'contact'];
  var links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', function () {
    var scrollY = window.scrollY + 120;
    var active  = ids[0];
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) active = id;
    });
    links.forEach(function (link) {
      var href = link.getAttribute('href');
      var isActive = href === '#' + active;
      link.style.color = isActive ? 'var(--navy)' : '';
      link.style.background = isActive ? 'var(--blue-xpale)' : '';
    });
  }, { passive: true });
})();

/* ── MARQUEE PAUSE ON HOVER ── */
(function () {
  var strip = document.querySelector('.marquee-strip');
  var track = document.querySelector('.marquee-track');
  if (!strip || !track) return;
  strip.addEventListener('mouseenter', function () { track.style.animationPlayState = 'paused'; });
  strip.addEventListener('mouseleave', function () { track.style.animationPlayState = 'running'; });
})();

/* ── FAQ ACCORDION ── */
(function () {
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item    = btn.closest('.faq-item');
      var isOpen  = item.classList.contains('open');

      /* Close all open items */
      document.querySelectorAll('.faq-item.open').forEach(function (el) {
        el.classList.remove('open');
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      /* Toggle clicked item */
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

/* ── CONTACT FORM ── */
(function () {
  var form       = document.getElementById('contactForm');
  var submitBtn  = document.getElementById('submitBtn');
  var successMsg = document.getElementById('formSuccess');
  if (!form) return;

  function showErr(el)  { el.classList.add('error'); }
  function clearErr(el) { el.classList.remove('error'); }

  form.querySelectorAll('input, textarea').forEach(function (el) {
    el.addEventListener('input', function () { clearErr(el); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name    = form.querySelector('#name');
    var phone   = form.querySelector('#phone');
    var message = form.querySelector('#message');
    var service = form.querySelector('#service');

    [name, phone, message].forEach(clearErr);
    var valid = true;
    if (!name.value.trim())    { showErr(name);    valid = false; }
    if (!phone.value.trim())   { showErr(phone);   valid = false; }
    if (!message.value.trim()) { showErr(message); valid = false; }
    if (!valid) return;

    var waText = [
      '*New Plumbing Enquiry – ABC Plumbing*', '',
      '*Name:* '    + name.value.trim(),
      '*Phone:* '   + phone.value.trim(),
      service && service.value ? '*Service:* ' + service.value : null,
      '', '*Message:*', message.value.trim()
    ].filter(function (l) { return l !== null; }).join('\n');

    submitBtn.disabled = true;
    var btnText   = submitBtn.querySelector('.btn-text');
    var btnLoader = submitBtn.querySelector('.btn-loader');
    if (btnText)   btnText.style.display   = 'none';
    if (btnLoader) btnLoader.style.display = 'inline';

    setTimeout(function () {
      submitBtn.disabled = false;
      if (btnText)   btnText.style.display   = 'inline';
      if (btnLoader) btnLoader.style.display = 'none';
      if (successMsg) successMsg.style.display = 'block';

      /* WHATSAPP: Replace 27123456789 with your actual WhatsApp number */
      window.open('https://wa.me/27123456789?text=' + encodeURIComponent(waText), '_blank', 'noopener,noreferrer');
      form.reset();
      if (successMsg) successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 800);
  });
})();/* ══════════════════════
   GALLERY CAROUSEL — FADE INFINITE LOOP
   Slides are stacked (position:absolute). Only the active slide
   is opacity:1. No translate, no clones, no jump, no flash.
══════════════════════ */
(function () {
  var wrap     = document.getElementById('carouselTrack');
  var prevBtn  = document.getElementById('carouselPrev');
  var nextBtn  = document.getElementById('carouselNext');
  var dotsWrap = document.getElementById('carouselDots');
  var carousel = document.getElementById('carousel');

  if (!wrap || !prevBtn || !nextBtn) return;

  var slides    = Array.prototype.slice.call(wrap.querySelectorAll('.carousel-slide'));
  var total     = slides.length;
  if (total === 0) return;

  var current   = 0;
  var autoTimer = null;
  var playing   = true;
  var busy      = false;

  /* ── Stack all slides on top of each other ── */
  wrap.style.position = 'relative';
  wrap.style.overflow = 'hidden';

  /* measure the tallest slide so the wrapper has height */
  function setWrapHeight() {
    var max = 0;
    slides.forEach(function (s) {
      s.style.position = 'absolute';
      s.style.top      = '0';
      s.style.left     = '0';
      s.style.width    = '100%';
      s.style.opacity  = '0';
      s.style.transition = 'opacity 0.6s ease';
      s.style.pointerEvents = 'none';
      if (s.offsetHeight > max) max = s.offsetHeight;
    });
    wrap.style.height = max + 'px';
  }

  /* show first slide immediately */
  function showSlide(idx, animate) {
    slides.forEach(function (s, i) {
      if (i === idx) {
        s.style.transition    = animate ? 'opacity 0.6s ease' : 'none';
        s.style.opacity       = '1';
        s.style.pointerEvents = 'auto';
        s.style.zIndex        = '2';
      } else {
        s.style.transition    = animate ? 'opacity 0.6s ease' : 'none';
        s.style.opacity       = '0';
        s.style.pointerEvents = 'none';
        s.style.zIndex        = '1';
      }
    });
    current = idx;
    updateDots();
    if (animate) {
      busy = true;
      setTimeout(function () { busy = false; }, 650);
    }
  }

  /* ── dots ── */
  var dots = [];
  if (dotsWrap) {
    slides.forEach(function (_, i) {
      (function (i) {
        var dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
        dot.addEventListener('click', function () {
          if (busy || i === current) return;
          showSlide(i, true);
          resetAuto();
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      }(i));
    });
  }

  function updateDots() {
    dots.forEach(function (d, i) { d.classList.toggle('active', i === current); });
  }

  /* ── next / prev ── */
  function next() {
    if (busy) return;
    showSlide((current + 1) % total, true);
  }
  function prev() {
    if (busy) return;
    showSlide((current - 1 + total) % total, true);
  }

  prevBtn.disabled = false;
  nextBtn.disabled = false;
  prevBtn.addEventListener('click', function () { prev(); resetAuto(); });
  nextBtn.addEventListener('click', function () { next(); resetAuto(); });

  /* ── auto-play ── */
  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(function () { if (playing) next(); }, 5000);
  }
  function resetAuto() { if (playing) startAuto(); }

  if (carousel) {
    carousel.addEventListener('mouseenter', function () { playing = false; });
    carousel.addEventListener('mouseleave', function () { playing = true;  });
  }

  /* ── keyboard ── */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft')  { prev(); resetAuto(); }
    if (e.key === 'ArrowRight') { next(); resetAuto(); }
  });

  /* ── touch / drag ── */
  var dragStart = null, dragDelta = 0, dragging = false;
  function onDown(e) {
    dragStart = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
    dragging  = true;
    playing   = false;
    if (carousel) carousel.classList.add('grabbing');
  }
  function onMove(e) {
    if (!dragging) return;
    dragDelta = (e.type === 'touchmove' ? e.touches[0].clientX : e.clientX) - dragStart;
  }
  function onUp() {
    if (!dragging) return;
    dragging = false;
    if (carousel) carousel.classList.remove('grabbing');
    if (Math.abs(dragDelta) > 50) { if (dragDelta < 0) next(); else prev(); }
    dragStart = null; dragDelta = 0;
    playing = true;
    resetAuto();
  }
  if (carousel) {
    carousel.addEventListener('mousedown',  onDown);
    carousel.addEventListener('touchstart', onDown, { passive: true });
  }
  window.addEventListener('mousemove', onMove);
  window.addEventListener('touchmove', onMove, { passive: true });
  window.addEventListener('mouseup',   onUp);
  window.addEventListener('touchend',  onUp);

  /* ── resize: recalculate height ── */
  window.addEventListener('resize', setWrapHeight, { passive: true });

  /* ── preload all background images then init ── */
  var imgDivs = Array.prototype.slice.call(wrap.querySelectorAll('.slide-img'));
  var urls = [];
  imgDivs.forEach(function (div) {
    var bg    = div.style.backgroundImage || window.getComputedStyle(div).backgroundImage;
    var match = bg.match(/url\(["\']?([^"\'\)]+)["\']?\)/);
    if (match && match[1]) urls.push(match[1]);
  });
  var unique = urls.filter(function (v, i, a) { return a.indexOf(v) === i; });

  wrap.style.opacity = '0';

  var loadedCount = 0;
  function onReady() {
    loadedCount++;
    if (loadedCount >= unique.length) {
      wrap.style.opacity = '1';
      setWrapHeight();
      showSlide(0, false);
      startAuto();
    }
  }

  if (unique.length === 0) {
    wrap.style.opacity = '1';
    setWrapHeight();
    showSlide(0, false);
    startAuto();
  } else {
    unique.forEach(function (src) {
      var img     = new Image();
      img.onload  = onReady;
      img.onerror = onReady;
      img.src     = src;
    });
  }
})();

/* ── SCROLL REVEAL ── */
(function () {
  var items = [];

  function register() {
    document.querySelectorAll(
      '.service-card, .why-card, .review-card, .area-chip, .contact-card, .contact-big-btn, ' +
      '.gallery-section, .new-home-content, .new-home-visual, .section-header'
    ).forEach(function (el) {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
        items.push(el);
      }
    });
    /* stagger grid cards */
    document.querySelectorAll('.service-card').forEach(function (c, i) {
      c.style.transitionDelay = (i % 3) * 0.07 + 's';
    });
    document.querySelectorAll('.why-card').forEach(function (c, i) {
      c.style.transitionDelay = (i % 4) * 0.07 + 's';
    });
    document.querySelectorAll('.review-card').forEach(function (c, i) {
      c.style.transitionDelay = i * 0.1 + 's';
    });
  }

  function check() {
    var h = window.innerHeight;
    items.forEach(function (el) {
      if (!el.classList.contains('visible') && el.getBoundingClientRect().top < h - 60) {
        el.classList.add('visible');
      }
    });
  }

  register();
  check();
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check, { passive: true });
})();

/* ── ACTIVE NAV LINK ── */
(function () {
  var ids   = ['home', 'services', 'gallery', 'why-us', 'areas', 'new-home', 'contact'];
  var links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', function () {
    var scrollY = window.scrollY + 120;
    var active  = ids[0];
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.offsetTop <= scrollY) active = id;
    });
    links.forEach(function (link) {
      var href = link.getAttribute('href');
      var isActive = href === '#' + active;
      link.style.color = isActive ? 'var(--navy)' : '';
      link.style.background = isActive ? 'var(--blue-xpale)' : '';
    });
  }, { passive: true });
})();

/* ── MARQUEE PAUSE ON HOVER ── */
(function () {
  var strip = document.querySelector('.marquee-strip');
  var track = document.querySelector('.marquee-track');
  if (!strip || !track) return;
  strip.addEventListener('mouseenter', function () { track.style.animationPlayState = 'paused'; });
  strip.addEventListener('mouseleave', function () { track.style.animationPlayState = 'running'; });
})();

/* ── FAQ ACCORDION ── */
(function () {
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item    = btn.closest('.faq-item');
      var isOpen  = item.classList.contains('open');

      /* Close all open items */
      document.querySelectorAll('.faq-item.open').forEach(function (el) {
        el.classList.remove('open');
        el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      /* Toggle clicked item */
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

/* ── CONTACT FORM ── */
(function () {
  var form       = document.getElementById('contactForm');
  var submitBtn  = document.getElementById('submitBtn');
  var successMsg = document.getElementById('formSuccess');
  if (!form) return;

  function showErr(el)  { el.classList.add('error'); }
  function clearErr(el) { el.classList.remove('error'); }

  form.querySelectorAll('input, textarea').forEach(function (el) {
    el.addEventListener('input', function () { clearErr(el); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name    = form.querySelector('#name');
    var phone   = form.querySelector('#phone');
    var message = form.querySelector('#message');
    var service = form.querySelector('#service');

    [name, phone, message].forEach(clearErr);
    var valid = true;
    if (!name.value.trim())    { showErr(name);    valid = false; }
    if (!phone.value.trim())   { showErr(phone);   valid = false; }
    if (!message.value.trim()) { showErr(message); valid = false; }
    if (!valid) return;

    var waText = [
      '*New Plumbing Enquiry – ABC Plumbing*', '',
      '*Name:* '    + name.value.trim(),
      '*Phone:* '   + phone.value.trim(),
      service && service.value ? '*Service:* ' + service.value : null,
      '', '*Message:*', message.value.trim()
    ].filter(function (l) { return l !== null; }).join('\n');

    submitBtn.disabled = true;
    var btnText   = submitBtn.querySelector('.btn-text');
    var btnLoader = submitBtn.querySelector('.btn-loader');
    if (btnText)   btnText.style.display   = 'none';
    if (btnLoader) btnLoader.style.display = 'inline';

    setTimeout(function () {
      submitBtn.disabled = false;
      if (btnText)   btnText.style.display   = 'inline';
      if (btnLoader) btnLoader.style.display = 'none';
      if (successMsg) successMsg.style.display = 'block';

      /* WHATSAPP: Replace 27123456789 with your actual WhatsApp number */
      window.open('https://wa.me/27123456789?text=' + encodeURIComponent(waText), '_blank', 'noopener,noreferrer');
      form.reset();
      if (successMsg) successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 800);
  });
})();