// The interactions of a site made with template-website: theme button, menu, the border of the bar, reveals on
// scroll, counters, animations played once in view, tabs, copy buttons. Loaded with defer, after theme.js.
//
//   #theme                    the theme button: automatic -> light -> dark (window.siteTheme of theme.js)
//   #menu, #nav-links         the menu of small screens
//   .nav                      gets .scrolled once the page scrolls
//   .reveal                   gets .in when it reaches the screen; siblings one after the other (--delay)
//   .count[data-to]           counts from 0 to data-to (data-decimals: decimals; thousands grouped: 3,301; the
//                             French marks in a French page: 3 301, 2,5)
//   [data-play]               gets .play when it reaches the screen (an animation that runs once, as a map)
//   [role=tablist]            tabs: each [role=tab] shows the panel of its aria-controls (or data-tab)
//   .copy[data-copy]          copies the text of the element of that id
// Without JavaScript the page shows everything; with reduced motion, nothing moves.
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The words of the buttons, in the language of the page (English or French).
  var french = document.documentElement.lang === 'fr';
  var words = french
    ? { auto: 'Thème : automatique', light: 'Thème : clair', dark: 'Thème : sombre', copied: 'Copié', copy: 'Copier' }
    : { auto: 'Theme: automatic', light: 'Theme: light', dark: 'Theme: dark', copied: 'Copied', copy: 'Copy' };

  // ----- theme: automatic -> light -> dark -> automatic
  var themeButton = document.getElementById('theme');
  var next = { auto: 'light', light: 'dark', dark: 'auto' };
  function labelTheme() {
    var choice = window.siteTheme ? window.siteTheme.get() : 'auto';
    themeButton.setAttribute('aria-label', words[choice]);
    themeButton.title = words[choice];
  }
  if (themeButton && window.siteTheme) {
    labelTheme();
    themeButton.addEventListener('click', function () {
      window.siteTheme.set(next[window.siteTheme.get()] || 'auto');
      labelTheme();
    });
  }

  // ----- menu on small screens
  var menu = document.getElementById('menu');
  var links = document.getElementById('nav-links');
  if (menu && links) {
    var close = function () {
      links.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    };
    menu.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (event) {
      if (event.target.closest('a')) close();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') close();
    });
  }

  // ----- the border of the navigation bar once the page scrolls
  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ----- counters: from 0 to their value, once (decimals kept, the page's decimal mark)
  function count(element) {
    var to = Number(element.dataset.to || element.textContent);
    var decimals = Number(element.dataset.decimals || 0);
    var show = function (value) {
      if (!decimals) {  // whole numbers with the page's thousands separator: 3,301 (3 301 in French)
        element.textContent = Math.round(value).toLocaleString(french ? 'fr-FR' : 'en-US');
        return;
      }
      var text = value.toFixed(decimals);
      element.textContent = french ? text.replace('.', ',') : text;
    };
    if (reduced || !to) {
      show(to);
      return;
    }
    show(0);
    var start = performance.now();
    var duration = 1400;
    var step = function (now) {
      var t = Math.min(1, (now - start) / duration);
      show(to * (1 - Math.pow(1 - t, 4)));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // ----- reveals: each element comes in when it reaches the screen; siblings one after the other
  var revealed = document.querySelectorAll('.reveal');
  var played = document.querySelectorAll('[data-play]');
  var groups = new Map();
  revealed.forEach(function (element) {
    var list = groups.get(element.parentElement) || [];
    list.push(element);
    groups.set(element.parentElement, list);
  });
  groups.forEach(function (list) {
    list.forEach(function (element, index) {
      element.style.setProperty('--delay', Math.min(index, 6) * 90 + 'ms');
    });
  });
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var element = entry.target;
        element.classList.add(element.hasAttribute('data-play') ? 'play' : 'in');
        element.querySelectorAll('.count').forEach(count);
        observer.unobserve(element);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealed.forEach(function (element) { observer.observe(element); });
    played.forEach(function (element) { observer.observe(element); });
  } else {
    revealed.forEach(function (element) { element.classList.add('in'); });
    played.forEach(function (element) { element.classList.add('play'); });
  }

  // ----- tabs: click, arrows, Home and End
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (other) {
        var selected = other === tab;
        other.setAttribute('aria-selected', selected ? 'true' : 'false');
        other.tabIndex = selected ? 0 : -1;
        var panel = document.getElementById(other.getAttribute('aria-controls') || other.dataset.tab);
        if (panel) {
          panel.hidden = !selected;
          if (selected) panel.querySelectorAll('.reveal').forEach(function (e) { e.classList.add('in'); });
        }
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (event) {
        var to = null;
        if (event.key === 'ArrowRight') to = tabs[(index + 1) % tabs.length];
        else if (event.key === 'ArrowLeft') to = tabs[(index - 1 + tabs.length) % tabs.length];
        else if (event.key === 'Home') to = tabs[0];
        else if (event.key === 'End') to = tabs[tabs.length - 1];
        if (to) {
          event.preventDefault();
          select(to, true);
        }
      });
    });
  });

  // ----- copy buttons
  document.querySelectorAll('.copy').forEach(function (button) {
    button.addEventListener('click', function () {
      var source = document.getElementById(button.dataset.copy);
      if (!source || !navigator.clipboard) return;
      navigator.clipboard.writeText(source.textContent).then(function () {
        button.textContent = words.copied;
        button.classList.add('done');
        setTimeout(function () {
          button.textContent = words.copy;
          button.classList.remove('done');
        }, 1800);
      }, function () { /* no clipboard access: the text stays selectable */ });
    });
  });
})();
