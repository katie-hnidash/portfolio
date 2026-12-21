/* «22–26» об'ємними трубками, як «2022» на обкладинці старого портфоліо */
(function(){
  var D={
    two:'M12 46C8 6 92 -4 92 46C92 86 44 100 16 126C-6 146 -10 112 18 110C48 108 66 142 104 120',
    dash:'M4 78C18 66 34 90 50 76',
    six:'M82 16C44 14 8 54 10 96C12 146 88 142 88 98C88 62 40 58 22 88'
  };
  /* форма, зсув по x, ширина трубки, кольори світлої та темної сторони на початку і в кінці */
  var S=[
    ['two',26,['#ff9be8','#ff5fc4'],['#ff7a3d','#d9269b']],
    ['two',146,['#63e6ff','#2f5bff'],['#6f7bff','#4a16c9']],
    ['dash',268,['#ff8a4d','#ff4d2e'],['#ff6fae','#e02c6d']],
    ['two',338,['#b6ffc9','#2fb344'],['#3fd07a','#0b7f4f']],
    ['six',462,['#cf9bff','#7a2ff0'],['#58c8ff','#3426c9']]
  ];
  var W=572,H=210,R=19;
  function hex(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})}
  function mix(a,b,t){return 'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t)}).join(',')+')'}
  var P=S.map(function(s){
    var p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',D[s[0]]);
    var L=p.getTotalLength(),n=Math.round(L*2.2),a=[];
    for(var i=0;i<=n;i++){var q=p.getPointAtLength(L*i/n);a.push([q.x+s[1],q.y+30])}
    return {pts:a,c:[hex(s[2][0]),hex(s[2][1]),hex(s[3][0]),hex(s[3][1])]};
  });
  function draw(cv,from,to){
    var x=cv.getContext('2d'),k=cv.width/W;x.setTransform(k,0,0,k,0,0);
    P.forEach(function(g,j){
      var n=g.pts.length,ease=function(t){t=Math.max(0,Math.min(1,t*1.5-j*.125));return 1-Math.pow(1-t,3)};
      var a=Math.floor(ease(from)*n),b=Math.ceil(ease(to)*n);
      for(var i=a;i<b&&i<n;i++){
        var q=g.pts[i],t=i/n,w=-.9+t*1.5,cx=Math.cos(w)*R,cy=Math.sin(w)*R;
        var gr=x.createLinearGradient(q[0]-cx,q[1]-cy,q[0]+cx,q[1]+cy);
        gr.addColorStop(0,mix(g.c[0],g.c[2],t));gr.addColorStop(1,mix(g.c[1],g.c[3],t));
        x.fillStyle=gr;x.beginPath();x.arc(q[0],q[1],R,0,7);x.fill();
      }
    });
  }
  window.TUBES={draw:draw,W:W,H:H};
  var cv=document.getElementById('tubes');if(!cv)return;
  function size(){cv.width=Math.min(2600,Math.round(cv.clientWidth*Math.min(2,devicePixelRatio||1)));cv.height=Math.round(cv.width*H/W)}
  size();
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden){draw(cv,0,1);var done=true}
  else{var t0,last=0;requestAnimationFrame(function f(t){t0=t0||t;var p=Math.min(1,(t-t0)/1900);draw(cv,last,p);last=p;if(p<1)requestAnimationFrame(f);else done=true})}
  var tm,w0=innerWidth;addEventListener('resize',function(){clearTimeout(tm);tm=setTimeout(function(){if(innerWidth===w0||!done)return;w0=innerWidth;size();draw(cv,0,1)},150)});
})();
