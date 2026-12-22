/* Мова, відео, YouTube і перегляд картинок. Спільне для обох сторінок. */
(function(){
  var T={
    uk:{tabNew:'Портфоліо 22–26',tabOld:'Портфоліо до ШІ ери',name:'Катерина Гнідаш',hello:'Привіт, я Катерина Гнідаш',role:'Українська художниця та графічна дизайнерка',write:'Напишіть мені',titleNew:'Катерина Гнідаш, портфоліо 22–26',titleOld:'Катерина Гнідаш, портфоліо до ШІ ери',play:'Відтворити відео',pause:'Зупинити відео',open:'Відкрити на весь екран',close:'Закрити',prev:'Попередня',next:'Наступна'},
    en:{tabNew:'Portfolio 22–26',tabOld:'Before the AI era',name:'Kateryna Hnidash',hello:'Hello, I’m Kateryna Hnidash',role:'Ukrainian artist and graphic designer',write:'Write to me',titleNew:'Kateryna Hnidash, portfolio 22–26',titleOld:'Kateryna Hnidash, portfolio before the AI era',play:'Play video',pause:'Pause video',open:'Open full screen',close:'Close',prev:'Previous',next:'Next'}
  };
  var PLAY='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1l11 7-11 7z"/></svg>',PAUSE='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1h4v14H3zM9 1h4v14H9z"/></svg>';
  var $=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var q=(location.search.match(/[?&]lang=(uk|ua|en)/)||[])[1],saved;
  try{saved=localStorage.getItem('lang')}catch(e){}
  var lang=q?(q==='en'?'en':'uk'):(saved||'uk');

  function apply(){
    var t=T[lang];document.documentElement.lang=lang;
    document.title=document.body.dataset.page==='old'?t.titleOld:t.titleNew;
    $('[data-t]').forEach(function(e){e.textContent=t[e.dataset.t]});
    $('[data-uk]').forEach(function(e){e.textContent=e.dataset[lang]||e.dataset.uk});
    $('[data-l]').forEach(function(e){e.setAttribute('aria-label',t[e.dataset.l])});
    $('.lang button').forEach(function(b){b.setAttribute('aria-pressed',b.value===lang)});
    /* мова їде за людиною на іншу вкладку, навіть якщо браузер нічого не зберігає */
    $('.tabs a').forEach(function(a){a.href=a.getAttribute('href').split('?')[0]+(lang==='en'?'?lang=en':'?lang=uk')});
  }
  $('.lang button').forEach(function(b){b.onclick=function(){
    lang=b.value;try{localStorage.setItem('lang',lang)}catch(e){}
    try{history.replaceState(null,'','?lang='+lang+location.hash)}catch(e){}
    apply();
  }});

  /* Проєкти з projects.js */
  function el(tag,cls){var e=document.createElement(tag);if(cls)e.className=cls;return e}
  function both(e,v){if(typeof v==='string')v={uk:v,en:v};e.dataset.uk=v.uk;e.dataset.en=v.en||v.uk;return e}
  function ytThumb(id,alt){return '<img loading="lazy" src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg" alt=""><i>'+PLAY+'</i>'}
  function media(m){
    var r=m.size[0]/m.size[1],box=el('div','item');box.style.aspectRatio=m.size.join('/');box.style.flex=r+' 1 0';
    var alt=m.alt||{uk:'',en:''};
    if(m.image){
      var b=el('button','open');b.dataset.l='open';b.dataset.full=m.image;
      var i=el('img');i.loading='lazy';i.src=m.image;i.alt=alt[lang]||alt.uk||'';b.appendChild(i);box.appendChild(b);
    }else if(m.youtube){
      var y=el('button','yt');y.dataset.yt=m.youtube;y.dataset.l='play';y.innerHTML=ytThumb(m.youtube);y.style.aspectRatio='auto';y.style.height='100%';box.appendChild(y);
    }else{
      var v=el('video');v.src=(m.loop||m.video)+(m.poster?'':'#t=0.1');v.playsInline=true;v.setAttribute('playsinline','');v.preload='metadata';if(m.poster)v.poster=m.poster;
      box.appendChild(v);
      if(m.loop){v.muted=true;v.loop=true;v.dataset.loop='1';
        var p=el('button','toggle');p.dataset.l='play';p.innerHTML=PLAY;box.appendChild(p);
        var sync=function(){p.innerHTML=v.paused?PLAY:PAUSE;p.dataset.l=v.paused?'play':'pause';p.setAttribute('aria-label',T[lang][p.dataset.l])};
        v.onplay=v.onpause=sync;
        p.onclick=function(){if(v.paused){v.dataset.stop='';v.play()}else{v.dataset.stop='1';v.pause()}};
      }else v.controls=true;
    }
    return box;
  }
  var calm0=matchMedia('(prefers-reduced-motion:reduce)').matches;
  var root=document.getElementById('projects');
  if(root)(window.PROJECTS||[]).forEach(function(p){
    var s=el('section','project'),h=el('header','ph'),d=el('div');
    h.appendChild(both(el('h2'),p.client||p.title));
    if(p.type)d.appendChild(both(el('p','type'),p.type));
    if(p.about)d.appendChild(both(el('p','about'),p.about));
    h.appendChild(d);s.appendChild(h);
    p.rows.forEach(function(row){
      /* рядок може бути об'єктом: {label:…} – підзаголовок, {strip:[…]} – стрічка, яку гортають убік */
      if(!Array.isArray(row)){
        if(row.label){s.appendChild(both(el('h3','rowlabel'),row.label));return}
        var st=el('div','strip'+(row.card?' cards':'')),rail=el('div','rail');
        /* card: усі картки стрічки одного розміру, напр. [3,4] */
        row.strip.forEach(function(m){var b=media(m);b.style.flex='';if(row.card)b.style.aspectRatio=row.card.join('/');rail.appendChild(b)});
        st.appendChild(rail);
        ['p','n'].forEach(function(k){var b=el('button','sbtn '+k);b.dataset.l=k==='p'?'prev':'next';b.textContent=k==='p'?'‹':'›';
          b.onclick=function(){rail.scrollBy({left:(k==='p'?-1:1)*rail.clientWidth*.8,behavior:calm0?'auto':'smooth'})};st.appendChild(b)});
        var upd=function(){st.classList.toggle('at-start',rail.scrollLeft<4);st.classList.toggle('at-end',rail.scrollLeft+rail.clientWidth>rail.scrollWidth-4)};
        rail.addEventListener('scroll',upd,{passive:true});setTimeout(upd,0);addEventListener('resize',upd);
        s.appendChild(st);return;
      }
      var tall=row.length>1&&row.every(function(m){return m.size[0]<=m.size[1]});
      var w=el('div','row'+(tall?' swipe':'')),sum=row.reduce(function(a,m){return a+m.size[0]/m.size[1]},0);
      w.style.maxWidth='calc('+sum.toFixed(3)+' * 86vh)';
      row.forEach(function(m){w.appendChild(media(m))});s.appendChild(w);
    });
    root.appendChild(s);
  });

  /* Німі ролики грають лише коли їх видно */
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if('IntersectionObserver' in window&&!calm){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;
      if(e.isIntersecting){if(!v.dataset.stop){var p=v.play();if(p)p.catch(function(){})}}else v.pause();
    })},{threshold:.35});
    $('video[data-loop]').forEach(function(v){io.observe(v)});
  }
  /* Звук лише з одного відео водночас */
  document.addEventListener('play',function(e){if(e.target.dataset.loop)return;$('video').forEach(function(v){if(v!==e.target&&!v.dataset.loop)v.pause()})},true);

  /* YouTube: див. youtube.js */
  if(window.YT_INIT)window.YT_INIT();

  /* Слайдери старої сторінки */
  $('.slider').forEach(function(s){
    var t=s.querySelector('.track'),n=t.children.length,dots=s.querySelector('.dots');
    for(var i=0;i<n;i++)dots.appendChild(el('span',i?'':'on'));
    var at=function(){return Math.round(t.scrollLeft/t.clientWidth)};
    var go=function(k){t.scrollTo({left:((at()+k+n)%n)*t.clientWidth,behavior:calm?'auto':'smooth'})};
    s.querySelector('.p').onclick=function(){go(-1)};s.querySelector('.n').onclick=function(){go(1)};
    t.addEventListener('scroll',function(){var a=at();[].forEach.call(dots.children,function(d,i){d.className=i===a?'on':''})},{passive:true});
  });

  /* Перегляд на весь екран */
  var full=$('[data-full]');
  if(full.length&&window.HTMLDialogElement){
    var dlg=el('dialog','view');
    dlg.innerHTML='<img alt=""><button class="p" data-l="prev">‹</button><button class="n" data-l="next">›</button><button class="x" data-l="close">✕</button>';
    document.body.appendChild(dlg);var im=dlg.firstChild,cur=0;
    var show=function(k){cur=(k+full.length)%full.length;im.src=full[cur].dataset.full};
    full.forEach(function(b,i){b.onclick=function(){show(i);dlg.showModal()}});
    dlg.querySelector('.p').onclick=function(){show(cur-1)};dlg.querySelector('.n').onclick=function(){show(cur+1)};dlg.querySelector('.x').onclick=function(){dlg.close()};
    dlg.onclick=function(e){if(e.target===dlg)dlg.close()};
    dlg.onclose=function(){im.removeAttribute('src')};
    dlg.onkeydown=function(e){if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)};
  }
  apply();
})();
