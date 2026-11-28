/* ia.zurmely.com: menu, chips, toggle, carrossel, filtros, vídeos e reveal. Sem dependências. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* nav: borda ao rolar, menu mobile, seção atual */
  var nav = $('.nav'), toggle = $('.nav__toggle'), menu = $('#menu');
  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    toggle.querySelector('.nav__tlabel').textContent = open ? 'Fechar' : 'Menu';
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
  });
  if ('IntersectionObserver' in window) {
    var links = {};
    $$('#menu a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var map = { inicio: 'inicio', comparativo: 'comparativo', ferramentas: 'comparativo', comecando: 'comecando', recursos: 'recursos' };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = map[en.target.id];
        $$('#menu a').forEach(function (a) { a.removeAttribute('aria-current'); });
        if (links[id]) links[id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* reveal: fade + 16px, 300ms (CSS), uma vez só */
  var rev = $$('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); ro.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rev.forEach(function (el) { ro.observe(el); });
  } else { rev.forEach(function (el) { el.classList.add('is-in'); }); }

  /* carrossel: bolinhas */
  var track = $('.cards'), dots = $$('.dots span'), cards = $$('.ai-card');
  function markDot() {
    var best = 0, bd = Infinity, left = track.getBoundingClientRect().left;
    cards.forEach(function (c, i) { var d = Math.abs(c.getBoundingClientRect().left - left - 20); if (d < bd) { bd = d; best = i; } });
    dots.forEach(function (d, i) { d.classList.toggle('is-on', i === best); });
  }
  if (track) { track.addEventListener('scroll', function () { window.requestAnimationFrame(markDot); }, { passive: true }); markDot(); }

  /* chips "O que você quer fazer?" */
  var out = $('#pick-out');
  $$('.picker .chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var on = chip.getAttribute('aria-pressed') !== 'true';
      $$('.picker .chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      cards.forEach(function (c) { c.classList.remove('is-picked'); });
      track.classList.toggle('has-pick', on);
      if (!on) { out.textContent = 'Escolhe uma opção acima pra ver qual IA eu indicaria.'; return; }
      chip.setAttribute('aria-pressed', 'true');
      var card = document.getElementById('card-' + chip.dataset.ai);
      card.classList.add('is-picked');
      var name = card.querySelector('.ai-card__name').textContent;
      out.innerHTML = '';
      var s = document.createElement('strong'); s.textContent = 'Pra ' + chip.dataset.label + ': ' + name + '. ';
      out.appendChild(s); out.appendChild(document.createTextNode(chip.dataset.why));
      if (window.matchMedia('(max-width: 959px)').matches) {
        track.scrollTo({ left: card.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' });
      }
    });
  });

  /* toggle mensal/anual */
  var ptable = $('.ptable');
  $$('.period__b').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.period__b').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      ptable.setAttribute('data-period', b.dataset.period);
    });
  });

  /* filtros de recursos */
  $$('.filters .chip').forEach(function (f) {
    f.addEventListener('click', function () {
      $$('.filters .chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === f)); });
      var t = f.dataset.filter;
      $$('.r-card').forEach(function (c) { c.hidden = !(t === 'all' || c.dataset.type === t); });
    });
  });

  /* copiar exercício */
  $$('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var txt = document.getElementById(b.dataset.copy).textContent;
      var done = function () { b.textContent = 'Copiado ✓'; setTimeout(function () { b.textContent = 'Copiar texto'; }, 2000); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, function () {}); 
    });
  });

  /* YouTube lite: iframe só no clique */
  $$('.yt').forEach(function (box) {
    var btn = box.querySelector('.yt__play');
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + box.dataset.id + '?autoplay=1&rel=0';
      f.title = btn.getAttribute('aria-label').replace('Tocar vídeo: ', '');
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      f.allowFullscreen = true;
      box.innerHTML = ''; box.appendChild(f); f.focus();
    });
  });
})();
