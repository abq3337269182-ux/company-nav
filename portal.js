'use strict';

(function () {
  var input = document.getElementById('portal-search');
  var clearBtn = document.getElementById('portal-search-clear');
  var statusEl = document.getElementById('portal-search-status');
  var emptyEl = document.getElementById('portal-empty');
  var resetEmptyBtn = document.getElementById('portal-empty-reset');
  var items = Array.prototype.slice.call(document.querySelectorAll('[data-searchable]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nw-sidebar a[href^="#"]'));

  function setActiveNav(hash) {
    var target = hash || '#top';
    navLinks.forEach(function (link) {
      if (link.getAttribute('href') === target) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function filter() {
    if (!input) return;
    var raw = input.value.trim().toLowerCase();
    var terms = raw ? raw.split(/\s+/).filter(Boolean) : [];
    var visibleCount = 0;

    items.forEach(function (el) {
      var haystack = (el.getAttribute('data-searchable') || '').toLowerCase();
      var matched = terms.every(function (t) { return haystack.indexOf(t) !== -1; });
      el.hidden = !matched;
      if (matched) visibleCount += 1;
    });

    if (clearBtn) clearBtn.hidden = terms.length === 0;
    if (statusEl) {
      statusEl.textContent = terms.length ? ('匹配 ' + visibleCount + ' 项内容') : '';
    }
    if (emptyEl) {
      emptyEl.hidden = !(terms.length > 0 && visibleCount === 0);
    }
  }

  function resetSearch() {
    if (!input) return;
    input.value = '';
    filter();
    input.focus();
  }

  if (input) {
    input.addEventListener('input', filter);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && input.value) {
        e.preventDefault();
        resetSearch();
      }
    });
  }

  if (clearBtn) clearBtn.addEventListener('click', resetSearch);
  if (resetEmptyBtn) resetEmptyBtn.addEventListener('click', resetSearch);

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setActiveNav(link.getAttribute('href'));
    });
  });

  window.addEventListener('hashchange', function () {
    setActiveNav(window.location.hash);
  });

  setActiveNav(window.location.hash || '#top');
})();
