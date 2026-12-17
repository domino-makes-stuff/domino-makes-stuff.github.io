(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- progress bar + reveal ---------- */
  const bar = $('#bar');
  function onScroll() {
    const h = document.documentElement;
    const max = h.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

  /* ---------- count-up ---------- */
  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    cio.unobserve(e.target);
    const end = +e.target.dataset.count; if (reduce) return;
    const t0 = performance.now(), dur = 1100;
    (function tick(t) {
      const p = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
      e.target.textContent = Math.round(end * eased);
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }), { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach((el) => cio.observe(el));

  /* ---------- project cards + filters ---------- */
  const grid = $('#grid'), chips = $('#chips');
  const tagList = ['All', 'CAD', 'Controls', 'Embedded', 'Fabrication', 'Competition', 'Analysis'];
  let active = 'All';

  PROJECTS.forEach((p, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'card rv' + (i === 0 ? ' feat' : ''); b.dataset.id = p.id; b.dataset.tags = p.tags.join(',');
    const first = p.media[0];
    const imgs = p.media.filter((m) => m.type === 'img').length, vids = p.media.length - imgs;
    b.innerHTML =
      (first
        ? '<div class="ph"><img loading="lazy" decoding="async" alt="" src="' + (first.type === 'vid' ? first.poster : first.src) + '" style="object-position:' + (p.focus || '50% 50%') + '">' +
          '<span class="count">' + imgs + ' photos' + (vids ? ' + ' + vids + ' video' + (vids > 1 ? 's' : '') : '') + '</span></div>'
        : '<div class="ph soon"><span>Photos and video<small>coming soon</small></span></div>') +
      '<div class="body"><span class="num">PROJECT ' + p.num + '</span><h3>' + p.title + '</h3><span class="meta">' + p.meta + '</span>' +
      '<p class="short">' + p.short + '</p>' +
      '<div class="tags">' + p.tags.map((t) => '<span class="tag">' + t + '</span>').join('') + '</div>' +
      '<span class="go">Open project <i>\u2192</i></span></div>';
    b.setAttribute('aria-label', 'Open project: ' + p.title);
    b.addEventListener('click', () => { location.hash = p.id; });
    grid.appendChild(b); io.observe(b);

    /* pointer tilt */
    if (!reduce) {
      b.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        b.style.transform = 'perspective(1000px) translateY(-4px) rotateX(' + (-y * 3) + 'deg) rotateY(' + (x * 4) + 'deg)';
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    }
  });

  tagList.forEach((t) => {
    const n = t === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.tags.includes(t)).length;
    const c = document.createElement('button');
    c.type = 'button'; c.className = 'chip'; c.setAttribute('aria-pressed', t === 'All'); c.innerHTML = t + '<small>' + n + '</small>';
    c.addEventListener('click', () => {
      active = t;
      chips.querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-pressed', x === c));
      let first = true;
      grid.querySelectorAll('.card').forEach((card) => {
        const show = t === 'All' || card.dataset.tags.split(',').includes(t);
        card.classList.toggle('hide', !show);
        card.classList.toggle('feat', show && first);
        if (show) first = false;
        if (show && !reduce) card.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'ease-out' });
      });
    });
    chips.appendChild(c);
  });

  /* ---------- modal viewer ---------- */
  const modal = $('#modal'), stage = $('#m-stage'), thumbs = $('#m-thumbs');
  let cur = null, idx = 0, lastFocus = null;

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function fill(sel, arr) { $(sel).innerHTML = arr.map((t) => '<li>' + esc(t) + '</li>').join(''); }

  function show(i) {
    const p = cur; stage.innerHTML = '';
    if (!p.media.length) {
      stage.innerHTML = '<div class="soon"><span>Photos and video<small>coming soon</small></span></div>';
      $('#m-cap').textContent = ''; $('#m-count').textContent = '';
      $('#m-prev').style.display = $('#m-next').style.display = $('#m-thumbs').style.display = 'none';
      return;
    }
    idx = (i + p.media.length) % p.media.length;
    const m = p.media[idx];
    let el;
    if (m.type === 'vid') {
      el = document.createElement('video');
      el.src = m.src; el.poster = m.poster; el.controls = true; el.loop = true; el.muted = true; el.playsInline = true; el.preload = 'metadata';
      el.setAttribute('aria-label', m.cap);
      stage.appendChild(el);
      const pr = el.play(); if (pr && pr.catch) pr.catch(() => {});
    } else {
      el = document.createElement('img'); el.src = m.src; el.alt = m.cap; stage.appendChild(el);
    }
    $('#m-cap').textContent = m.cap;
    $('#m-count').textContent = (idx + 1) + ' / ' + p.media.length;
    thumbs.querySelectorAll('button').forEach((b, j) => {
      if (j === idx) { b.setAttribute('aria-current', 'true'); b.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); } else b.removeAttribute('aria-current');
    });
    const multi = p.media.length > 1;
    $('#m-prev').style.display = $('#m-next').style.display = multi ? '' : 'none';
    $('#m-thumbs').style.display = multi ? '' : 'none';
  }

  function openProject(id, push) {
    const p = PROJECTS.find((x) => x.id === id); if (!p) return false;
    cur = p; lastFocus = document.activeElement;
    $('#m-meta').textContent = 'Project ' + p.num + ' \u00B7 ' + p.meta;
    $('#m-title').textContent = p.title;
    $('#m-outcome').textContent = p.outcome;
    fill('#m-contrib', p.contrib); fill('#m-details', p.details);
    thumbs.innerHTML = '';
    p.media.forEach((m, j) => {
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show: ' + m.cap);
      b.innerHTML = '<img alt="" src="' + (m.type === 'vid' ? m.poster : m.src) + '">' + (m.type === 'vid' ? '<span class="play">\u25B6</span>' : '');
      b.addEventListener('click', () => show(j)); thumbs.appendChild(b);
    });
    const k = PROJECTS.indexOf(p), pp = PROJECTS[(k + PROJECTS.length - 1) % PROJECTS.length], np = PROJECTS[(k + 1) % PROJECTS.length];
    $('#m-pp').textContent = '\u2190 ' + pp.title; $('#m-pp').onclick = () => { location.hash = pp.id; };
    $('#m-np').textContent = np.title + ' \u2192'; $('#m-np').onclick = () => { location.hash = np.id; };
    $('#m-info').scrollTop = 0;
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
    show(0);
    $('#m-close').focus({ preventScroll: true });
    return true;
  }
  function closeModal() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock');
    stage.innerHTML = ''; cur = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function route() {
    const id = location.hash.slice(1);
    if (PROJECTS.some((p) => p.id === id)) openProject(id); else closeModal();
  }
  addEventListener('hashchange', route);
  $('#m-close').addEventListener('click', () => { location.hash = 'work'; });
  modal.addEventListener('click', (e) => { if (e.target === modal) $('#m-close').click(); });
  $('#m-prev').addEventListener('click', () => show(idx - 1));
  $('#m-next').addEventListener('click', () => show(idx + 1));
  addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') $('#m-close').click();
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'Tab') {
      const f = [...modal.querySelectorAll('button:not([style*="display: none"])')].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  route();

  /* ---------- copy email ---------- */
  $('#copy').addEventListener('click', async (e) => {
    const b = e.currentTarget, old = b.textContent;
    try { await navigator.clipboard.writeText('dominic.alamsjah@gmail.com'); b.textContent = 'Copied'; }
    catch (err) { b.textContent = 'Select the address above'; }
    setTimeout(() => { b.textContent = old; }, 1800);
  });

  /* ---------- hero tentacle ---------- */
  const cv = $('#tent'), ctx = cv.getContext('2d'), st = $('#stage');
  const rk = $('#rk'), rb = $('#rb');
  let W = 0, H = 0, dpr = 1;
  let theta = 0.5, target = 0.5, lastMove = 0, mx = null, my = null, running = false;
  const NAVY = '#03203a', TEND = '#5fe3e6', TIP = '#9ff5e6', LINE = '#ffffff';

  function resize() {
    dpr = Math.min(2, devicePixelRatio || 1);
    const r = st.getBoundingClientRect(); W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function pt(L, k, s) { // point and tangent angle along a constant-curvature arc, base pointing up
    const a = k * s;
    if (Math.abs(k) < 1e-5) return { x: 0, y: -s, a: 0 };
    return { x: (1 - Math.cos(a)) / k, y: -Math.sin(a) / k, a: a };
  }
  const bub = Array.from({ length: 16 }, (_, i) => ({ x: (i * 0.618 % 1), y: (i * 0.37 % 1), r: 2 + (i % 4) * 1.6, s: 0.00004 + (i % 5) * 0.000018 }));
  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(190,245,250,.28)';
    bub.forEach((b) => {
      const y = reduce ? b.y : ((b.y - (t || 0) * b.s) % 1 + 1) % 1;
      ctx.beginPath(); ctx.arc(b.x * W + Math.sin(y * 9 + b.r) * 6, y * H, b.r, 0, 6.2832); ctx.fill();
    });
    // faint ruler grid
    ctx.strokeStyle = LINE; ctx.lineWidth = 1; ctx.globalAlpha = .07;
    for (let x = 0; x < W; x += 32) { ctx.beginPath(); ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y + .5); ctx.lineTo(W, y + .5); ctx.stroke(); }
    ctx.globalAlpha = 1;
    const bx = W / 2, by = H - 64, L = Math.min(H * 0.66, W * 0.8);
    const k = theta / L;
    // base plate
    ctx.fillStyle = NAVY; ctx.beginPath(); ctx.roundRect(bx - 74, by + 6, 148, 26, 8); ctx.fill();
    ctx.fillStyle = '#12506e'; ctx.beginPath(); ctx.roundRect(bx - 50, by - 8, 100, 18, 6); ctx.fill();
    ctx.save(); ctx.translate(bx, by);
    // tendons
    ctx.strokeStyle = TEND; ctx.lineWidth = 1.6;
    [-1, 1].forEach((side) => {
      ctx.beginPath();
      for (let s = 0; s <= L; s += 6) {
        const q = pt(L, k, s), w = (15 - 5 * (s / L)) * side;
        const x = q.x + Math.cos(q.a) * w, y = q.y + Math.sin(q.a) * w;
        if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    // vertebrae
    const N = 15, seg = L / N;
    for (let i = 0; i < N; i++) {
      const s = (i + .5) * seg, q = pt(L, k, s), w = 36 - 14 * (s / L), h = seg * .8;
      ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.a);
      ctx.fillStyle = '#e6fbff'; ctx.strokeStyle = NAVY; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = NAVY; ctx.fillRect(-w / 2 + 6, -1.5, w - 12, 3);
      ctx.restore();
    }
    const tip = pt(L, k, L);
    ctx.fillStyle = TIP; ctx.beginPath(); ctx.arc(tip.x, tip.y, 9, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = '#e6fbff'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.restore();
    // readout (assume the 230 mm lab segment)
    rk.textContent = '\u03BA ' + (theta / 0.23).toFixed(1) + ' m\u207B\u00B9';
    rb.textContent = Math.round(Math.abs(theta) * 180 / Math.PI) + '\u00B0';
  }
  function frame(t) {
    if (!reduce) {
      if (mx !== null && t - lastMove < 3500) {
        const r = st.getBoundingClientRect(), bx = r.left + r.width / 2, by = r.top + r.height - 64;
        const phi = Math.atan2(mx - bx, Math.max(40, by - my));
        target = Math.max(-2.9, Math.min(2.9, 2 * phi));
      } else {
        target = Math.sin(t / 1700) * 1.25; // idle sway
      }
      theta += (target - theta) * 0.1;
    }
    draw(t);
    if (running) requestAnimationFrame(frame);
  }
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; lastMove = performance.now(); }, { passive: true });
  new ResizeObserver(() => { resize(); draw(); }).observe(st);
  resize();
  if (reduce) { theta = 0.9; draw(); }
  else {
    new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !running) { running = true; requestAnimationFrame(frame); }
      else if (!e.isIntersecting) running = false;
    })).observe(st);
  }
})();
