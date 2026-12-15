'use strict';
/* Twin Postcards — game logic. Click either postcard; finds ring on both. */
const $ = id => document.getElementById(id);
const TIME_LIMIT = 180, MISS_COST = 5, HINT_COOLDOWN = 20;
const state = {
  level: 0, found: new Set(), score: 0, combo: 0, bestCombo: 0,
  timeLeft: TIME_LIMIT, mistakes: 0, hints: 0, playing: false,
  hintReadyAt: 0, sound: true, unlocked: 1, finished: {},
};
try {
  const saved = JSON.parse(localStorage.getItem('twin-postcards') || '{}');
  state.unlocked = Math.min(3, Math.max(1, saved.unlocked || 1));
  state.finished = saved.finished || {};
} catch (e) { /* fresh start */ }
function save() {
  try { localStorage.setItem('twin-postcards', JSON.stringify(
    { unlocked: state.unlocked, finished: state.finished })); } catch (e) {}
}

/* ---- tiny WebAudio pops ---- */
let audioCtx = null;
function tone(freq, dur = .12, type = 'sine', gain = .12, when = 0) {
  if (!state.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime + when;
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t + dur);
  } catch (e) {}
}
const sndFind = combo => { tone(660 + combo * 60, .14, 'triangle', .16); tone(990 + combo * 60, .18, 'triangle', .12, .07); };
const sndMiss = () => tone(160, .2, 'sawtooth', .06);
const sndWin = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .3, 'triangle', .15, i * .13));

/* ---- rendering ---- */
function renderTabs() {
  $('tabs').innerHTML = LEVELS.map((lv, i) => {
    const locked = i >= state.unlocked;
    return `<button class="tab ${i === state.level ? 'active' : ''} ${locked ? 'locked' : ''}"
      data-level="${i}" ${locked ? 'disabled' : ''}>${locked ? '🔒 ' : ''}${lv.city}
      ${state.finished[lv.id] ? '<span class="done">✓</span>' : ''}</button>`;
  }).join('');
  document.querySelectorAll('.tab').forEach(b =>
    b.addEventListener('click', () => startLevel(+b.dataset.level)));
}
function renderStamps() {
  $('stamps').innerHTML = LEVELS[state.level].diffs.map((_, i) =>
    `<div class="stampdot ${state.found.has(i) ? 'found' : ''}">${state.found.has(i) ? '✓' : i + 1}</div>`).join('');
}
function fmtTime(s) { return `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`; }
function renderHud() {
  $('hudFound').textContent = `${state.found.size} / 7`;
  $('hudTime').textContent = fmtTime(state.timeLeft);
  $('chipTime').classList.toggle('warn', state.timeLeft <= 30 && state.playing);
  $('hudScore').textContent = state.score;
  $('hudCombo').textContent = '×' + (1 + Math.min(state.combo, 4));
}
function setMsg(html) { $('msg').innerHTML = html; }

function placeOverlay(el, sceneEl, x, y, size) {
  const r = sceneEl.getBoundingClientRect();
  el.style.left = (x / 640 * 100) + '%';
  el.style.top = (y / 480 * 100) + '%';
  if (size) { const px = size / 640 * r.width; el.style.width = px + 'px'; el.style.height = px + 'px'; }
}
function drawRings(popIndex = -1) {
  document.querySelectorAll('.ring').forEach(e => e.remove());
  const lv = LEVELS[state.level];
  state.found.forEach(i => {
    const d = lv.diffs[i];
    [$('sceneA'), $('sceneB')].forEach(sceneEl => {
      const ring = document.createElement('div');
      ring.className = 'ring' + (i === popIndex ? ' pop' : '');
      ring.innerHTML = '<span class="tick">✓</span>';
      sceneEl.appendChild(ring);
      placeOverlay(ring, sceneEl, d.x, d.y, d.r * 1.28);
    });
  });
}
function burst(sceneEl, x, y) {
  const colors = ['#c8402e', '#e3a72f', '#1f7a72', '#2e5f8a', '#e5638c'];
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.background = colors[i % colors.length];
    sceneEl.appendChild(p);
    placeOverlay(p, sceneEl, x, y);
    const ang = (i / 14) * Math.PI * 2, dist = 34 + Math.random() * 30;
    p.animate([
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(ang) * dist}px), calc(-50% + ${Math.sin(ang) * dist - 14}px)) scale(.3)`, opacity: 0 },
    ], { duration: 620, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => p.remove();
  }
}

/* ---- gameplay ---- */
function startLevel(i) {
  state.level = i;
  state.found = new Set(); state.score = 0; state.combo = 0; state.bestCombo = 0;
  state.timeLeft = TIME_LIMIT; state.mistakes = 0; state.hints = 0;
  state.playing = true; state.hintReadyAt = 0;
  const lv = LEVELS[i];
  $('sceneA').innerHTML = lv.scene(false) + '<div class="crosshair"></div>';
  $('sceneB').innerHTML = lv.scene(true) + '<div class="crosshair"></div>';
  $('capA').textContent = lv.capA; $('capB').textContent = lv.capB;
  $('menuOverlay').classList.remove('show');
  $('winOverlay').classList.remove('show');
  setMsg(`<b>${lv.city}</b> — seven differences are hiding between these postcards.`);
  renderTabs(); renderStamps(); renderHud(); updateHintBtn();
}
function guess(sceneEl, x, y) {
  if (!state.playing) return;
  const lv = LEVELS[state.level];
  let best = -1, bestDist = 1e9;
  lv.diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist < d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    state.found.add(best);
    state.combo += 1; state.bestCombo = Math.max(state.bestCombo, state.combo);
    const gained = 100 + Math.min(state.combo - 1, 4) * 25;
    state.score += gained;
    drawRings(best);
    burst($('sceneA'), lv.diffs[best].x, lv.diffs[best].y);
    burst($('sceneB'), lv.diffs[best].x, lv.diffs[best].y);
    sndFind(state.combo);
    setMsg(`<b>Stamped!</b> ${lv.diffs[best].label}. +${gained} points` +
      (state.combo > 1 ? ` · combo ×${1 + Math.min(state.combo, 4)}` : ''));
    renderStamps(); renderHud();
    if (state.found.size === 7) winLevel();
  } else {
    state.mistakes += 1; state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - MISS_COST);
    sndMiss();
    const xEl = document.createElement('div');
    xEl.className = 'missx'; xEl.textContent = '✗ −5s';
    sceneEl.appendChild(xEl); placeOverlay(xEl, sceneEl, x, y);
    setTimeout(() => xEl.remove(), 750);
    sceneEl.classList.remove('shake'); void sceneEl.offsetWidth; sceneEl.classList.add('shake');
    setMsg('Not there — those two agree. <b>−5 seconds.</b>');
    renderHud();
    if (state.timeLeft <= 0) timeUp();
  }
}
function winLevel() {
  state.playing = false;
  const lv = LEVELS[state.level];
  const timeBonus = state.timeLeft * 2;
  state.score += timeBonus;
  state.finished[lv.id] = Math.max(state.finished[lv.id] || 0, state.score);
  state.unlocked = Math.min(3, Math.max(state.unlocked, state.level + 2));
  save(); sndWin(); renderTabs(); renderHud();
  $('winCity').textContent = lv.city.toUpperCase();
  $('breakdown').innerHTML =
    `<div><span>Differences stamped</span><b>7 / 7</b></div>
     <div><span>Time to spare</span><b>${fmtTime(state.timeLeft)} (+${timeBonus})</b></div>
     <div><span>Best combo</span><b>×${1 + Math.min(state.bestCombo, 4)}</b></div>
     <div><span>Wrong guesses</span><b>${state.mistakes}</b></div>
     <div><span>Hints used</span><b>${state.hints}</b></div>
     <div><span>Total score</span><b>${state.score}</b></div>`;
  $('btnNext').textContent = state.level < 2 ? `Next: ${LEVELS[state.level + 1].city} →` : '✉ Back to postcards';
  setTimeout(() => $('winOverlay').classList.add('show'), 650);
}
function timeUp() {
  state.playing = false;
  setMsg(`<b>Time!</b> You stamped ${state.found.size} of 7 in ${LEVELS[state.level].city}. ` +
    'The postcards are patient — restart and look again.');
  tone(220, .4, 'triangle', .12); tone(174, .5, 'triangle', .12, .25);
}
function useHint() {
  if (!state.playing || Date.now() < state.hintReadyAt) return;
  const lv = LEVELS[state.level];
  const remaining = lv.diffs.map((d, i) => i).filter(i => !state.found.has(i));
  if (!remaining.length) return;
  const i = remaining[Math.floor(Math.random() * remaining.length)];
  const d = lv.diffs[i];
  state.hints += 1; state.combo = 0;
  state.score = Math.max(0, state.score - 30);
  state.hintReadyAt = Date.now() + HINT_COOLDOWN * 1000;
  [$('sceneA'), $('sceneB')].forEach(sceneEl => {
    const ring = document.createElement('div');
    ring.className = 'hintring';
    sceneEl.appendChild(ring);
    placeOverlay(ring, sceneEl, d.x, d.y, d.r * 1.6);
    setTimeout(() => ring.remove(), 2400);
  });
  tone(880, .16, 'sine', .1); tone(1175, .2, 'sine', .08, .1);
  setMsg('The magnifier rings one difference for you. <b>−30 points.</b>');
  renderHud(); updateHintBtn();
}
function updateHintBtn() {
  const wait = Math.ceil((state.hintReadyAt - Date.now()) / 1000);
  const btn = $('btnHint');
  if (wait > 0 && state.playing) { btn.disabled = true; btn.textContent = `🔍 Hint (${wait}s)`; }
  else { btn.disabled = !state.playing; btn.textContent = '🔍 Hint'; }
}

/* ---- input ---- */
function sceneCoords(sceneEl, clientX, clientY) {
  const r = sceneEl.getBoundingClientRect();
  return { x: (clientX - r.left) / r.width * 640, y: (clientY - r.top) / r.height * 480 };
}
[$('sceneA'), $('sceneB')].forEach(sceneEl => {
  sceneEl.addEventListener('click', e => {
    const { x, y } = sceneCoords(sceneEl, e.clientX, e.clientY);
    guess(sceneEl, x, y);
  });
  const cursor = { x: 320, y: 240 };
  sceneEl.addEventListener('keydown', e => {
    const step = e.shiftKey ? 42 : 16;
    const keys = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (keys[e.key]) {
      e.preventDefault();
      cursor.x = Math.min(635, Math.max(5, cursor.x + keys[e.key][0]));
      cursor.y = Math.min(475, Math.max(5, cursor.y + keys[e.key][1]));
      sceneEl.classList.add('kb');
      const ch = sceneEl.querySelector('.crosshair');
      if (ch) placeOverlay(ch, sceneEl, cursor.x, cursor.y);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      guess(sceneEl, cursor.x, cursor.y);
    }
  });
  sceneEl.addEventListener('blur', () => sceneEl.classList.remove('kb'));
});
document.addEventListener('keydown', e => {
  if (e.key === 'h' || e.key === 'H') useHint();
});
$('btnHint').addEventListener('click', useHint);
$('btnRestart').addEventListener('click', () => startLevel(state.level));
$('btnMenu').addEventListener('click', showMenu);
$('btnAgain').addEventListener('click', () => startLevel(state.level));
$('btnNext').addEventListener('click', () =>
  state.level < 2 ? startLevel(state.level + 1) : showMenu());
$('btnSound').addEventListener('click', () => {
  state.sound = !state.sound;
  $('btnSound').textContent = state.sound ? '♪' : '✕';
});
window.addEventListener('resize', () => drawRings());

/* ---- menu ---- */
function showMenu() {
  state.playing = false;
  $('winOverlay').classList.remove('show');
  $('postcards').innerHTML = LEVELS.map((lv, i) => {
    const locked = i >= state.unlocked;
    return `<button class="pcard" data-level="${i}" ${locked ? 'disabled' : ''}>
      ${lv.scene(false)}
      <div class="city">${lv.city} <span style="font-size:13px;opacity:.65">${lv.country}</span></div>
      <div class="desc">${lv.desc}</div>
      <div class="meta"><span>${state.finished[lv.id] ? '✓ stamped · best ' + state.finished[lv.id] : '7 differences'}</span>
      <span class="play">${locked ? '🔒 finish the last city' : 'Play →'}</span></div></button>`;
  }).join('');
  document.querySelectorAll('.pcard').forEach(b =>
    b.addEventListener('click', () => startLevel(+b.dataset.level)));
  $('menuOverlay').classList.add('show');
}

/* ---- clock ---- */
setInterval(() => {
  if (state.playing) {
    state.timeLeft -= 1;
    if (state.timeLeft <= 0) { state.timeLeft = 0; renderHud(); timeUp(); }
    else renderHud();
  }
  updateHintBtn();
}, 1000);

/* ---- boot + screenshot scenes ---- */
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot === 'menu') {
  state.unlocked = 3; state.finished = { paris: 940 };
  startLevel(0); showMenu();
} else if (shot === 'paris') {
  state.unlocked = 3; startLevel(0);
  [0, 1, 6].forEach(i => state.found.add(i));
  state.score = 350; state.combo = 3; state.timeLeft = 161;
  drawRings(); renderStamps(); renderHud();
  setMsg('<b>Stamped!</b> Soup became salad on the menu. +150 points · combo ×4');
} else if (shot === 'barcelona') {
  state.unlocked = 3; startLevel(1);
  [0, 3].forEach(i => state.found.add(i));
  state.score = 225; state.combo = 2; state.timeLeft = 138;
  drawRings(); renderStamps(); renderHud();
  setMsg('<b>Stamped!</b> The mosaic star became a circle. +125 points · combo ×3');
} else if (shot === 'win') {
  state.unlocked = 3; startLevel(2);
  LEVELS[2].diffs.forEach((_, i) => state.found.add(i));
  state.score = 875; state.combo = 5; state.bestCombo = 5; state.timeLeft = 74;
  drawRings(); renderStamps(); renderHud();
  $('winCity').textContent = 'AMSTERDAM';
  $('breakdown').innerHTML =
    `<div><span>Differences stamped</span><b>7 / 7</b></div>
     <div><span>Time to spare</span><b>1:14 (+148)</b></div>
     <div><span>Best combo</span><b>×5</b></div>
     <div><span>Wrong guesses</span><b>1</b></div>
     <div><span>Hints used</span><b>0</b></div>
     <div><span>Total score</span><b>1023</b></div>`;
  $('btnNext').textContent = '✉ Back to postcards';
  setMsg('<b>Stamped!</b> A duckling fell behind. +200 points · combo ×5');
  $('winOverlay').classList.add('show');
} else {
  startLevel(0);
  showMenu();
}
window.__shotReady = true;
