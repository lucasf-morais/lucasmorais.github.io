/* Lucas Fabricio Morais — galeria de projetos
   Monta a galeria e a página de projeto a partir de assets/js/projetos.js.
   Todo texto entra por textContent, nunca como HTML. */
(function(){
  'use strict';
  var DADOS=window.PROJETOS||[];
  var FOTOS='fotos/';

  /* ---------- utilitários ---------- */
  function el(tag,cls,text){
    var e=document.createElement(tag);
    if(cls)e.className=cls;
    if(text!=null)e.textContent=text;
    return e;
  }
  function ident(p){return 'PROJETO '+p.id+' // '+String(p.nome||'').toUpperCase()}
  function link(p){return 'projeto.html?p='+encodeURIComponent(p.id)}
  function foto(p,arq){return FOTOS+p.id+'/'+arq}
  function n2(i){return (i<10?'0':'')+i}
  /* Fotos e pares antes/depois viram uma lista simples de imagens,
     usada pela ampliação e pela contagem. */
  function imagens(p){
    var out=[];
    (p.fotos||[]).forEach(function(f){
      if(f.antes&&f.depois){
        out.push({src:foto(p,f.antes),legenda:f.legenda,lado:'antes'});
        out.push({src:foto(p,f.depois),legenda:f.legenda,lado:'depois'});
      }else if(f.arquivo){
        out.push({src:foto(p,f.arquivo),legenda:f.legenda});
      }
    });
    return out;
  }
  function capa(p){
    var f=(p.fotos||[])[0];
    if(!f)return null;
    return foto(p,f.arquivo||f.depois||f.antes);
  }
  function img(src,alt){
    var i=el('img');
    i.src=src;i.alt=alt||'';i.loading='lazy';i.decoding='async';
    return i;
  }
  function vazio(texto){return el('div','cover cover-empty',texto)}

  /* ---------- galeria ---------- */
  (function(){
    var g=document.getElementById('galeria');
    if(!g)return;
    var cont=document.getElementById('contagem');
    if(cont)cont.textContent='registros: '+n2(DADOS.length);
    DADOS.forEach(function(p){
      var a=el('article','panel pcard');
      var plate=el('div','plate');
      plate.appendChild(el('span','pid',ident(p)));
      if(p.provisorio)plate.appendChild(el('span','prov','provisório'));
      a.appendChild(plate);

      /* visualizador: imagem em destaque, legenda e < > sem sair da galeria */
      var lista=imagens(p),i=0;
      var view=el('div','viewer');
      var cov,im=null,side=null;
      if(lista.length){
        cov=el('div','cover');
        im=img(lista[0].src,'');cov.appendChild(im);
        side=el('span','side');cov.appendChild(side);
      }else cov=vazio('imagens em preparação');
      view.appendChild(cov);
      var bar=el('div','vbar');
      var cap=el('p','vcap');cap.setAttribute('aria-live','polite');
      var ctr=el('div','vnav');
      var prev=el('button','key','<'),next=el('button','key','>'),cnt=el('span','vcount');
      prev.type=next.type='button';
      prev.setAttribute('aria-label','Imagem anterior');
      next.setAttribute('aria-label','Próxima imagem');
      ctr.appendChild(prev);ctr.appendChild(cnt);ctr.appendChild(next);
      bar.appendChild(cap);bar.appendChild(ctr);
      view.appendChild(bar);
      a.appendChild(view);

      function show(k){
        if(!lista.length){
          cap.textContent='legenda em breve';cap.classList.add('vazia');
          cnt.textContent='00 / 00';prev.disabled=next.disabled=true;return;
        }
        i=(k+lista.length)%lista.length;
        var it=lista[i];
        im.src=it.src;im.alt=(it.lado?it.lado+': ':'')+(it.legenda||'');
        side.textContent=it.lado||'';side.hidden=!it.lado;
        cap.textContent=it.legenda||'';
        cnt.textContent=n2(i+1)+' / '+n2(lista.length);
        prev.disabled=next.disabled=lista.length<2;
        /* pré-carrega a próxima para a troca ser imediata */
        if(lista.length>1){var pre=new Image();pre.src=lista[(i+1)%lista.length].src}
      }
      prev.addEventListener('click',function(){show(i-1)});
      next.addEventListener('click',function(){show(i+1)});
      /* deslizar o dedo sobre a imagem também troca */
      var x0=null;
      cov.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
      cov.addEventListener('touchend',function(e){
        if(x0===null||lista.length<2)return;
        var dx=e.changedTouches[0].clientX-x0;x0=null;
        if(Math.abs(dx)>40)show(i+(dx<0?1:-1));
      });
      show(0);

      var body=el('div','pcard-body');
      body.appendChild(el('h3','ptitle',p.titulo));
      body.appendChild(el('p','pdesc',p.descricao));
      var foot=el('div','pcard-foot');
      var info=el('span','pinfo');
      var qtd=lista.length;
      if(p.categoria)info.appendChild(el('span','',p.categoria));
      else if(p.provisorio)info.appendChild(el('span','','detalhes em breve'));
      if(p.situacao)info.appendChild(el('span','status'+(/andamento/i.test(p.situacao)?' wip':''),p.situacao));
      if(qtd)info.appendChild(el('span','qtd','imagens: '+n2(qtd)));
      foot.appendChild(info);
      var open=el('a','open','abrir projeto');
      open.href=link(p);
      open.setAttribute('aria-label','Abrir projeto: '+p.titulo);
      foot.appendChild(open);
      body.appendChild(foot);
      a.appendChild(body);
      g.appendChild(a);
    });
  })();

  /* ---------- página de projeto ---------- */
  (function(){
    var alvo=document.getElementById('projeto');
    if(!alvo)return;
    var id=new URLSearchParams(location.search).get('p');
    var p=DADOS.filter(function(x){return x.id===id})[0];
    var head=document.getElementById('cabecalho');

    if(!p){
      document.title='Projeto não encontrado — Lucas Fabricio Morais';
      head.querySelector('.crumb').textContent='?';
      head.querySelector('h1').textContent='Projeto não encontrado';
      head.querySelector('.lede').textContent='O endereço pode ter mudado. Veja a lista completa de projetos.';
      alvo.hidden=true;
      return;
    }

    document.title=p.titulo+' — Lucas Fabricio Morais';
    var md=document.querySelector('meta[name="description"]');
    if(md)md.setAttribute('content',p.descricao);
    head.querySelector('.crumb').textContent=p.id;
    var idt=head.querySelector('.ident');
    idt.textContent=ident(p);
    if(p.provisorio){idt.appendChild(document.createTextNode(' '));idt.appendChild(el('span','prov','provisório'))}
    head.querySelector('h1').textContent=p.titulo;
    head.querySelector('.lede').textContent=p.descricao;

    var meta=head.querySelector('.meta');
    function linha(dt,dd){meta.appendChild(el('dt','',dt));var d=el('dd');if(typeof dd==='string')d.textContent=dd;else d.appendChild(dd);meta.appendChild(d)}
    if(p.categoria)linha('categoria',p.categoria);
    else if(p.provisorio)linha('detalhes','em breve');
    if(p.situacao)linha('situação',el('span','status'+(/andamento/i.test(p.situacao)?' wip':''),p.situacao));
    var lista=imagens(p);
    linha('imagens',lista.length?n2(lista.length):'em preparação');
    if(p.linkedin){
      var li=el('a','cmd','ver publicação no LinkedIn');
      li.href=p.linkedin;li.target='_blank';li.rel='noopener';
      var pl=el('p','related');pl.appendChild(li);head.appendChild(pl);
    }

    /* fotos */
    var grade=document.getElementById('fotos');
    if(!lista.length){
      var e=el('div','empty');
      e.appendChild(el('p','note','imagens em preparação'));
      grade.replaceWith(e);
    }else{
      var k=0,num=0;
      (p.fotos||[]).forEach(function(f){
        num++;
        var fig=el('figure');
        if(f.antes&&f.depois){
          fig.className='wide pair';
          var par=el('div','pair-row');
          ['antes','depois'].forEach(function(lado){
            var b=abre(k++,lista);
            b.appendChild(img(foto(p,f[lado]),lado+': '+(f.legenda||'')));
            b.appendChild(el('span','side',lado));
            par.appendChild(b);
          });
          fig.appendChild(par);
        }else if(f.arquivo){
          var b=abre(k++,lista);
          b.appendChild(img(foto(p,f.arquivo),f.legenda||''));
          fig.appendChild(b);
        }else return;
        var cap=el('figcaption');
        cap.appendChild(el('b','',n2(num)));
        cap.appendChild(document.createTextNode(f.legenda||''));
        fig.appendChild(cap);
        grade.appendChild(fig);
      });
      /* foto avulsa sem parceira antes de um par antes/depois ocupa a linha toda */
      var run=[];
      [].forEach.call(grade.children,function(f){
        if(f.classList.contains('pair')){if(run.length%2)run[run.length-1].classList.add('wide');run=[]}
        else run.push(f);
      });
    }

    /* materiais para download (opcional) */
    var dl=document.getElementById('materiais');
    if(p.downloads&&p.downloads.length){
      var box=dl.querySelector('.files');
      p.downloads.forEach(function(d,i){
        var a=el('article','panel');
        var pt=el('div','plate');
        pt.appendChild(el('span','pid','DOCUMENTO '+n2(i+1)));
        pt.appendChild(el('span','',d.formato?'.'+d.formato.toLowerCase():''));
        a.appendChild(pt);
        var b=el('div','file-body');
        b.appendChild(el('h3','ptitle',d.nome));
        if(d.descricao)b.appendChild(el('p','pdesc',d.descricao));
        var m=el('dl','meta');
        [['formato',d.formato],['versão',d.versao],['atualizado',d.data]].forEach(function(r){
          if(!r[1])return;m.appendChild(el('dt','',r[0]));m.appendChild(el('dd','',r[1]));
        });
        b.appendChild(m);
        var ac=el('div','file-actions');
        if(d.arquivo){var x=el('a','btn','baixar'+(d.formato?' .'+d.formato.toLowerCase():''));x.href=d.arquivo;x.setAttribute('download','');ac.appendChild(x)}
        if(d.github){var y=el('a','btn','ver no GitHub');y.href=d.github;y.target='_blank';y.rel='noopener';ac.appendChild(y)}
        b.appendChild(ac);
        a.appendChild(b);
        box.appendChild(a);
      });
      dl.hidden=false;
    }

    /* ---------- ampliação ---------- */
    var dlg=document.getElementById('ampliar');
    var atual=0,origem=null;
    function abre(i,lista){
      var b=el('button','cover zoom');
      b.type='button';
      b.setAttribute('aria-label','Ampliar foto');
      b.addEventListener('click',function(){mostra(i);origem=b;
        if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','')});
      return b;
    }
    function mostra(i){
      atual=(i+lista.length)%lista.length;
      var it=lista[atual];
      var im=dlg.querySelector('img');
      im.src=it.src;im.alt=(it.lado?it.lado+': ':'')+(it.legenda||'');
      dlg.querySelector('.lb-n').textContent=n2(atual+1)+' / '+n2(lista.length);
      dlg.querySelector('.lb-side').textContent=it.lado?it.lado:'';
      dlg.querySelector('.lb-text').textContent=it.legenda||'';
      var um=lista.length<2;
      dlg.querySelector('[data-go="-1"]').hidden=um;
      dlg.querySelector('[data-go="1"]').hidden=um;
    }
    dlg.addEventListener('click',function(e){
      var go=e.target.getAttribute&&e.target.getAttribute('data-go');
      if(go){mostra(atual+Number(go));return}
      if(e.target.hasAttribute('data-close')||e.target===dlg)dlg.close();
    });
    dlg.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'){mostra(atual+1);e.preventDefault()}
      else if(e.key==='ArrowLeft'){mostra(atual-1);e.preventDefault()}
    });
    dlg.addEventListener('close',function(){if(origem)origem.focus()});
  })();
})();
