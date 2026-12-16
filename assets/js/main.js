// Mobile menu, footer year, publication filter
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('main-nav');
  if (btn && nav) {
    var close = function () { nav.classList.remove('open'); btn.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Open menu'); };
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }
  var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  var buttons = document.querySelectorAll('.filter button'), count = document.getElementById('pubcount');
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      buttons.forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      var f = b.getAttribute('data-f'), n = 0;
      document.querySelectorAll('[data-group]').forEach(function (g) {
        var shown = 0, talks = g.hasAttribute('data-talks');
        g.querySelectorAll('li[data-topic]').forEach(function (li) {
          var ok = f === 'all' || (!talks && li.getAttribute('data-topic').split(' ').indexOf(f) > -1);
          li.style.display = ok ? '' : 'none'; if (ok) { shown++; if (!talks) n++; }
        });
        g.style.display = shown ? '' : 'none';
      });
      if (count) count.textContent = f === 'all' ? '12 publications and manuscripts' : n + (n === 1 ? ' match' : ' matches');
    });
  });
});
