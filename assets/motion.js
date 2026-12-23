(function(){
  /* reveal on scroll (safe to run alongside page scripts) */
  if('IntersectionObserver' in window){var rio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');rio.unobserve(e.target);}});},{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){rio.observe(el);});}
  else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('visible');});}

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer: fine)').matches;

  /* scroll progress + nav state + timeline fill */
  var bar=document.createElement('div');bar.className='scroll-progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
  var nav=document.querySelector('nav'), tl=document.querySelector('.exp-timeline'), ticking=false;
  function upd(){
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    bar.style.transform='scaleX('+(max>0?h.scrollTop/max:0)+')';
    if(nav) nav.classList.toggle('scrolled',h.scrollTop>30);
    if(tl){var r=tl.getBoundingClientRect(),vh=innerHeight;
      var p=Math.min(1,Math.max(0,(vh*.6-r.top)/r.height));tl.style.setProperty('--prog',p.toFixed(3));}
    ticking=false;
  }
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(upd);}},{passive:true});
  addEventListener('resize',upd);upd();

  /* stagger children inside grids */
  document.querySelectorAll('.stats-inner,.spec-grid').forEach(function(g){
    Array.prototype.forEach.call(g.children,function(c,i){c.style.setProperty('--d',(i%4)*0.09+'s');});
  });

  /* split headings into words for a masked reveal */
  if(!reduce){
    document.querySelectorAll('.section-heading,.footer-sign').forEach(function(h){
      var i=0;
      (function walk(node){
        Array.prototype.slice.call(node.childNodes).forEach(function(n){
          if(n.nodeType===3){
            var frag=document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function(part){
              if(!part) return;
              if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(part));return;}
              var w=document.createElement('span');w.className='w';
              var s=document.createElement('span');s.textContent=part;s.style.setProperty('--i',i++);
              w.appendChild(s);frag.appendChild(w);
            });
            node.replaceChild(frag,n);
          } else if(n.nodeType===1 && n.tagName!=='BR'){ walk(n); }
        });
      })(h);
      h.classList.add('split');
      if(!h.classList.contains('reveal')){h.classList.add('reveal');}
    });
    /* observe headings that were not part of the initial reveal set */
    var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('visible');io2.unobserve(e.target);}});},{threshold:.15});
    document.querySelectorAll('.split').forEach(function(el){io2.observe(el);});
  }

  if(reduce || !fine) return;

  /* pointer spotlight on specialty cards */
  document.querySelectorAll('.spec-card').forEach(function(c){
    c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();
      c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');});
  });

  /* hero parallax */
  var hero=document.querySelector('.hero'), stage=document.querySelector('.photo-stage');
  if(hero&&stage){
    hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();
      stage.style.setProperty('--px',((e.clientX-r.left)/r.width-.5)*2);stage.style.setProperty('--py',((e.clientY-r.top)/r.height-.5)*2);});
    hero.addEventListener('pointerleave',function(){stage.style.setProperty('--px',0);stage.style.setProperty('--py',0);});
  }

  /* magnetic buttons */
  document.querySelectorAll('.magnetic').forEach(function(b){
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();
      b.style.transform='translate('+((e.clientX-r.left)/r.width-.5)*10+'px,'+((e.clientY-r.top)/r.height-.5)*8+'px)';});
    b.addEventListener('pointerleave',function(){b.style.transform='';});
  });
})();
