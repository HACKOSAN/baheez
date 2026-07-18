/* BAHEEZ — baheezcompany.com · interactions */
(function(){
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var nav = document.getElementById('nav');
  var prog = document.getElementById('progress');
  var heroBg = document.querySelector('.hero-bg');

  /* scroll: nav state, progress bar, hero parallax */
  var ticking = false;
  function onScroll(){
    var y = window.scrollY;
    nav.classList.toggle('solid', y > 60);
    var h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (h > 0 ? (y / h * 100) : 0) + '%';
    if (heroBg && !reduce && innerWidth > 900 && y < innerHeight){
      heroBg.style.transform = 'translateY(' + (y * 0.28) + 'px)';
    }
    ticking = false;
  }
  addEventListener('scroll', function(){ if(!ticking){ requestAnimationFrame(onScroll); ticking = true; } }, {passive:true});
  onScroll();

  /* mobile menu */
  var burger = document.getElementById('burger');
  var mm = document.getElementById('mobileMenu');
  burger.addEventListener('click', function(){
    var open = mm.classList.toggle('open');
    burger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mm.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ mm.classList.remove('open'); burger.classList.remove('open'); document.body.style.overflow=''; });
  });

  /* reveal on scroll */
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  /* active section highlight (nav + tab bar) */
  var navLinks = [].slice.call(document.querySelectorAll('.nav-links a')).filter(function(a){return a.getAttribute('href').charAt(0)==='#';});
  var tabLinks = [].slice.call(document.querySelectorAll('.tabbar a[href^="#"]'));
  var spy = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        var id = '#' + e.target.id;
        navLinks.forEach(function(l){ l.classList.toggle('active', l.getAttribute('href')===id); });
        tabLinks.forEach(function(l){ l.classList.toggle('active', l.getAttribute('href')===id); });
      }
    });
  }, {rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('section[id],header[id]').forEach(function(s){ spy.observe(s); });

  /* record filter */
  var filts = document.querySelectorAll('.filt');
  var rows = document.querySelectorAll('#ledger .lrow');
  filts.forEach(function(b){
    b.addEventListener('click', function(){
      filts.forEach(function(x){ x.classList.remove('active'); });
      b.classList.add('active');
      var f = b.dataset.f;
      rows.forEach(function(r){ r.style.display = (f==='all' || r.dataset.c===f) ? '' : 'none'; });
    });
  });

  /* seamless marquee */
  var mq = document.getElementById('mqtrack');
  if (mq) mq.innerHTML += mq.innerHTML;

  /* count-up numbers */
  if (!reduce){
    var cio = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting) return;
        var el = e.target; cio.unobserve(el);
        var t = parseFloat(el.textContent); if(isNaN(t)) return;
        var dec = el.textContent.trim().indexOf('.') > -1;
        var t0 = performance.now(), dur = 1200;
        (function step(now){
          var p = Math.min((now - t0) / dur, 1);
          var v = t * (1 - Math.pow(1 - p, 3));
          el.firstChild.nodeValue = dec ? v.toFixed(1) : Math.round(v);
          if (p < 1) requestAnimationFrame(step);
          else el.firstChild.nodeValue = dec ? t.toFixed(1) : t;
        })(t0);
      });
    }, {threshold:.6});
    document.querySelectorAll('.stat .n, .ds .n').forEach(function(n){ cio.observe(n); });
  }
})();
