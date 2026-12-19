/* Seasonal snowfall: shows 1 Dec to 6 Jan only. No clicks blocked, honours reduced motion. */
(function () {
  var d = new Date(), m = d.getMonth(), day = d.getDate();
  if (!(m === 11 || (m === 0 && day <= 6))) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var c = document.createElement('canvas');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483000';
  document.body.appendChild(c);
  var ctx = c.getContext('2d'), W, H, dpr, flakes = [], raf;

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(90, Math.max(30, W / 18)));
    while (flakes.length < n) flakes.push(make(true));
    flakes.length = n;
  }
  function make(anywhere) {
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : -10,
      r: 1.2 + Math.random() * 2.6,
      v: 0.4 + Math.random() * 1.0,
      a: Math.random() * Math.PI * 2,
      s: 0.005 + Math.random() * 0.015,
      o: 0.55 + Math.random() * 0.4
    };
  }
  function tick() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.a += f.s; f.y += f.v; f.x += Math.sin(f.a) * 0.5;
      if (f.y > H + 10) { flakes[i] = make(false); continue; }
      if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,' + f.o + ')';
      ctx.shadowColor = 'rgba(90,110,135,0.45)';
      ctx.shadowBlur = 3;
      ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  }
  window.addEventListener('resize', size);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(tick);
  });
  size();
  raf = requestAnimationFrame(tick);
})();
