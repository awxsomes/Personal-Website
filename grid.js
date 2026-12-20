/* ---------------------------------------------------------------
   graph-paper background that bends around the cursor.

   One <canvas> behind the page. Lines are sampled every few pixels,
   and each sample is pushed away from the (smoothed) cursor with a
   gaussian falloff, so the paper bulges like a soft lens and relaxes
   back as the cursor leaves. Clicks send out a small ripple.

   It only redraws while something is changing; when the cursor is
   still, the loop stops. Lines far from the cursor are drawn as two
   points. Reduced motion → a static grid.

   window.grid.setOffset(x, y, glide) slides the paper (used to keep it
   in step with the project canvas and with page scrolling).
---------------------------------------------------------------- */
(() => {
  const cvs = document.getElementById("grid");
  if (!cvs || !cvs.getContext) return;
  const ctx = cvs.getContext("2d");

  const CELL = 28;        /* minor square, px */
  const MAJOR = 5;        /* a darker line every 5 squares */
  const STEP = 10;        /* sample spacing along a bent line */
  const R = 130;          /* falloff radius of the bulge */
  const PUSH = 0.34;      /* bulge strength (max shift ≈ 0.26·R) */
  const REACH = R * 2.6;  /* beyond this a line is left straight */

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const hover = matchMedia("(hover: hover) and (pointer: fine)");
  let minorColor, majorColor;
  function readColors() {
    const css = getComputedStyle(document.documentElement);
    minorColor = css.getPropertyValue("--grid-minor").trim() || "rgba(60,90,140,.12)";
    majorColor = css.getPropertyValue("--grid-major").trim() || "rgba(60,90,140,.22)";
  }
  readColors();

  let W = 0, H = 0, dpr = 1;
  const off = { x: 0, y: 0, fx: 0, fy: 0, tx: 0, ty: 0, t0: 0, dur: 0 };
  const m = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0, seen: false };
  const ripples = [];
  let raf = 0, last = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cvs.width = Math.round(W * dpr); cvs.height = Math.round(H * dpr);
    draw();
  }

  /* shift of the point (x, y) in screen space */
  function shift(x, y, out) {
    let dx = 0, dy = 0;
    if (m.s > 0.002) {
      const vx = x - m.x, vy = y - m.y, d2 = vx * vx + vy * vy;
      if (d2 < REACH * REACH) {
        const f = PUSH * m.s * Math.exp(-d2 / (R * R));
        dx += vx * f; dy += vy * f;
      }
    }
    for (let i = 0; i < ripples.length; i++) {
      const r = ripples[i];
      const vx = x - r.x, vy = y - r.y, d = Math.sqrt(vx * vx + vy * vy) || 1;
      const w = d - r.rad;
      if (w > -70 && w < 70) {
        const a = r.amp * Math.exp(-(w * w) / 900) * Math.sin(w / 11);
        dx += (vx / d) * a; dy += (vy / d) * a;
      }
    }
    out.x = x + dx; out.y = y + dy;
  }

  /* is anything bending near this line? */
  function near(pos, vertical) {
    if (m.s > 0.002 && Math.abs(pos - (vertical ? m.x : m.y)) < REACH) return true;
    for (const r of ripples) if (Math.abs(pos - (vertical ? r.x : r.y)) < r.rad + 80) return true;
    return false;
  }

  const P = { x: 0, y: 0 };
  function line(vertical, pos) {
    const len = vertical ? H : W;
    if (!near(pos, vertical)) {
      if (vertical) { ctx.moveTo(pos, -2); ctx.lineTo(pos, H + 2); }
      else { ctx.moveTo(-2, pos); ctx.lineTo(W + 2, pos); }
      return;
    }
    for (let t = -STEP; t <= len + STEP; t += STEP) {
      if (vertical) shift(pos, t, P); else shift(t, pos, P);
      if (t === -STEP) ctx.moveTo(P.x, P.y); else ctx.lineTo(P.x, P.y);
    }
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const ox = off.x, oy = off.y;
    const i0 = Math.floor(-ox / CELL) - 1, i1 = Math.ceil((W - ox) / CELL) + 1;
    const j0 = Math.floor(-oy / CELL) - 1, j1 = Math.ceil((H - oy) / CELL) + 1;
    for (const major of [false, true]) {
      ctx.beginPath();
      for (let i = i0; i <= i1; i++) if ((i % MAJOR === 0) === major) line(true, ox + i * CELL);
      for (let j = j0; j <= j1; j++) if ((j % MAJOR === 0) === major) line(false, oy + j * CELL);
      ctx.strokeStyle = major ? majorColor : minorColor;
      ctx.lineWidth = major ? 1 : 0.75;
      ctx.stroke();
    }
  }

  const ease = (t) => 1 - Math.pow(1 - t, 4);

  function tick(now) {
    const dt = Math.min(64, now - (last || now)) / 16.67;
    last = now;
    const k = 1 - Math.pow(1 - 0.2, dt), ks = 1 - Math.pow(1 - 0.07, dt);
    m.x += (m.tx - m.x) * k; m.y += (m.ty - m.y) * k; m.s += (m.ts - m.s) * ks;

    if (off.dur) {
      const t = Math.min(1, (now - off.t0) / off.dur), e = ease(t);
      off.x = off.fx + (off.tx - off.fx) * e; off.y = off.fy + (off.ty - off.fy) * e;
      if (t >= 1) off.dur = 0;
    }
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.rad += 5.5 * dt; r.amp *= Math.pow(0.965, dt);
      if (r.amp < 0.15) ripples.splice(i, 1);
    }
    draw();

    const busy = Math.abs(m.tx - m.x) > 0.2 || Math.abs(m.ty - m.y) > 0.2 || Math.abs(m.ts - m.s) > 0.003 || ripples.length || off.dur;
    raf = busy && !document.hidden ? requestAnimationFrame(tick) : 0;
    if (!raf) last = 0;
  }
  function kick() { if (!raf && !document.hidden) raf = requestAnimationFrame(tick); }

  let pending = 0;
  function redraw() {
    if (raf || pending) return;
    pending = requestAnimationFrame(() => { pending = 0; draw(); });
  }

  const live = () => !motion.matches;

  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch" || !live() || !hover.matches) return;
    m.tx = e.clientX; m.ty = e.clientY; m.ts = 1;
    if (!m.seen) { m.x = m.tx; m.y = m.ty; m.seen = true; }
    kick();
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { m.ts = 0; kick(); });
  window.addEventListener("blur", () => { m.ts = 0; kick(); });
  window.addEventListener("pointerdown", (e) => {
    if (!live() || e.button > 0) return;
    if (ripples.length > 4) ripples.shift();
    ripples.push({ x: e.clientX, y: e.clientY, rad: 0, amp: 7 });
    kick();
  }, { passive: true });

  motion.addEventListener?.("change", () => { m.s = m.ts = 0; ripples.length = 0; draw(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { m.s = m.ts; kick(); } });
  window.addEventListener("resize", resize);

  window.grid = {
    /* re-read the line colours (after the theme changes) */
    refresh() { readColors(); draw(); },
    setOffset(x, y, glide = false) {
      if (glide && live()) {
        Object.assign(off, { fx: off.x, fy: off.y, tx: x, ty: y, t0: performance.now(), dur: 600 });
        kick();
      } else {
        off.dur = 0; off.x = x; off.y = y;
        redraw();
      }
    },
  };

  resize();
})();
