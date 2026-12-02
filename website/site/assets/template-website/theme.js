// Runs before the page is drawn (template-website): the theme chosen by the visitor (automatic, light or dark), so
// that the page never flashes in the other one. The choice is kept in this browser only, under the name given by
// the data-key attribute of the script element; without storage, the page follows the device.
//   <script src="assets/template-website/theme.js" data-key="<product>-theme"></script>
// Sets data-theme (light or dark) and data-theme-choice (auto, light or dark) on <html>, the class js, and
// window.siteTheme ({ get, set }) for the theme button of site.js.
(function () {
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  var script = document.currentScript;
  var key = (script && script.dataset.key) || 'site-theme';
  var choice = 'auto';
  try {
    choice = localStorage.getItem(key) || 'auto';
  } catch (e) { /* storage blocked: follow the device */ }

  function apply() {
    root.dataset.theme = choice === 'auto' ? (media.matches ? 'dark' : 'light') : choice;
    root.dataset.themeChoice = choice;
  }

  apply();
  if (media.addEventListener) {
    media.addEventListener('change', function () { if (choice === 'auto') apply(); });
  }
  root.classList.add('js');

  window.siteTheme = {
    get: function () { return choice; },
    set: function (value) {
      choice = value;
      try {
        localStorage.setItem(key, value);
      } catch (e) { /* the choice lasts for this page only */ }
      apply();
    },
  };
})();
