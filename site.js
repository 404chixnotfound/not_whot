/* NOT WHOT — tiny helper: mobile nav toggle + Abuja clock in the footer */
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
  var clock = document.getElementById('abj-clock');
  if (clock && window.Intl) {
    var fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' });
    var tick = function () { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 30000);
  }
})();

/* Actual screenshot gallery: progressive enhancement, mouse and keyboard accessible. */
(function () {
  document.querySelectorAll('[data-gallery]').forEach(function (gallery) {
    var list = gallery.querySelector('[role="tablist"]');
    if (!list) return;
    var tabs = Array.from(list.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var active = t === tab;
        t.setAttribute('aria-selected', String(active));
        t.tabIndex = active ? 0 : -1;
        t.classList.toggle('selected', active);
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !active;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab) { tab.addEventListener('click', function () { select(tab, false); }); });
    list.addEventListener('keydown', function (event) {
      var i = tabs.indexOf(event.target);
      if (i < 0) return;
      if (event.key === 'ArrowRight') i = (i + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') i = (i + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') i = 0;
      else if (event.key === 'End') i = tabs.length - 1;
      else return;
      event.preventDefault(); select(tabs[i], true);
    });
    if (tabs.length) select(tabs[0], false);
  });
})();