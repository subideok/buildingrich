/* 빌딩앤리치 메인 v4 로더 */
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
    (function(){
    var root=document.getElementById('br-main');if(!root)return;
    var tabs=root.querySelectorAll('[data-br-tab]'),panels=root.querySelectorAll('[data-br-panel]');
    function sel(i){tabs.forEach(function(b,k){var on=k===i,s=b.style;s.border=on?'1px solid #D5DBE5':'1px solid transparent';s.borderLeft=on?'5px solid #0B194C':'5px solid #D5DBE5';s.background=on?'#fff':'transparent';s.color=on?'#0B194C':'#353B4A';s.boxShadow=on?'0 12px 32px rgba(11,25,76,0.10)':'none';b.querySelector('[data-br-no]').style.color=on?'#1C3FAA':'#8A93A6';b.querySelector('[data-br-arrow]').style.opacity=on?1:0.3;});panels.forEach(function(p){p.style.display=+p.getAttribute('data-br-panel')===i?'block':'none';});}
    tabs.forEach(function(b,k){b.addEventListener('click',function(){sel(k);});});
    var nums=root.querySelectorAll('[data-count]');
    function run(el){var end=+el.getAttribute('data-count'),t0=performance.now();function st(t){var p=Math.min(1,(t-t0)/1600);el.textContent=Math.round(end*(1-Math.pow(1-p,3))).toLocaleString('ko-KR');if(p<1)requestAnimationFrame(st);}requestAnimationFrame(st);}
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){run(e.target);io.unobserve(e.target);}});},{threshold:0.4});nums.forEach(function(el){io.observe(el);});}
    var agree=false,ab=root.querySelector('[data-br-agree]'),box=root.querySelector('[data-br-box]'),warn=root.querySelector('[data-br-warn]');
    ab.addEventListener('click',function(){agree=!agree;box.style.background=agree?'#0B194C':'#fff';box.style.borderColor=agree?'#0B194C':'#AEB8C9';box.textContent=agree?'✓':'';warn.style.display='none';});
    root.querySelector('[data-br-submit]').addEventListener('click',function(){if(!agree){warn.style.display='block';return;}root.querySelector('[data-br-form]').style.display='none';root.querySelector('[data-br-done]').style.display='block';});
    })();
  }
})();
