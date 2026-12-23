/* ycone.kr static clone — lightweight replacement for the CreatorLink runtime
   (viewport breakpoint attr, fixed header offset, mobile drawer, submenu toggles,
    hero carousel, data-href buttons, back-to-top, video lightbox) */
(function () {
  'use strict';

  function each(list, fn) { Array.prototype.forEach.call(list || [], fn); }

  /* ---------- 0. CreatorLink viewport breakpoint (data-bp) ---------- */
  function setBp() {
    var w = window.innerWidth || document.documentElement.clientWidth || 0;
    var bp = w < 768 ? 'mobile' : (w < 1024 ? 'tablet' : 'pc');
    document.documentElement.setAttribute('data-bp', bp);
  }
  setBp();
  window.addEventListener('resize', setBp);

  document.addEventListener('DOMContentLoaded', function () {
    var html = document.documentElement;
    var dsgn = document.querySelector('.dsgn-body');
    var header = document.querySelector('.dsgn-body header') || document.querySelector('header');

    /* ---------- 0-b. iOS Safari: fixed background fallback (CreatorLink runtime did the same) ---------- */
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      each(document.querySelectorAll('[data-parallax="true"]'), function (el) {
        el.setAttribute('data-parallax-effect', 'scroll');
        el.classList.add('_parallax_visible');
        el.style.backgroundAttachment = 'scroll';
      });
    }

    /* ---------- 1. fixed header height -> body offset ---------- */
    function syncHeader() {
      if (!header || !dsgn) return;
      var h = Math.round(header.getBoundingClientRect().height);
      if (!h) h = window.innerWidth <= 767 ? 60 : 150;
      dsgn.style.paddingTop = h + 'px';
      dsgn.style.setProperty('--header-height', h + 'px');
      html.style.setProperty('--header-height', h + 'px');
      html.style.opacity = '1';
    }
    syncHeader();
    window.addEventListener('resize', syncHeader);
    window.addEventListener('load', syncHeader);
    if (window.ResizeObserver && header) {
      try { new ResizeObserver(syncHeader).observe(header); } catch (err) {}
    }

    /* ---------- 2. mobile navigation drawer ---------- */
    var overlay = document.getElementById('mobile-body-overly');
    function openMobileNav() { if (dsgn) dsgn.classList.add('mobile-nav-active'); if (overlay) overlay.classList.add('in'); }
    function closeMobileNav() { if (dsgn) dsgn.classList.remove('mobile-nav-active'); if (overlay) overlay.classList.remove('in'); }
    var navToggle = document.querySelector('.navbar-toggle');
    if (navToggle) {
      navToggle.addEventListener('click', function (e) { e.preventDefault(); openMobileNav(); });
    }
    var navClose = document.getElementById('mobile-nav-toggle');
    if (navClose) navClose.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); closeMobileNav(); });
    if (overlay) overlay.addEventListener('click', function (e) { if (e.target === overlay) closeMobileNav(); });

    /* ---------- 3. mobile submenu accordion ---------- */
    each(document.querySelectorAll('#mobile-nav #tpl-menu > li.menu-has-children'), function (li) {
      var a = li.querySelector(':scope > a');
      var icon = li.querySelector(':scope > i');
      var ul = li.querySelector(':scope > ul.dropdown-menu');
      if (!ul) return;
      ul.style.display = 'none';
      function toggle(e) {
        if (e) e.preventDefault();
        var willOpen = !li.classList.contains('open');
        each(li.parentElement.children, function (sib) {
          if (sib === li || !sib.classList) return;
          sib.classList.remove('open');
          var sul = sib.querySelector(':scope > ul.dropdown-menu');
          if (sul) sul.style.display = 'none';
        });
        li.classList.toggle('open', willOpen);
        ul.style.display = willOpen ? 'block' : 'none';
      }
      if (icon) icon.addEventListener('click', toggle);
      if (a) a.addEventListener('click', toggle);
    });

    /* ---------- 4. desktop dropdown click toggle (touch devices) ---------- */
    each(document.querySelectorAll('header .navbar-nav > li.dropdown'), function (li) {
      var a = li.querySelector(':scope > a');
      if (!a) return;
      a.addEventListener('click', function (e) {
        if (a.getAttribute('href') !== 'javascript:;') return;
        e.preventDefault();
        var willOpen = !li.classList.contains('open');
        each(document.querySelectorAll('header .navbar-nav > li.open'), function (o) { if (o !== li) o.classList.remove('open'); });
        li.classList.toggle('open', willOpen);
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest || !e.target.closest('header .navbar-nav')) {
        each(document.querySelectorAll('header .navbar-nav > li.open'), function (o) { o.classList.remove('open'); });
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        each(document.querySelectorAll('header .navbar-nav > li.open'), function (o) { o.classList.remove('open'); });
        closeMobileNav();
      }
    });

    /* ---------- 5. back-to-top ---------- */
    var gotoTop = document.getElementById('goto-top');
    if (gotoTop) {
      gotoTop.addEventListener('click', function () {
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (err) { window.scrollTo(0, 0); }
      });
      var onScroll = function () {
        if (window.pageYOffset > 200) gotoTop.classList.add('show');
        else gotoTop.classList.remove('show');
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    /* ---------- 6. hero carousel (bootstrap markup) ---------- */
    each(document.querySelectorAll('.carousel.slide'), function (car) {
      var items = car.querySelectorAll('.carousel-inner > .item');
      if (items.length < 2) return;
      var inds = car.querySelectorAll('ol.carousel-indicators > li');
      var idx = 0, timer = null;
      for (var i = 0; i < items.length; i++) { if (items[i].classList.contains('active')) idx = i; }
      var interval = parseInt(car.getAttribute('data-interval') || '5000', 10) || 5000;
      function show(n) {
        idx = (n + items.length) % items.length;
        for (var k = 0; k < items.length; k++) items[k].classList.toggle('active', k === idx);
        for (var j = 0; j < inds.length; j++) inds[j].classList.toggle('active', j === idx);
      }
      function next() { show(idx + 1); }
      function stop() { if (timer) { clearInterval(timer); timer = null; } }
      function start() { stop(); timer = setInterval(next, interval); }
      each(car.querySelectorAll('.carousel-control.left'), function (c) {
        c.addEventListener('click', function (e) { e.preventDefault(); show(idx - 1); start(); });
      });
      each(car.querySelectorAll('.carousel-control.right'), function (c) {
        c.addEventListener('click', function (e) { e.preventDefault(); show(idx + 1); start(); });
      });
      each(inds, function (li, n) {
        li.addEventListener('click', function (e) {
          e.preventDefault();
          var t = li.getAttribute('data-slide-to');
          show(t !== null ? parseInt(t, 10) : n);
          start();
        });
      });
      car.addEventListener('mouseenter', stop);
      car.addEventListener('mouseleave', start);
      start();
    });

    /* ---------- 7. CreatorLink custom buttons / data-href pseudo links ---------- */
    each(document.querySelectorAll('[data-href]'), function (el) {
      var tag = el.tagName;
      var href = el.getAttribute('href');
      if (tag === 'A' && href && href !== '#' && href.indexOf('javascript:') !== 0) return;
      el.addEventListener('click', function (e) {
        var h = el.getAttribute('data-href');
        if (!h) return;
        e.preventDefault();
        if (/^https?:\/\//i.test(h) || h.indexOf('//') === 0) {
          window.open(h, '_blank', 'noopener');
        } else {
          window.location.href = h;
        }
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
      });
    });

    /* ---------- 8. gallery / video lightbox ---------- */
    var lb = document.createElement('div');
    lb.id = 'cl-lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<button type="button" class="cl-lb-btn cl-lb-close" aria-label="닫기">&times;</button>' +
      '<button type="button" class="cl-lb-btn cl-lb-prev" aria-label="이전">&#8249;</button>' +
      '<button type="button" class="cl-lb-btn cl-lb-next" aria-label="다음">&#8250;</button>' +
      '<div class="cl-lb-stage"></div>' +
      '<div class="cl-lb-counter"></div>';
    document.body.appendChild(lb);
    var stage = lb.querySelector('.cl-lb-stage');
    var btnPrev = lb.querySelector('.cl-lb-prev');
    var btnNext = lb.querySelector('.cl-lb-next');
    var btnClose = lb.querySelector('.cl-lb-close');
    var counter = lb.querySelector('.cl-lb-counter');
    var items = [];
    var cur = 0;

    function showItem(i) {
      if (!items.length) return;
      cur = (i + items.length) % items.length;
      var it = items[cur];
      stage.innerHTML = '';
      if (it.type === 'video') {
        var f = document.createElement('iframe');
        f.src = 'https://www.youtube.com/embed/' + it.id + '?autoplay=1&rel=0';
        f.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
        f.setAttribute('allowfullscreen', 'true');
        f.title = it.title || 'YouTube video';
        stage.appendChild(f);
        counter.textContent = '';
      } else {
        var img = document.createElement('img');
        img.src = it.src;
        img.alt = it.alt || '';
        stage.appendChild(img);
        counter.textContent = (cur + 1) + ' / ' + items.length;
      }
      var multi = items.length > 1;
      btnPrev.hidden = !multi;
      btnNext.hidden = !multi;
    }
    function openLightbox(list, startAt) {
      items = list;
      showItem(startAt || 0);
      lb.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      lb.classList.remove('is-open');
      stage.innerHTML = '';
      document.body.style.overflow = '';
    }
    btnClose.addEventListener('click', closeLightbox);
    btnPrev.addEventListener('click', function () { showItem(cur - 1); });
    btnNext.addEventListener('click', function () { showItem(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showItem(cur - 1);
      if (e.key === 'ArrowRight') showItem(cur + 1);
    });

    // video thumbnails (a.video-gallery-url[data-youtube]) grouped by data-gallery
    each(document.querySelectorAll('a.video-gallery-url[data-youtube], a[data-youtube]'), function (a) {
      a.addEventListener('click', function (e) {
        var key = a.getAttribute('data-gallery') || '';
        var group = a;
        while (group.parentElement && key && !group.querySelector('a.video-gallery-url[data-youtube]')) group = group.parentElement;
        var scope = key ? document : (a.closest('[data-case], .element') || document);
        var sel = key ? ('a.video-gallery-url[data-gallery="' + key + '"]') : 'a.video-gallery-url[data-youtube]';
        var links = Array.prototype.slice.call(scope.querySelectorAll(sel));
        if (links.indexOf(a) < 0) links = [a];
        var list = links.map(function (x) {
          return { type: 'video', id: x.getAttribute('data-youtube'), title: x.getAttribute('data-title') || '' };
        });
        e.preventDefault();
        openLightbox(list, links.indexOf(a));
      });
    });

    // image galleries (a[data-gallery] with an image, no youtube)
    each(document.querySelectorAll('a[data-gallery]:not(.video-gallery-url):not([data-youtube])'), function (a) {
      a.addEventListener('click', function (e) {
        var scope = a.closest('[data-case], .element') || document;
        var group = Array.prototype.filter.call(scope.querySelectorAll('a[data-gallery]:not(.video-gallery-url):not([data-youtube])'), function (x) {
          return x.querySelector('img');
        });
        if (group.length < 2) return;
        var list = group.map(function (x) {
          var im = x.querySelector('img');
          return { type: 'image', src: im ? (im.currentSrc || im.src) : '', alt: im ? im.getAttribute('alt') : '' };
        });
        e.preventDefault();
        openLightbox(list, group.indexOf(a));
      });
    });

    /* ---------- 9. support Q&A : secret posts note ---------- */
    var note = document.createElement('div');
    note.className = 'cl-secret-note';
    note.textContent = '비밀글입니다. 작성자만 열람할 수 있습니다.';
    document.body.appendChild(note);
    var noteTimer = null;
    each(document.querySelectorAll('.tpl-forum-list-title a'), function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        note.classList.add('is-open');
        clearTimeout(noteTimer);
        noteTimer = setTimeout(function () { note.classList.remove('is-open'); }, 2600);
      });
    });
  });
})();
