// 박준수 사이트 — 영상 판 고르기 · 전시실 벽 색 · 작업별 등장 효과 · 메뉴 표시
document.documentElement.classList.add('fx');

// A · 첫 화면: "이 사람에게 일을 맡겨도 될까?" → 여섯 작업에서 실제로 다룬 말들이 쏟아졌다가
//     줄이 그어지며 지워지고, 답 = USP 한 문장만 남음
(function () {
  var html = document.documentElement;
  var hero = document.querySelector('.hero');
  var box = hero && hero.querySelector('.chatter');
  if (!box || !html.classList.contains('intro')) return;
  // 여섯 작업(단절 · 말타이포 · 뚝딱메이커 · 마눌루 · 롤렉스×코카콜라 · 홍보 영상)에 실제로 들어간 말
  var said = [
    'SNS 그 속에서 바래진 나를 돌아보다', '보여지는 나, 오늘의 기록', 'Painted Life, Faded Life', 'SIGNAL 01', '단절 · 자아 · 공허',
    'X', 'CONTROLS', '웃어서', '안녕을',
    '뚝딱! 즐기며 배우는 교통안전', '밀며 배우는 버스 놀이', '버스 안에 쏙! 수납 공간', '꺼내고 넣으며 정리 습관',
    '캐릭터와 함께하는 역할놀이', '멈춰요!', '참 잘했어요!', '트램을 타고,', '놀이가 끝나도, 피드로 이어지는 안전 이야기',
    '여기, 아직 따뜻해.', '이것도 같이 볼래?', '빼꼼', '찰싹', '발라당', '에휴', '뭐지', '뭘봐',
    '함께하는 순간, 특별한 한 모금', 'ORIGINAL', 'LIME', 'ZERO SUGAR'
  ];
  var big = { 'X': 1, 'CONTROLS': 1, '웃어서': 1, '뚝딱! 즐기며 배우는 교통안전': 1, 'ZERO SUGAR': 1, '여기, 아직 따뜻해.': 1 };
  var h1 = hero.querySelector('h1');
  var n = window.innerWidth < 600 ? 60 : 120, frag = document.createDocumentFragment(), spans = [];
  // 맨 처음: 맡기려는 사람의 질문 (줄이 그어지지 않고, 답이 나오면 말 무더기와 함께 사라짐)
  var ask = document.createElement('span');
  ask.className = 'w ask';
  ask.innerHTML = '<b>Q.</b>이 사람에게, 일을 맡겨도 될까?';
  frag.appendChild(ask);
  for (var i = 0; i < n; i++) {
    var t = said[(i * 7 + (i >> 3)) % said.length];
    var s = document.createElement('span');
    s.className = 'w' + (big[t] ? ' big' : '');
    s.textContent = t;
    frag.appendChild(s); spans.push(s);
  }
  // 맨 마지막 말 = USP 한 문장 (이것만 줄이 그어지지 않음)
  var keep = document.createElement('span');
  keep.className = 'w keep';
  keep.innerHTML = h1.innerHTML;
  frag.appendChild(keep);
  box.appendChild(frag);
  // 마지막 문장이 화면 안에 보이도록, 넘치는 만큼 앞의 말을 덜어냄
  // (서체가 다 불러와진 뒤 한 번만 잼 — 마지막 문장은 1.3초 뒤에 나타나므로 그 전에 끝남)
  var fitted = false;
  function fit() {
    if (fitted) return; fitted = true;
    var limit = box.clientHeight - 24;
    while (spans.length > 8 && keep.offsetTop + keep.offsetHeight > limit) { box.removeChild(spans.pop()); }
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  setTimeout(fit, 500);

  var timers = [];
  function at(ms, fn) { timers.push(setTimeout(fn, ms)); }
  // 첫 화면 배경 영상: 연출 중엔 멈춰 숨겨 두고, 분홍이 켜진 뒤 처음부터 재생하며 서서히 나타남
  function startVideo() {
    var v = hero.querySelector('.hero-video');
    if (!v || v.dataset.started) return;
    v.dataset.started = '1';
    try { v.currentTime = 0; } catch (e) {}
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  function finish() {
    timers.forEach(clearTimeout);
    startVideo();
    h1.style.transition = ''; h1.style.transform = ''; h1.style.transformOrigin = '';
    hero.classList.add('talk', 'lead', 'say', 'done');
    setTimeout(function () { html.classList.remove('intro'); box.innerHTML = ''; }, 900);
    ['keydown', 'pointerdown'].forEach(function (ev) { window.removeEventListener(ev, finish); });
  }
  // 남은 한 문장이 제자리(제목 자리)로 커지며 옮겨 감
  function grow() {
    var k = keep.getBoundingClientRect(), r = h1.getBoundingClientRect();
    var scale = parseFloat(getComputedStyle(keep).fontSize) / parseFloat(getComputedStyle(h1).fontSize);
    h1.style.transition = 'none';
    h1.style.transformOrigin = '0 0';
    h1.style.transform = 'translate(' + (k.left - r.left) + 'px,' + (k.top - r.top) + 'px) scale(' + scale + ')';
    hero.classList.add('say');           // 제목이 보이고, 말 무더기는 사라짐
    keep.style.visibility = 'hidden';
    void h1.offsetWidth;
    h1.style.transition = 'transform 1.1s cubic-bezier(.2, .8, .2, 1)';
    h1.style.transform = '';
  }
  hero.classList.add('talk');
  at(80, function () { ask.classList.add('in'); });          // 질문이 먼저 (0.8초 머묾)
  var all = spans.concat([keep]);
  all.forEach(function (s, i) { at(900 + i * (1300 / all.length), function () { s.classList.add('in'); }); });
  // 줄긋기 순서는 화면에 맞춰 덜어낸 뒤의 말들로 정함
  at(2900, function () {
    var left = spans.slice().sort(function () { return Math.random() - .5; });
    left.forEach(function (s, i) { timers.push(setTimeout(function () { s.classList.add('x'); }, i * (1200 / left.length))); });
  });
  at(4200, function () { hero.classList.add('lead'); });   // 줄긋기가 끝나면 작은 한 줄이 먼저
  at(4700, grow);
  at(5900, function () { hero.classList.add('done'); startVideo(); });
  at(6600, finish);
  // 기다리기 싫으면 클릭 · 키 한 번으로 바로 완성 화면 (스크롤로는 끊기지 않음)
  ['keydown', 'pointerdown'].forEach(function (ev) { window.addEventListener(ev, finish, { passive: true }); });
})();

// 메뉴 WORK 서브 카테고리: 화살표 버튼으로 열고 닫기 (폰) · 바깥 누르기 / Esc로 닫기
(function () {
  var wrap = document.querySelector('.nav-work');
  var btn = wrap && wrap.querySelector('.sub-btn');
  if (!btn) return;
  function set(open) { wrap.classList.toggle('open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  btn.addEventListener('click', function (e) { e.stopPropagation(); set(!wrap.classList.contains('open')); });
  document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && wrap.classList.contains('open')) { set(false); btn.focus(); } });
  wrap.querySelectorAll('.subnav a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
})();

// 영상 판 고르기: 세로로 긴 화면(폰)은 4:5, 가로 화면은 16:9
(function () {
  var tall = window.matchMedia('(max-aspect-ratio: 1/1)');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  function pick() {
    document.querySelectorAll('video[data-wide]').forEach(function (v) {
      var want = tall.matches ? v.dataset.tall : v.dataset.wide;
      if (v.getAttribute('src') === want) return;
      var wasPlaying = !v.paused;
      v.setAttribute('src', want);
      if (v.hasAttribute('data-bg')) {
        if (document.documentElement.classList.contains('intro') && !v.dataset.started) return;  // 첫 화면 연출이 끝나면 그때 재생
        if (still.matches) { v.removeAttribute('autoplay'); v.pause(); return; }
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      } else if (wasPlaying) { v.play(); }
    });
  }
  pick();
  if (tall.addEventListener) tall.addEventListener('change', pick);
})();

// 질문 카드: 글자를 한 자씩 나눠 둠 (써지는 효과)
document.querySelectorAll('[data-write]').forEach(function (el) {
  var n = 0;
  el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map(function (line) {
    return Array.prototype.map.call(line, function (c) {
      if (c === ' ') return ' ';
      return '<span class="ch" style="--i:' + (n++) + '">' + c + '</span>';
    }).join('');
  }).join('<br>');
});

// 말타이포: .fan 안의 포스터를 첫 장 자리에 한 묶음으로 겹쳐 둠 (펼치기 전 위치)
function stackFans() {
  document.querySelectorAll('.fan').forEach(function (fan) {
    var kids = fan.children;
    if (!kids.length) return;
    var x0 = kids[0].offsetLeft, y0 = kids[0].offsetTop;
    Array.prototype.forEach.call(kids, function (k, i) {
      k.style.setProperty('--i', i);
      k.style.setProperty('--dx', (x0 - k.offsetLeft) + 'px');
      k.style.setProperty('--dy', (y0 - k.offsetTop) + 'px');
      k.style.setProperty('--rot', (i * 3 - 4) + 'deg');
    });
  });
}
stackFans();
window.addEventListener('resize', stackFans);
window.addEventListener('load', stackFans);

// 상세 페이지: .reveal은 화면에 들어오면 한 번 켜짐(페이드 인 · 효과 시작)
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('on'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -22% 0px' });  // 위쪽이 화면 아래 22% 선을 넘으면 켜짐 (키 큰 칸도 바로)
  els.forEach(function (e) { io.observe(e); });
})();

// SERVICES 패널: 화면에 들어오면 떠오르고, 벗어나면 다시 가라앉음 (오갈 때마다)
(function () {
  var els = document.querySelectorAll('.service');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('on'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.target.classList.toggle('on', e.isIntersecting); });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (e) { io.observe(e); });
})();

// 03 상세: 질문 카드 표지를 누르면 영상 재생
document.querySelectorAll('.player').forEach(function (pl) {
  var btn = pl.querySelector('.cover'), v = pl.querySelector('video');
  if (!btn || !v) return;
  btn.addEventListener('click', function () {
    pl.classList.add('playing');
    v.controls = true;
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    v.focus();
  });
});

// 메인 WORK 전시실: 화면 가운데에 가장 가까운 작업만 또렷하게(페이드 인 · 아웃), 페이지 벽 색도 그 작업 색으로
(function () {
  var work = document.getElementById('work');
  if (!work) return;
  var pieces = Array.prototype.slice.call(work.querySelectorAll('.piece'));
  if (!pieces.length) return;
  var ticking = false;
  var body = document.body;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function update() {
    ticking = false;
    var vh = window.innerHeight, mid = vh * 0.5;
    var wr = work.getBoundingClientRect();
    var inWork = wr.top < vh * 0.6 && wr.bottom > vh * 0.6;
    var active = -1, best = Infinity;
    pieces.forEach(function (p, i) {
      var r = p.getBoundingClientRect();
      var d = (r.top <= mid && r.bottom >= mid) ? 0 : Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
      if (d < best) { best = d; active = i; }
    });
    pieces.forEach(function (p, i) {
      var lit = inWork && i === active;
      p.classList.toggle('is-lit', lit);
      p.classList.toggle('on', lit);   // 작업별 등장 효과(화면 켜짐 · 카드 펼침 · 도장 · 스티커)
      // 영상 작업은 가운데 왔을 때만 소리 없이 재생
      var v = p.querySelector('video');
      if (v) {
        if (lit && v.paused && !still) { var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
        else if (!lit && !v.paused) v.pause();
      }
    });
    // 벽 색 = 그 작업의 data-wall (같은 색이 두 번 나와도 됨)
    if (inWork) body.setAttribute('data-wall', pieces[active].getAttribute('data-wall') || String(active + 1));
    else body.removeAttribute('data-wall');
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', update);
  update();
})();

// 메인에서 지금 보고 있는 구역을 메뉴에 표시 (WORK · SERVICES · CONTACT)
(function () {
  var home = document.querySelector('.gnb .home');
  var links = Array.prototype.slice.call(document.querySelectorAll('.gnb nav a[href^="#"]'));
  if (!links.length || !('IntersectionObserver' in window)) return;
  var map = {};
  links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) map[s.id] = a; });
  // 일하는 순서(process)는 ABOUT(일하는 방식)에 이어지는 구역 — ABOUT 메뉴가 켜지게
  var proc = document.getElementById('process');
  if (proc && map.about) map.process = map.about;

  function mark(a) {
    links.forEach(function (l) { l.removeAttribute('aria-current'); });
    if (home) home.removeAttribute('aria-current');
    if (a) a.setAttribute('aria-current', 'page'); else if (home) home.setAttribute('aria-current', 'page');
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) mark(e.target.classList.contains('hero') ? null : map[e.target.id]);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  var hero = document.querySelector('.hero');
  if (hero) io.observe(hero);
  Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
})();
