/* ADJOY • Yılbaşı karı. Independent decorative layer on the homepage. */
(() => {
  'use strict';
  const stage = document.getElementById('stage');
  if (!stage || document.getElementById('adjoy-snow') || !window.matchMedia) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const print = matchMedia('print');
  const menu = document.getElementById('navigation');
  const modal = document.getElementById('popup');
  const zones = [stage, ...document.querySelectorAll('#neden, #icerikler, footer')];
  const quiet = [...stage.querySelectorAll('header, .copy, .reel, .featureLine')];
  const layer = document.createElement('canvas');
  layer.id = 'adjoy-snow';
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = 'pointer-events:none;user-select:none;position:fixed;inset:0;width:100%;height:100%;z-index:3;display:block';
  const ctx = layer.getContext('2d');
  if (!ctx) return;

  // Build a tiny set of reusable, softly lit flakes rather than filtering each frame.
  function sprite(kind) {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 72;
    const g = tile.getContext('2d');
    if (!g) return tile;
    g.translate(36, 36);
    const halo = g.createRadialGradient(0, 0, 0, 0, 0, 35);
    const crystal = kind > 1;
    halo.addColorStop(0, crystal ? '#cefff748' : '#ffffff');
    halo.addColorStop(.34, crystal ? '#cff5ff26' : kind ? '#dcf9ffbc' : '#f5fffffa');
    halo.addColorStop(.65, crystal ? '#dcefff09' : kind ? '#e0f5ff47' : '#dcf7ff39');
    halo.addColorStop(1, '#daf4ff00');
    g.fillStyle = halo;
    g.fillRect(-36, -36, 72, 72);
    if (!crystal) return tile;
    g.strokeStyle = '#f1fcff';
    g.lineWidth = kind === 2 ? 3.9 : 3.1;
    g.lineCap = g.lineJoin = 'round';
    g.beginPath();
    for (let arm = 0; arm < 6; arm++) {
      g.moveTo(0, 0); g.lineTo(0, -30);
      g.moveTo(-7, -23); g.lineTo(0, -16); g.lineTo(7, -23);
      if (kind === 3) {
        g.moveTo(-5, -14); g.lineTo(0, -9); g.lineTo(5, -14);
        g.moveTo(0, -8); g.lineTo(7, -4);
      }
      g.rotate(Math.PI / 3);
    }
    g.stroke();
    return tile;
  }

  const flakes = [];
  let art, width, height, compact, bands, shields;
  let raf = 0, last = 0, time = 0, dirty = true, onScreen = true, suspended = false;
  const rand = (lo, hi) => lo + Math.random() * (hi - lo);
  function seed(i) {
    const near = i % 11 === 0, blur = i % 7 === 3;
    const depth = near ? rand(.62, .94) : blur ? rand(.72, 1) : Math.random();
    return {
      x: Math.random(), y: near ? ((i / 11 * .618 + rand(.13, .23)) % 1) : Math.random(), depth, phase: rand(0, 6.28),
      tile: near ? art[2 + (i / 11) % 2] : art[blur ? 1 : 0],
      size: near ? rand(15, 24) : blur ? rand(9, 17) : 2.8 + depth * 5.2,
      alpha: near ? rand(.78, .98) : blur ? rand(.26, .56) : .49 + depth * .5,
      speed: 19 + 41 * depth + rand(0, 13), drift: rand(.58, 1.18),
      spin: near ? rand(.18, .48) * (i % 22 ? 1 : -1) : 0
    };
  }
  function measure() {
    dirty = false;
    const w = layer.clientWidth, h = layer.clientHeight;
    if (!w || !h) return;
    if (w !== width || h !== height) {
      width = w; height = h;
      compact = w < 720;
      const scale = Math.min(devicePixelRatio || 1, 1.6, Math.sqrt(1350000 / (w * h)));
      layer.width = Math.round(w * scale); layer.height = Math.round(h * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const count = Math.max(26, Math.min(compact ? 76 : 194, Math.round(w * h / (compact ? 3970 : 5020))));
      if (!art) art = [0, 1, 2, 3].map(sprite);
      while (flakes.length < count) flakes.push(seed(flakes.length));
      flakes.length = count;
    }
    bands = zones.map(el => el.getBoundingClientRect());
    shields = quiet.map(el => el.getBoundingClientRect());
  }

  // Dark sections only. Keep the edges bright and the type and controls quiet.
  function strength(x, y) {
    let light = 0;
    for (let i = 0; i < bands.length; i++) {
      const b = bands[i];
      const edge = Math.min(y - b.top, b.bottom - y);
      if (edge <= 0) continue;
      light = Math.min(1, edge / 28);
      if (i > 0) return light * (x < width * .07 || x > width * .93 ? .86 : .25);
      break;
    }
    if (light) {
      for (const r of shields) {
        const distance = Math.max(r.left - x, x - r.right, r.top - y, y - r.bottom);
        if (distance < 14) light *= .32 + .68 * Math.max(0, distance) / 14;
      }
    }
    // Let the flakes catch the light in the open margins, even on phones.
    const margin = Math.min(x, width - x);
    const extent = Math.min(95, width * .105);
    return light + (1 - light) * Math.max(0, 1 - Math.max(0, margin) / extent) * Math.min(1, light * 3);
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (last && now - last < 32.7) return;
    const dt = last ? Math.min(.068, (now - last) / 1000) : 0;
    time += dt; last = now;
    if (dirty) measure();
    if (!bands) return;
    ctx.clearRect(0, 0, width, height);
    const breeze = 6 + 11 * Math.sin(time * .44) + 5 * Math.sin(time * .77);
    for (const f of flakes) {
      const phase = f.phase + time * f.drift;
      f.y += dt * f.speed * (compact ? .82 : 1) / (height + 32);
      if (f.y >= 1) { f.y -= 1; f.x = Math.random(); }
      f.x += dt * (breeze * (.54 + f.depth) + 13 * Math.sin(phase)) / (width + 32);
      if (f.x >= 1) f.x -= 1;
      if (f.x < 0) f.x += 1;
      const x = f.x * (width + 32) - 16, y = f.y * (height + 32) - 16;
      const weight = strength(x, y);
      if (!weight) continue;
      const s = f.size * (compact ? .94 : 1);
      ctx.globalAlpha = f.alpha * weight * (.9 + .1 * Math.sin(phase * 1.7));
      if (f.spin) {
        ctx.save(); ctx.translate(x, y); ctx.rotate(f.phase + time * f.spin);
        ctx.drawImage(f.tile, -s/2, -s/2, s, s); ctx.restore();
      } else ctx.drawImage(f.tile, x - s/2, y - s/2, s, s);
    }
  }

  function sync() {
    const enabled = !suspended && !document.hidden && !reduce.matches && !print.matches &&
      onScreen && !modal?.open && !menu?.classList.contains('open');
    if (!enabled) {
      if (raf) cancelAnimationFrame(raf);
      raf = last = 0;
      layer.remove();
      return;
    }
    dirty = true;
    if (!raf) {
      document.body.appendChild(layer);
      raf = requestAnimationFrame(frame);
    }
  }
  const mark = () => { dirty = true; };
  if ('IntersectionObserver' in window) {
    const visible = new Set();
    onScreen = false;
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      onScreen = visible.size > 0;
      sync();
    }, {rootMargin: '-20px 0px'});
    zones.forEach(el => io.observe(el));
  }
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(mark);
    [document.body, ...zones, ...quiet].forEach(el => ro.observe(el));
  }
  const ui = new MutationObserver(sync);
  if (modal) ui.observe(modal, {attributes:true, attributeFilter:['open']});
  if (menu) ui.observe(menu, {attributes:true, attributeFilter:['class']});
  for (const m of [reduce, print]) {
    if (m.addEventListener) m.addEventListener('change', sync);
    else m.addListener(sync);
  }
  window.addEventListener('scroll', mark, {passive:true});
  window.addEventListener('resize', mark, {passive:true});
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pagehide', () => { suspended = true; sync(); });
  window.addEventListener('pageshow', () => { suspended = false; sync(); });
  sync();
})();
