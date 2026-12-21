/* YouTube-плеєр на сторінці: стартує без звуку, коли відео видно, і стає на паузу, коли його прогортали.
   Якщо людина сама натиснула паузу, відео більше не запускається без неї. */
(function(){
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,players=[];
  function say(p,f,a){if(p.frame.contentWindow)p.frame.contentWindow.postMessage(JSON.stringify({event:'command',func:f,args:a||[]}),'*')}
  function make(b,sound){
    var id=b.dataset.yt,d=document.createElement('div'),f=document.createElement('iframe');
    d.className=b.className;d.style.cssText=b.style.cssText;
    f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&mute='+(sound?0:1)+'&loop=1&playlist='+id+'&rel=0&playsinline=1&enablejsapi=1&origin='+encodeURIComponent(location.origin)+'&hl='+(document.documentElement.lang||'uk');
    f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
    f.referrerPolicy='strict-origin-when-cross-origin';f.title=b.dataset.title||'YouTube';
    var p={frame:f,box:d,seen:true,state:-1,user:false};players.push(p);
    f.onload=function(){f.contentWindow.postMessage(JSON.stringify({event:'listening',id:id}),'*')};
    d.appendChild(f);b.replaceWith(d);
    if(io){io.unobserve(b);d._yt=p;io.observe(d)}
    return p;
  }
  addEventListener('message',function(e){
    if(!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin))return;
    var m;try{m=JSON.parse(e.data)}catch(x){return}
    var s=m&&m.info&&m.info.playerState;if(typeof s!=='number')return;
    players.forEach(function(p){if(p.frame.contentWindow!==e.source)return;
      if(s===2&&p.seen&&p.state===1)p.user=true;
      if(s===1){p.user=false;if(!p.seen)say(p,'pauseVideo')}
      p.state=s;
    });
  });
  var io=!calm&&'IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){
    var p=e.target._yt,on=e.isIntersecting&&e.intersectionRatio>=.5;
    if(!p){if(on)make(e.target);return}
    if(on===p.seen)return;p.seen=on;
    if(!on)say(p,'pauseVideo');else if(!p.user)say(p,'playVideo');
  })},{threshold:[0,.5]}):null;
  window.YT_INIT=function(){
    var local=location.protocol==='file:';
    [].forEach.call(document.querySelectorAll('button[data-yt]'),function(b){
      /* YouTube не грає на сторінці, відкритій як файл, тож там клік веде на сам YouTube */
      b.onclick=function(){if(local)open('https://youtu.be/'+b.dataset.yt,'_blank','noopener');else make(b,true)};
      if(io&&!local)io.observe(b);
    });
  };
  window.YT_PLAYERS=players;
})();
