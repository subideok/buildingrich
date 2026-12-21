/* 빌딩앤리치 섹션 로더 (2차 섹션 스크롤 시안)
   아임웹 코드 위젯 사용법:
     <div data-br="main/01-hero"></div>
     <script src="https://cdn.jsdelivr.net/gh/subideok/buildingrich@버전/loader.js"></script>
   - data-br 값 = sections/ 아래 "페이지/섹션" 폴더 이름
   - 섹션 스크롤을 빼야 하는 페이지(강의/세미나 등)는 그 페이지 첫 위젯의 div에 data-no-fp 를 붙이세요
   - 공통 CSS(site.css)와 공통 스크립트(br-common.js)는 처음 한 번만 자동으로 불러옵니다 */
(function () {
  var me = document.currentScript;
  if (!me) { var ss = document.querySelectorAll('script[src*="buildingrich@"][src*="loader.js"]'); me = ss[ss.length - 1]; }
  var base = me.src.replace(/[^\/]*$/, '');
  var G = window.__brLoader = window.__brLoader || { css: false, js: false, jsReady: false };

  function addCss(href) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); }
  if (!G.css) {
    G.css = true;
    addCss('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css');
    addCss('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css');
    addCss(base + 'site.css');
  }
  function refresh() { if (window.brRefresh) window.brRefresh(); }
  function loadCommon() {
    if (G.js) return; G.js = true;
    var s = document.createElement('script'); s.src = base + 'br-common.js';
    s.onload = function () { G.jsReady = true; refresh(); };
    document.body.appendChild(s);
  }
  function abs(html, dir) {
    return html.replace(/(src|poster|href)="(img|icon)\//g, '$1="' + dir + '$2/')
               .replace(/url\((&quot;|'|")?(img|icon)\//g, function (m, q, k) { return 'url(' + (q || '') + dir + k + '/'; });
  }
  function fill(el) {
    if (el.getAttribute('data-br-loaded')) return; el.setAttribute('data-br-loaded', '1');
    var name = el.getAttribute('data-br'); var dir = base + 'sections/' + name + '/';
    fetch(dir + 'section.html').then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (html) {
      el.innerHTML = abs(html, dir);
      el.querySelectorAll('video').forEach(function (v) { v.muted = true; var p = v.play && v.play(); if (p && p.catch) p.catch(function () {}); });
      loadCommon(); refresh();
    }).catch(function (e) { el.innerHTML = '<p style="padding:40px;text-align:center;color:#c00">섹션을 불러오지 못했어요: ' + name + '</p>'; });
  }
  document.querySelectorAll('[data-br]').forEach(fill);
})();
