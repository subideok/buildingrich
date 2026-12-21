/* 빌딩앤리치 공통 스크립트 (아임웹: 환경설정 > SEO/헤더설정 > Body 코드에 <script>로 한 번만 넣기)
   1) 등장 애니메이션: data-anim 이 붙은 섹션이 화면에 들어오면 data-in="1" 을 붙임
   2) 화면 맞춤: data-fit 영역이 섹션 높이보다 크면 비율을 줄여서 한 화면에 들어가게 함
   3) 섹션 스크롤(풀페이지): PC(1024px 이상)에서 휠 한 번에 한 섹션씩 이동
      - 성공사례, 강의/세미나 페이지는 NO_FP_PATHS 에 주소를 넣어서 제외
*/
(function () {
  if (window.__brCommon) return; window.__brCommon = 1;

  /* ===== 설정 ===== */
  var FP_ON = true;                       // 섹션 스크롤 쓰지 않으면 false (추가금 미선택 시)
  var NO_FP_PATHS = ['/projects', '/edu'];    // 섹션 스크롤 뺄 페이지 주소(아임웹 실제 URL로 바꾸기). 하위 주소까지 포함
  var SNAP_SELECTOR = 'section[data-screen-label], .br-snap'; // 멈출 위치. 아임웹 기본 위젯 섹션은 섹션 설정의 CSS 클래스에 br-snap 추가
  var HEADER_OFFSET = 0;                  // 고정 헤더 때문에 가려지면 헤더 높이(px) 입력

  var path = location.pathname.replace(/\/+$/, '') || '/';
  var noFp = !FP_ON || /^\/case\d+$/.test(path) || NO_FP_PATHS.some(function (p) { return path === p || path.indexOf(p + '/') === 0; }) || document.querySelector('[data-no-fp]');

  function fit() {
    document.querySelectorAll('[data-fit]').forEach(function (w) {
      var s = w.closest('[data-fit-box]') || w.closest('section'); if (!s) return;
      w.style.zoom = 1;
      var cs = getComputedStyle(s);
      var av = s.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      var z = 1;
      for (var i = 0; i < 6; i++) {
        var h = w.getBoundingClientRect().height; if (h <= av + 1) break;
        z = Math.max(0.6, z * av / h * 0.995); w.style.zoom = String(z); if (z <= 0.6) break;
      }
    });
  }
  function anim() {
    var els = document.querySelectorAll('[data-anim]:not([data-in])');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.setAttribute('data-in', '1'); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.setAttribute('data-in', '1'); io.unobserve(e.target); } }); }, { threshold: 0.25 });
    els.forEach(function (e) { io.observe(e); });
  }
  window.brRefresh = function () { refresh(); };  /* 깃허브 로더용: 섹션을 불러온 뒤 다시 실행 */
  function refresh() { fit(); anim(); steps(); typing(); setTimeout(fit, 300); setTimeout(function () { fit(); anim(); }, 900); setTimeout(fit, 2000); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); }
  /* 스크롤 단계 섹션(메인 칼국수집→스타벅스): 스크롤 위치에 따라 STEP 1~3 강조 */
  function steps() {
    document.querySelectorAll('[data-fp-steps]').forEach(function (sec) {
      var vh = window.innerHeight, n = Math.max(1, Math.round(sec.offsetHeight / vh));
      var i = Math.floor((-sec.getBoundingClientRect().top + vh * 0.5) / vh);
      i = Math.max(0, Math.min(n - 1, i)); if (sec.getAttribute('data-step') !== String(i)) sec.setAttribute('data-step', i);
    });
  }
  window.addEventListener('scroll', steps, { passive: true }); window.addEventListener('resize', steps);
  /* 메인 히어로 타이핑 효과: data-br-type 글자를 한 글자씩 썼다 지웠다 반복 */
  function typing() {
    document.querySelectorAll('[data-br-type]').forEach(function (el) {
      if (el.__typing) return; el.__typing = 1;
      var full = el.getAttribute('data-br-type'), tn = el.firstChild;
      if (!tn || tn.nodeType !== 3) { tn = document.createTextNode(''); el.insertBefore(tn, el.firstChild); }
      var n = 0, L = full.length;
      tn.nodeValue = '';
      function tick(dir) {
        n += dir; tn.nodeValue = full.slice(0, n);
        if (dir > 0 && n >= L) setTimeout(function () { tick(-1); }, 2200);
        else if (dir < 0 && n <= 0) setTimeout(function () { tick(1); }, 600);
        else setTimeout(function () { tick(dir); }, dir > 0 ? 140 : 60);
      }
      setTimeout(function () { tick(1); }, 700);
    });
  }
  window.addEventListener('resize', fit); window.addEventListener('load', refresh);
  if (document.readyState !== 'loading') refresh(); else document.addEventListener('DOMContentLoaded', refresh);

  if (noFp) return;
  var lockEnd = 0, lastW = 0, after = false;
  function secs() { return Array.prototype.filter.call(document.querySelectorAll(SNAP_SELECTOR), function (s) { return !(s.parentElement && s.parentElement.closest(SNAP_SELECTOR)) && s.offsetHeight > 150; }); }
  function go(t) {
    var y0 = window.scrollY, d = t - y0, T = 760, t0 = performance.now(); lockEnd = Date.now() + T;
    var ez = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
    (function step(now) { var k = Math.min(1, (now - t0) / T); window.scrollTo(0, y0 + d * ez(k)); if (k < 1) requestAnimationFrame(step); else after = true; })(performance.now());
  }
  function points() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ps = secs().map(function (s) { return Math.round(s.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET); }).concat(Array.prototype.map.call(document.querySelectorAll('[data-fp-step]'), function (m) { return Math.round(m.getBoundingClientRect().top + window.scrollY); })).filter(function (p) { return p < max - 2; });
    ps.push(max); return Array.from(new Set(ps)).sort(function (a, b) { return a - b; });
  }
  function move(dir, e) {
    var y = window.scrollY, vh = window.innerHeight;
    var cur = secs().find(function (s) { var r = s.getBoundingClientRect(); return r.top <= 2 + HEADER_OFFSET && r.bottom > 2; });
    if (cur && cur.offsetHeight > vh + 4 && !cur.hasAttribute('data-fp-steps')) { var r = cur.getBoundingClientRect(); if (dir > 0 && r.bottom > vh + 4) return false; if (dir < 0 && r.top < -4) return false; }
    var ps = points(); var t = dir > 0 ? ps.find(function (p) { return p > y + 4; }) : ps.slice().reverse().find(function (p) { return p < y - 4; });
    if (t == null) return false; if (e) e.preventDefault(); go(t); return true;
  }
  window.addEventListener('wheel', function (e) {
    if (e.ctrlKey || window.innerWidth < 1024 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    var now = Date.now(), gap = now - lastW; lastW = now;
    if (now < lockEnd) { e.preventDefault(); return; }
    if (after && gap < 180) { e.preventDefault(); return; }
    after = false; var dir = Math.sign(e.deltaY); if (!dir) return; move(dir, e);
  }, { passive: false });
  window.addEventListener('keydown', function (e) {
    var tg = e.target && e.target.tagName; if (/INPUT|TEXTAREA|SELECT/.test(tg || '') || window.innerWidth < 1024) return;
    var k = e.key; var dir = (k === 'PageDown' || k === 'ArrowDown' || (k === ' ' && !e.shiftKey)) ? 1 : (k === 'PageUp' || k === 'ArrowUp' || (k === ' ' && e.shiftKey)) ? -1 : 0;
    if (!dir) return; if (Date.now() < lockEnd) { e.preventDefault(); return; } move(dir, e);
  });
})();
