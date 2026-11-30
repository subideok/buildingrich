/* 빌딩앤리치 메인 시안2 로더 */
(function(){
  var me = document.currentScript || document.querySelector('script[src*="buildingrich.js"]');
  var base = me.src.replace(/[^\/]*$/, '');
  var mount = document.getElementById('br-root');
  if (!mount) { mount = document.createElement('div'); me.parentNode.insertBefore(mount, me); }
  function addCss(href){ var l=document.createElement('link'); l.rel='stylesheet'; l.href=href; document.head.appendChild(l); }
  addCss('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css');
  addCss(base + 'style.css');
  fetch(base + 'section.html').then(function(r){ return r.text(); }).then(function(html){
    mount.innerHTML = html.split('src="img/').join('src="' + base + 'img/');
    init();
  });
  function init(){
    var root=document.getElementById('br-main');if(!root)return;
    var hd=root.querySelector('[data-br-hd]'),fgs=root.querySelectorAll('[data-br-fg]'),lw=root.querySelector('[data-br-lw]'),ln=root.querySelector('[data-br-ln]');
    function onScroll(){var s=(window.scrollY||document.documentElement.scrollTop)>40;hd.style.background=s?'#fff':'transparent';hd.style.borderBottomColor=s?'#E8EAEF':'rgba(255,255,255,0.16)';hd.style.boxShadow=s?'0 6px 24px rgba(10,19,48,0.08)':'none';fgs.forEach(function(a){a.style.color=s?'#0A1330':'#fff';});lw.style.opacity=s?0:1;ln.style.opacity=s?1:0;}
    window.addEventListener('scroll',onScroll,{passive:true});onScroll();
    var ddw=root.querySelector('[data-br-ddwrap]'),dd=root.querySelector('[data-br-dd]');
    ddw.addEventListener('mouseenter',function(){dd.style.display='flex';dd.style.flexDirection='column';});ddw.addEventListener('mouseleave',function(){dd.style.display='none';});
    var ty=root.querySelector('[data-br-typed]'),full='지금이 최선일까요?',n=0;
    function tick(d){n+=d;ty.textContent=full.slice(0,n);if(d>0&&n>=full.length)setTimeout(function(){tick(-1);},2200);else if(d<0&&n<=0)setTimeout(function(){tick(1);},600);else setTimeout(function(){tick(d);},d>0?140:60);}
    setTimeout(function(){tick(1);},700);
    function reveal(target,els,thr){var show=function(){els.forEach(function(e){e.style.opacity=1;e.style.transform='none';});};if(!('IntersectionObserver' in window)||!target){show();return;}var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;})){show();io.disconnect();}},{threshold:thr});io.observe(target);}
    reveal(root.querySelector('#case'),root.querySelectorAll('[data-br-pf]'),0.12);
    var st=root.querySelectorAll('[data-br-st]');reveal(st.length?st[0].closest('section'):null,st,0.3);
    var agree=false,ab=root.querySelector('[data-br-agree]'),box=root.querySelector('[data-br-box]'),warn=root.querySelector('[data-br-warn]');
    ab.addEventListener('click',function(){agree=!agree;box.style.background=agree?'#0A1330':'#fff';box.style.borderColor=agree?'#0A1330':'#AEB8C9';box.textContent=agree?'✓':'';warn.style.display='none';});
    root.querySelector('[data-br-submit]').addEventListener('click',function(){if(!agree){warn.style.display='block';return;}root.querySelector('[data-br-form]').style.display='none';root.querySelector('[data-br-done]').style.display='block';});
  }
})();
