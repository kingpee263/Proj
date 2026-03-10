/* =========================================
   EBENEZER GREEN FLOW — SCRIPT.JS
   ========================================= */

/* ── NAVBAR SCROLL ── */
var navbar = document.getElementById('navbar');
var btt    = document.getElementById('btt');

window.addEventListener('scroll', function () {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  if (window.scrollY > 400) {
    btt.classList.add('show');
  } else {
    btt.classList.remove('show');
  }
}, { passive: true });

/* ── HAMBURGER MENU ── */
var hamburger = document.getElementById('hamburger');
var navLinks  = document.getElementById('navLinks');

function closeMenu() {
  navLinks.classList.remove('open');
  hamburger.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', function () {
  var isOpen = navLinks.classList.contains('open');
  if (isOpen) {
    closeMenu();
  } else {
    navLinks.classList.add('open');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
});

var menuLinks = navLinks.querySelectorAll('a');
for (var i = 0; i < menuLinks.length; i++) {
  menuLinks[i].addEventListener('click', closeMenu);
}

document.addEventListener('click', function (e) {
  if (navLinks.classList.contains('open')) {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  }
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeMenu();
});

/* ── ACTIVE NAV LINK ── */
var sections   = document.querySelectorAll('section[id]');
var navAnchors = navLinks.querySelectorAll('a[href^="#"]');

function setActiveLink() {
  var scrollY = window.scrollY + 100;
  for (var i = 0; i < sections.length; i++) {
    var s = sections[i];
    if (scrollY >= s.offsetTop && scrollY < s.offsetTop + s.offsetHeight) {
      for (var j = 0; j < navAnchors.length; j++) {
        navAnchors[j].classList.remove('active');
        if (navAnchors[j].getAttribute('href') === '#' + s.id) {
          navAnchors[j].classList.add('active');
        }
      }
    }
  }
}

window.addEventListener('scroll', setActiveLink, { passive: true });

/* ── COUNTER ANIMATION ── */
function animateCounter(el) {
  var target = parseInt(el.getAttribute('data-target'), 10);
  var suffix = el.getAttribute('data-suffix') || '';
  var duration = 1400;
  var start = null;

  function step(timestamp) {
    if (!start) start = timestamp;
    var progress = Math.min((timestamp - start) / duration, 1);
    var eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target + suffix;
    }
  }

  requestAnimationFrame(step);
}

/* Trigger counters when hero is visible — use scroll check */
var counters = document.querySelectorAll('.snum[data-target]');
var countersStarted = false;

function checkCounters() {
  if (countersStarted) return;
  var hero = document.getElementById('home');
  if (!hero) return;
  if (window.scrollY < hero.offsetHeight) {
    countersStarted = true;
    setTimeout(function () {
      for (var i = 0; i < counters.length; i++) {
        animateCounter(counters[i]);
      }
    }, 600);
  }
}

window.addEventListener('load', checkCounters);
window.addEventListener('scroll', checkCounters, { passive: true });

/* ── GALLERY FILTER ── */
var tabs    = document.querySelectorAll('.gtab');
var galItems = document.querySelectorAll('.gal-item[data-cat]');

for (var t = 0; t < tabs.length; t++) {
  tabs[t].addEventListener('click', function () {
    /* Update active tab */
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.remove('active');
    }
    this.classList.add('active');

    var filter = this.getAttribute('data-filter');

    for (var j = 0; j < galItems.length; j++) {
      var item = galItems[j];
      if (filter === 'all' || item.getAttribute('data-cat') === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    }
  });
}

/* ── LIGHTBOX ── */
var lightbox = document.getElementById('lightbox');
var lbImg    = document.getElementById('lbImg');
var lbCap    = document.getElementById('lbCap');
var lbClose  = document.getElementById('lbClose');
var lbPrev   = document.getElementById('lbPrev');
var lbNext   = document.getElementById('lbNext');

var currentIdx = 0;

function getVisible() {
  var visible = [];
  for (var i = 0; i < galItems.length; i++) {
    if (!galItems[i].classList.contains('hidden')) {
      visible.push(galItems[i]);
    }
  }
  return visible;
}

function openLightbox(idx) {
  var visible = getVisible();
  if (!visible.length) return;
  currentIdx = (idx + visible.length) % visible.length;
  var item = visible[currentIdx];
  var img  = item.querySelector('img');
  var cap  = item.querySelector('.gal-info p');
  lbImg.src = img ? img.src : '';
  lbImg.alt = img ? img.alt : '';
  lbCap.textContent = cap ? cap.textContent : '';
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

for (var g = 0; g < galItems.length; g++) {
  (function (index) {
    galItems[index].addEventListener('click', function () {
      var visible = getVisible();
      var idx = visible.indexOf(galItems[index]);
      openLightbox(idx >= 0 ? idx : 0);
    });
  })(g);
}

lbClose.addEventListener('click', closeLightbox);

lbPrev.addEventListener('click', function () {
  openLightbox(currentIdx - 1);
});

lbNext.addEventListener('click', function () {
  openLightbox(currentIdx + 1);
});

lightbox.addEventListener('click', function (e) {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', function (e) {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowRight') openLightbox(currentIdx + 1);
  if (e.key === 'ArrowLeft')  openLightbox(currentIdx - 1);
});

/* Swipe on mobile */
var swipeStartX = 0;
lightbox.addEventListener('touchstart', function (e) {
  swipeStartX = e.touches[0].clientX;
}, { passive: true });
lightbox.addEventListener('touchend', function (e) {
  var diff = swipeStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) {
    if (diff > 0) {
      openLightbox(currentIdx + 1);
    } else {
      openLightbox(currentIdx - 1);
    }
  }
});

/* ── CONTACT FORM ── */
var cForm  = document.getElementById('cForm');
var formOk = document.getElementById('formOk');

if (cForm) {
  cForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = cForm.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(function () {
      formOk.style.display = 'block';
      btn.textContent = '✓ Sent!';
      btn.style.background = '#2d9b55';
      cForm.reset();
    }, 1200);
  });
}

/* ── BACK TO TOP ── */
if (btt) {
  btt.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
