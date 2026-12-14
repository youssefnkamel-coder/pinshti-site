/* Christmas & New Year theme.
   Runs on its own from 1 December to 10 January (covers Coptic Christmas on 7 January),
   and does nothing for the rest of the year. Preview any day with ?xmas=1, hide with ?xmas=0.
   To remove it completely: delete this file and its <script> line in index.html. */
(function () {
  var q = new URLSearchParams(location.search).get('xmas');
  var d = new Date(), m = d.getMonth(), day = d.getDate();
  var season = m === 11 || (m === 0 && day <= 10);
  if (q === '0' || (!season && q !== '1')) return;

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = `
.xm-lights{position:absolute;left:0;right:0;bottom:-13px;height:18px;display:flex;justify-content:space-around;pointer-events:none;overflow:hidden}
.xm-lights::before{content:"";position:absolute;left:0;right:0;top:0;height:8px;border-bottom:2px solid rgba(242,208,107,.55);border-radius:0 0 50% 50%/0 0 100% 100%}
.xm-lights i{position:relative;top:5px;width:8px;height:12px;border-radius:50% 50% 45% 45%;background:var(--c);box-shadow:0 0 8px 2px var(--c);animation:xm-tw 1.6s ease-in-out infinite;animation-delay:var(--d)}
.xm-lights i::before{content:"";position:absolute;top:-3px;left:2px;width:4px;height:4px;border-radius:1px;background:#6b5520}
@keyframes xm-tw{50%{opacity:.35;box-shadow:none}}
.xm-bar{position:relative;z-index:19;background:linear-gradient(90deg,#14532d,#166534 50%,#14532d);color:#fff;text-align:center;font-weight:800;font-size:clamp(.88rem,2.2vw,1.05rem);padding:22px 44px 9px;border-bottom:2px solid var(--gold)}
.xm-bar b{color:var(--gold-hi)}
.xm-bar button{position:absolute;left:10px;top:50%;margin-top:6px;transform:translateY(-50%);width:28px;height:28px;border:0;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;font-size:1.1rem;line-height:1;cursor:pointer}
.xm-bar button:hover{background:rgba(255,255,255,.3)}
.logo-ring{position:relative}
.xm-hat{position:absolute;width:44%;top:-17%;right:-9%;transform:rotate(18deg);filter:drop-shadow(0 6px 8px rgba(0,0,0,.35));pointer-events:none;z-index:2}
.xm-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:15}
@media (prefers-reduced-motion:reduce){.xm-lights i{animation:none}}
`;
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  // a string of fairy lights hanging under the top bar
  var top = document.querySelector('header.top');
  if (top) {
    var lights = document.createElement('div');
    lights.className = 'xm-lights';
    lights.setAttribute('aria-hidden', 'true');
    var cols = ['#ff4d4d', '#f2d06b', '#4ade80', '#60a5fa', '#f9a8d4'];
    var n = Math.max(10, Math.round(innerWidth / 46));
    for (var i = 0; i < n; i++) {
      var b = document.createElement('i');
      b.style.setProperty('--c', cols[i % cols.length]);
      b.style.setProperty('--d', (i % 3) * 0.5 + 's');
      lights.appendChild(b);
    }
    top.appendChild(lights);
  }

  // greeting bar under the header, can be closed (remembered for the season)
  var key = 'xm-bar-closed-' + (m === 0 ? d.getFullYear() - 1 : d.getFullYear());
  var closed = false;
  try { closed = localStorage.getItem(key) === '1'; } catch (e) {}
  if (top && !closed) {
    var bar = document.createElement('div');
    bar.className = 'xm-bar';
    bar.innerHTML = '🎄 <b>بي نشتي</b> بتتمنالكم سنة <b>' + (m === 11 ? d.getFullYear() + 1 : d.getFullYear()) + '</b> مليانة نجاح 🎁' +
      '<button type="button" aria-label="إغلاق التهنئة">×</button>';
    bar.querySelector('button').addEventListener('click', function () {
      bar.remove();
      try { localStorage.setItem(key, '1'); } catch (e) {}
    });
    top.insertAdjacentElement('afterend', bar);
  }

  // a Santa hat on the logo in the hero
  var ring = document.querySelector('.logo-ring');
  if (ring) {
    ring.insertAdjacentHTML('beforeend',
      '<svg class="xm-hat" viewBox="0 0 120 110" aria-hidden="true">' +
      '<defs><linearGradient id="xmr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e53935"/><stop offset="1" stop-color="#9b111e"/></linearGradient></defs>' +
      '<path d="M14 82 C22 40 48 12 82 10 C98 9 108 22 104 40 C100 30 92 26 84 30 C96 46 102 64 104 82 Z" fill="url(#xmr)"/>' +
      '<rect x="6" y="76" width="106" height="24" rx="12" fill="#fff"/>' +
      '<circle cx="104" cy="42" r="12" fill="#fff"/></svg>');
  }

  // light snowfall over the page (skipped for people who ask for less motion)
  if (reduce) return;
  var cv = document.createElement('canvas');
  cv.className = 'xm-snow';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  var cx = cv.getContext('2d'), W, H, dpr, flakes = [];
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var want = Math.round(Math.min(90, W / 14));
    while (flakes.length < want) flakes.push(mk(true));
    flakes.length = want;
  }
  function mk(any) {
    return { x: Math.random() * W, y: any ? Math.random() * H : -10, r: 1 + Math.random() * 2.6,
             s: 0.4 + Math.random() * 1.1, w: Math.random() * 6.28, a: 0.5 + Math.random() * 0.45 };
  }
  size();
  addEventListener('resize', size);
  var last = 0;
  function tick(t) {
    var dt = Math.min(3, (t - last) / 16.7 || 1); last = t;
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.s * dt; f.w += 0.02 * dt; f.x += Math.sin(f.w) * 0.4 * dt;
      if (f.y > H + 5) { flakes[i] = mk(false); continue; }
      cx.globalAlpha = f.a;
      cx.fillStyle = '#fff';
      cx.shadowColor = 'rgba(120,120,140,.6)'; cx.shadowBlur = 2;
      cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283); cx.fill();
    }
    if (!document.hidden) requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { last = 0; requestAnimationFrame(tick); } });
  requestAnimationFrame(tick);
})();
