/** Comparison section: on phones the table compares Tassis with one option at a time; these buttons pick which. */
(function () {
  'use strict';
  function init() {
    var vs = document.getElementById('cmpVs');
    var table = document.getElementById('cmpTable');
    if (!vs || !table) return;
    vs.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-vs]');
      if (!b) return;
      vs.querySelectorAll('button').forEach(function (x) {
        var on = x === b;
        x.classList.toggle('on', on);
        x.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      table.setAttribute('data-vs', b.getAttribute('data-vs'));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
