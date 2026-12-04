/* Lucas Fabricio Morais — scripts compartilhados
   Todos os blocos são independentes e verificam se o elemento existe,
   então o mesmo arquivo serve para todas as páginas. */
(function(){
  'use strict';
  var root=document.documentElement;
  function reduce(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}

  /* 01 / tema: claro e escuro, lembrado entre páginas */
  (function(){
    var btn=document.getElementById('theme'),meta=document.querySelector('meta[name="theme-color"]');
    if(!btn)return;
    function paint(){
      var l=root.dataset.theme==='light';
      btn.textContent=l?'[ escuro ]':'[ claro ]';
      btn.setAttribute('aria-label',l?'Mudar para o tema escuro':'Mudar para o tema claro');
      if(meta)meta.setAttribute('content',l?'#f4f6f8':'#141516');
    }
    btn.addEventListener('click',function(){
      var t=root.dataset.theme==='light'?'dark':'light';
      root.dataset.theme=t;
      try{localStorage.setItem('theme',t)}catch(e){}
      paint();
    });
    paint();
  })();

  /* 02 / habilidades: um painel aberto por vez, com "expandir tudo" */
  (function(){
    var btn=document.getElementById('toggleAll'),header=document.querySelector('.site-header'),items=[].slice.call(document.querySelectorAll('details.skill')),manual=null;
    if(!btn||!items.length)return;
    function allOpen(){return items.every(function(d){return d.open})}
    function sync(){btn.textContent=allOpen()?'recolher tudo':'expandir tudo'}
    function reveal(d){
      var hh=header?header.getBoundingClientRect().bottom:0,vh=window.innerHeight,r=d.getBoundingClientRect(),avail=vh-hh,top;
      if(r.top>=hh&&r.bottom<=vh)return;
      if(r.height>=avail-24)top=window.scrollY+r.top-hh-12;
      else top=window.scrollY+r.top-hh-(avail-r.height)/2;
      window.scrollTo({top:Math.max(0,top),behavior:reduce()?'auto':'smooth'});
    }
    items.forEach(function(d){
      d.querySelector('summary').addEventListener('click',function(){
        if(!d.open){manual=d;items.forEach(function(o){if(o!==d)o.open=false})}
      });
      d.addEventListener('toggle',function(){
        sync();
        if(d.open&&manual===d){manual=null;requestAnimationFrame(function(){reveal(d)})}
      });
    });
    btn.style.display='inline-block';
    btn.addEventListener('click',function(){var o=!allOpen();manual=null;items.forEach(function(d){d.open=o});sync()});
    sync();
  })();

  /* 03 / títulos digitados ao entrar na tela */
  (function(){
    var t=document.querySelectorAll('.tt');
    if(!t.length||!('IntersectionObserver' in window)||reduce())return;
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.remove('pending');e.target.classList.add('play');io.unobserve(e.target)})},{threshold:.6});
    [].forEach.call(t,function(el){el.style.setProperty('--n',el.textContent.length);el.classList.add('pending');io.observe(el)});
  })();

  /* 04 / navegação: página atual + "Contato" ativo quando o rodapé está à vista */
  (function(){
    var main=document.querySelector('main[data-page]'),page=main&&main.getAttribute('data-page'),links=[].slice.call(document.querySelectorAll('.site-nav a'));
    if(!links.length)return;
    var pageLink=links.filter(function(a){return a.getAttribute('data-page')===page})[0];
    var spy=links.filter(function(a){return a.hasAttribute('data-spy')&&document.getElementById(a.getAttribute('data-spy'))});
    function set(a){links.forEach(function(l){if(l===a)l.setAttribute('aria-current',l===pageLink?'page':'location');else l.removeAttribute('aria-current')})}
    if(!spy.length){if(pageLink)set(pageLink);return}
    var tick=false;
    function update(){
      var cur=pageLink,line=innerHeight*.6;
      spy.forEach(function(a){var s=document.getElementById(a.getAttribute('data-spy'));if(s.getBoundingClientRect().top<=line)cur=a});
      if(innerHeight+scrollY>=document.documentElement.scrollHeight-4&&spy.length)cur=spy[spy.length-1];
      set(cur);
    }
    addEventListener('scroll',function(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;update()})},{passive:true});
    addEventListener('resize',update);update();
  })();
})();
