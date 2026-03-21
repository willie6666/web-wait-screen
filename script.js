// ── Countdown ─────────────────────────────────────
let s = 60;
const cdEl = document.getElementById('cd');
setInterval(() => {
  cdEl.textContent = --s;
  if (s <= 0) location.reload();
}, 1000);

function go() {
  const btn = document.getElementById('btn');
  btn.classList.add('loading');
  btn.disabled = true;
  setTimeout(() => location.reload(), 800);
}

// ── Paw prints: appear right under dog's back feet ─
(function () {
  const lane = document.getElementById('lane');
  const dog  = document.getElementById('dog');
  let lastTs = 0, idx = 0;

  // Back legs sit at SVG x≈52–85, so offset ≈ +60 from dog's left edge
  const FEET_OFFSET = 60;
  const INTERVAL_MS = 320;

  function spawnPaw(x) {
    const el = document.createElement('span');
    el.className = 'paw';
    el.textContent = '🐾';
    if (idx % 2 === 1) el.style.transform = 'scaleX(-1)';
    el.style.bottom = (idx % 2 === 0 ? 3 : 7) + 'px';
    el.style.left   = x + 'px';
    lane.appendChild(el);
    idx++;

    requestAnimationFrame(() =>
      requestAnimationFrame(() => el.classList.add('show'))
    );
    // Start fade after 500ms, finish by 2.3s, remove at 2.5s
    setTimeout(() => el.classList.remove('show'), 500);
    setTimeout(() => el.remove(), 2500);
  }

  function tick(ts) {
    const dr = dog.getBoundingClientRect();
    const lr = lane.getBoundingClientRect();
    const x  = dr.left - lr.left + FEET_OFFSET;

    if (ts - lastTs > INTERVAL_MS && x > 10 && x < lr.width - 10) {
      spawnPaw(x);
      lastTs = ts;
    }
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
})();
