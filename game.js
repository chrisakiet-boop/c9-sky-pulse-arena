import { ArcadeAudio } from "./audio.js";
import { drawArenaBackdrop, drawArmoredMecha, drawEnemyInterceptor } from "./mecha-renderer.js?v=53";

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const W = canvas.width;
const H = canvas.height;
const MATCH_DURATION = 45.0;
const LB_KEY = "c9_sky_pulse_leaderboard_v1";

const DEFAULT_LB = [
  { tag: "VALKYRIE_01", score: 6850, tier: "CHALLENGER" },
  { tag: "SKY_ACE_99", score: 6120, tier: "CHALLENGER" },
  { tag: "NEON_PILOT", score: 5240, tier: "GRANDMASTER" },
  { tag: "KINETIC_DEV", score: 4480, tier: "DIAMOND" },
  { tag: "PULSE_BOT", score: 3890, tier: "DIAMOND" },
];

const audio = new ArcadeAudio();

const state = {
  running: false,
  timeLeft: MATCH_DURATION,
  score: 0,
  combo: 1,
  maxCombo: 1,
  orbsCaught: 0,
  hitsTaken: 0,
  overchargeTimer: 0,
  dashCooldown: 0,
  dashBurst: 0,
  shake: 0,
  gameSpeed: 1,
  shieldHp: 100,
  fireAcc: 0,
  bolts: [],
  tag: "C9_CHRIS",
  player: { x: W * 0.5, y: H * 0.55, tx: W * 0.5, ty: H * 0.55, r: 22, trail: [] },
  keys: new Set(),
  orbs: [],
  hazards: [],
  particles: [],
  popups: [],
  stars: Array.from({ length: 65 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    s: 1 + Math.random() * 2.2,
    v: 18 + Math.random() * 42,
  })),
  spawnOrbAcc: 0,
  spawnHazardAcc: 0,
  spawnRingAcc: 0,
};

const els = {
  score: document.getElementById("hud-score"),
  combo: document.getElementById("hud-combo"),
  time: document.getElementById("hud-time"),
  phase: document.getElementById("hud-phase"),
  ocFill: document.getElementById("oc-fill"),
  startOverlay: document.getElementById("overlay-start"),
  resultOverlay: document.getElementById("overlay-result"),
  tagInput: document.getElementById("player-tag"),
  lbList: document.getElementById("leaderboard-list"),
  btnPlay: document.getElementById("btn-play"),
  btnReplay: document.getElementById("btn-replay"),
  btnShare: document.getElementById("btn-share-card"),
  btnSound: document.getElementById("btn-sound"),
  btnQr: document.getElementById("btn-qr"),
  btnDash: document.getElementById("btn-mobile-dash"),
  qrModal: document.getElementById("qr-modal"),
  qrClose: document.getElementById("qr-close"),
  qrBox: document.getElementById("qr-svg-box"),
  qrUrl: document.getElementById("qr-url-text"),
  p1: document.getElementById("phase-1"),
  p2: document.getElementById("phase-2"),
  p3: document.getElementById("phase-3"),
};

function getTier(score) {
  if (score >= 6000) return "CHALLENGER";
  if (score >= 4500) return "GRANDMASTER";
  if (score >= 3000) return "DIAMOND";
  if (score >= 1600) return "PLATINUM";
  return "GOLD";
}

function loadLeaderboard() {
  try {
    const raw = localStorage.getItem(LB_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch {}
  return [...DEFAULT_LB];
}

function saveLeaderboard(list) {
  try {
    localStorage.setItem(LB_KEY, JSON.stringify(list.slice(0, 8)));
  } catch {}
}

function renderLeaderboard() {
  const list = loadLeaderboard().sort((a, b) => b.score - a.score).slice(0, 7);
  els.lbList.innerHTML = list.map((row, i) => `
    <li class="lb-row ${i === 0 ? "top1" : ""}">
      <div class="lb-left">
        <span class="lb-rank">${i + 1}</span>
        <span>${row.tag}</span>
      </div>
      <span class="lb-score">${row.score.toLocaleString()}</span>
    </li>
  `).join("");
}

function addParticles(x, y, color, count = 16) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 70 + Math.random() * 210;
    state.particles.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      life: 0.45 + Math.random() * 0.35,
      maxLife: 0.8,
      r: 2.5 + Math.random() * 3.5,
      color,
    });
  }
}

function addPopup(x, y, text, color) {
  state.popups.push({ x, y, text, color, life: 0.85 });
}

function triggerDash() {
  if (!state.running || state.dashCooldown > 0) return;
  state.dashCooldown = 2.4;
  state.dashBurst = 0.22;
  audio.dash();
  addParticles(state.player.x, state.player.y, "#38BDF8", 18);
  addPopup(state.player.x, state.player.y - 24, "SKY DASH!", "#38BDF8");
}

function startMatch() {
  const cleanTag = (els.tagInput.value || "C9_FAN").trim().toUpperCase().slice(0, 14) || "C9_FAN";
  state.tag = cleanTag;
  state.running = true;
  state.timeLeft = MATCH_DURATION;
  state.score = 0;
  state.combo = 1;
  state.maxCombo = 1;
  state.orbsCaught = 0;
  state.hitsTaken = 0;
  state.overchargeTimer = 0;
  state.dashCooldown = 0;
  state.dashBurst = 0;
  state.shake = 0;
  state.orbs = [];
  state.hazards = [];
  state.bolts = [];
  state.arcs = [];
  state.rings = [];
  state.killStreak = 0;
  state.killTimer = 0;
  state.bossTimer = 10;
  state.shieldHp = 100;
  state.fireAcc = 0;
  state.particles = [];
  state.popups = [];
  state.player.x = W * 0.5;
  state.player.y = H * 0.55;
  state.player.tx = W * 0.5;
  state.player.ty = H * 0.55;
  state.player.trail = [];
  state.spawnOrbAcc = 0;
  state.spawnHazardAcc = 0;
  state.spawnRingAcc = 0;

  els.startOverlay.hidden = true;
  els.resultOverlay.hidden = true;
  audio.overcharge();
  for (let i = 0; i < 4; i++) spawnOrb(false);
}

function spawnOrb(isGold = false, isRing = false) {
  const pad = 70;
  const x = pad + Math.random() * (W - pad * 2);
  const y = pad + Math.random() * (H - pad * 2);
  state.orbs.push({
    x, y,
    r: isRing ? 22 : (isGold ? 18 : 16),
    kind: isRing ? "ring" : (isGold ? "gold" : "sky"),
    ttl: isGold ? 4.2 : 7.5,
    pulse: Math.random() * Math.PI * 2,
  });
}

function spawnHazard(elapsed, isBoss = false) {
  const side = Math.floor(Math.random() * 4);
  let x, y;
  if (side === 0) { x = Math.random() * W; y = -32; }
  else if (side === 1) { x = W + 32; y = Math.random() * H; }
  else if (side === 2) { x = Math.random() * W; y = H + 32; }
  else { x = -32; y = Math.random() * H; }
  const angle = Math.atan2(state.player.y - y + (Math.random() - 0.5) * 180, state.player.x - x + (Math.random() - 0.5) * 180);
  const speed = isBoss ? 115 : (175 + elapsed * 4.5 + Math.random() * 65);
  state.hazards.push({
    x, y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    r: isBoss ? 32 : 17,
    rot: 0,
    boss: isBoss,
    hp: isBoss ? 8 : 1,
    maxHp: isBoss ? 8 : 1,
    flash: 0,
  });
  if (isBoss) addPopup(W / 2, 95, "⚠ DREADNOUGHT BOSS INCOMING!", "#FF3358");
}

function triggerNovaBlast() {
  if (!state.running || state.dashCooldown > 0) return;
  state.dashCooldown = 2.4;
  state.dashBurst = 0.28;
  state.shake = 12;
  state.rings = state.rings || [];
  state.rings.push({ x: state.player.x, y: state.player.y, r: 22, maxR: 230, life: 0.45, color: "#00C8FF" });
  audio.overcharge();
  let kills = 0;
  for (let j = state.hazards.length - 1; j >= 0; j--) {
    const h = state.hazards[j];
    if (Math.hypot(h.x - state.player.x, h.y - state.player.y) < 230) {
      h.hp -= 5;
      h.flash = 1;
      if (h.hp <= 0) {
        state.hazards.splice(j, 1);
        kills += 1;
        state.score += h.boss ? 800 : 150;
        addParticles(h.x, h.y, "#00C8FF", 22);
      }
    }
  }
  if (kills >= 2) addPopup(state.player.x, state.player.y - 34, `💥 NOVA BLAST ×${kills} KO!`, "#7EE3FF");
}
canvas.addEventListener("mousedown", () => { if (state.running) triggerNovaBlast(); });

function finishMatch() {
  state.running = false;
  audio.finish();
  const tier = getTier(state.score);
  const list = loadLeaderboard();
  list.push({ tag: state.tag, score: state.score, tier });
  list.sort((a, b) => b.score - a.score);
  saveLeaderboard(list);
  renderLeaderboard();

  const rank = list.findIndex((r) => r.tag === state.tag && r.score === state.score) + 1;
  const dodgePct = Math.max(0, Math.round(100 - state.hitsTaken * 12));

  document.getElementById("res-rank-badge").textContent = `${tier} TIER`;
  document.getElementById("res-title").textContent = `${state.tag} · MATCH COMPLETE`;
  document.getElementById("res-score").textContent = state.score.toLocaleString();
  document.getElementById("res-combo").textContent = `x${state.maxCombo}`;
  document.getElementById("res-orbs").textContent = String(state.orbsCaught);
  document.getElementById("res-dodge").textContent = `${dodgePct}%`;
  document.getElementById("res-rank").textContent = `#${rank}`;
  els.resultOverlay.hidden = false;
}

function update(dt) {
  for (const s of state.stars) {
    s.y += s.v * dt * (state.overchargeTimer > 0 ? 0.35 : 1);
    if (s.y > H) { s.y = -4; s.x = Math.random() * W; }
  }

  if (!state.running) return;

  state.timeLeft = Math.max(0, state.timeLeft - dt);
  if (state.timeLeft <= 0) {
    finishMatch();
    return;
  }

  const elapsed = MATCH_DURATION - state.timeLeft;
  const slowFactor = state.overchargeTimer > 0 ? 0.42 : 1.0;
  if (state.overchargeTimer > 0) state.overchargeTimer = Math.max(0, state.overchargeTimer - dt);
  if (state.dashCooldown > 0) state.dashCooldown = Math.max(0, state.dashCooldown - dt);
  if (state.dashBurst > 0) state.dashBurst = Math.max(0, state.dashBurst - dt);
  if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 28);

  // Keyboard movement
  const keySpeed = state.dashBurst > 0 ? 920 : 520;
  if (state.keys.has("ArrowUp") || state.keys.has("KeyW")) state.player.ty -= keySpeed * dt;
  if (state.keys.has("ArrowDown") || state.keys.has("KeyS")) state.player.ty += keySpeed * dt;
  if (state.keys.has("ArrowLeft") || state.keys.has("KeyA")) state.player.tx -= keySpeed * dt;
  if (state.keys.has("ArrowRight") || state.keys.has("KeyD")) state.player.tx += keySpeed * dt;
  state.player.tx = Math.max(28, Math.min(W - 28, state.player.tx));
  state.player.ty = Math.max(28, Math.min(H - 28, state.player.ty));

  const lerp = Math.min(1, dt * (state.dashBurst > 0 ? 28 : 15));
  state.player.x += (state.player.tx - state.player.x) * lerp;
  state.player.y += (state.player.ty - state.player.y) * lerp;
  state.player.trail.push({ x: state.player.x, y: state.player.y, life: 0.25 });
  if (state.player.trail.length > 18) state.player.trail.shift();

  // Spawners
  state.spawnOrbAcc += dt;
  const orbRate = elapsed > 30 ? 0.55 : (elapsed > 15 ? 0.72 : 0.9);
  if (state.spawnOrbAcc >= orbRate && state.orbs.length < 9) {
    state.spawnOrbAcc = 0;
    const goldChance = elapsed > 30 ? 0.36 : (elapsed > 15 ? 0.16 : 0.08);
    spawnOrb(Math.random() < goldChance, false);
  }

  state.spawnRingAcc += dt;
  if (state.spawnRingAcc >= 11.5) {
    state.spawnRingAcc = 0;
    spawnOrb(false, true);
  }

  state.spawnHazardAcc += dt;
  const hazRate = elapsed > 30 ? 0.62 : (elapsed > 15 ? 0.88 : 1.25);
  if (state.spawnHazardAcc >= hazRate) {
    state.spawnHazardAcc = 0;
    spawnHazard(elapsed);
  }

  // Orbs update + capture
  for (let i = state.orbs.length - 1; i >= 0; i--) {
    const o = state.orbs[i];
    o.ttl -= dt;
    o.pulse += dt * 5;
    if (state.overchargeTimer > 0) {
      const dx = state.player.x - o.x;
      const dy = state.player.y - o.y;
      const dist = Math.hypot(dx, dy) || 1;
      if (dist < 260) {
        o.x += (dx / dist) * 340 * dt;
        o.y += (dy / dist) * 340 * dt;
      }
    }
    const dist = Math.hypot(state.player.x - o.x, state.player.y - o.y);
    if (dist < state.player.r + o.r + 6) {
      state.orbs.splice(i, 1);
      state.orbsCaught += 1;
      if (o.kind === "ring") {
        state.overchargeTimer = 4.2;
        state.score += 250;
        audio.overcharge();
        addParticles(o.x, o.y, "#38BDF8", 28);
        addPopup(o.x, o.y - 12, "OVERCHARGE 4s!", "#38BDF8");
      } else if (o.kind === "gold") {
        const pts = Math.round(350 * state.combo * (elapsed > 30 ? 1.5 : 1));
        state.score += pts;
        state.combo = Math.min(8, state.combo + 1);
        state.maxCombo = Math.max(state.maxCombo, state.combo);
        audio.gold();
        addParticles(o.x, o.y, "#FBBF24", 24);
        addPopup(o.x, o.y - 12, `+${pts} CLUTCH!`, "#FDE047");
      } else {
        const pts = 100 * state.combo;
        state.score += pts;
        state.combo = Math.min(8, state.combo + 1);
        state.maxCombo = Math.max(state.maxCombo, state.combo);
        audio.orb(state.combo);
        addParticles(o.x, o.y, "#00AEEF", 14);
        addPopup(o.x, o.y - 10, `+${pts}`, "#7DD3FC");
      }
      continue;
    }
    if (o.ttl <= 0) state.orbs.splice(i, 1);
  }

  // Hazards update + collision
  for (let i = state.hazards.length - 1; i >= 0; i--) {
    const h = state.hazards[i];
    h.x += h.vx * dt * slowFactor;
    h.y += h.vy * dt * slowFactor;
    h.rot += dt * 4 * slowFactor;
    if (h.x < -60 || h.x > W + 60 || h.y < -60 || h.y > H + 60) {
      state.hazards.splice(i, 1);
      continue;
    }
    const dist = Math.hypot(state.player.x - h.x, state.player.y - h.y);
    if (dist < state.player.r + h.r - 4) {
      state.hazards.splice(i, 1);
      if (state.overchargeTimer > 0 || state.dashBurst > 0) {
        state.score += 150;
        addParticles(h.x, h.y, "#38BDF8", 20);
        addPopup(h.x, h.y - 10, "SHIELD SMASH +150", "#38BDF8");
      } else {
        state.hitsTaken += 1;
        state.combo = 1;
        state.score = Math.max(0, state.score - 150);
        state.shake = 10;
        audio.hit();
        addParticles(h.x, h.y, "#EF4444", 22);
        addPopup(state.player.x, state.player.y - 16, "-150 COMBO RESET", "#FCA5A5");
      }
    }
  }

  for (let i = state.particles.length - 1; i >= 0; i--) {
    const p = state.particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
    if (p.life <= 0) state.particles.splice(i, 1);
  }
  for (let i = state.popups.length - 1; i >= 0; i--) {
    const pop = state.popups[i];
    pop.y -= 42 * dt;
    pop.life -= dt;
    if (pop.life <= 0) state.popups.splice(i, 1);
  }

  // Boss spawner every 12s
  state.bossTimer = (state.bossTimer ?? 10) - dt;
  if (state.bossTimer <= 0) {
    state.bossTimer = 12.5;
    spawnHazard(elapsed, true);
  }
  if (state.killTimer > 0) {
    state.killTimer -= dt;
    if (state.killTimer <= 0) state.killStreak = 0;
  }

  // 3-Tier Evolving Plasma Weapons (Lv.1 Twin → Lv.2 3-Way Violet → Lv.3 5-Way Golden Railgun + Chain Lightning!)
  const wTier = state.combo >= 6 ? 3 : (state.combo >= 3 ? 2 : 1);
  const fireInterval = wTier === 3 ? 0.11 : (wTier === 2 ? 0.14 : 0.18);
  state.fireAcc += dt;
  if (state.fireAcc >= (state.overchargeTimer > 0 ? fireInterval * 0.68 : fireInterval) && state.hazards.length) {
    state.fireAcc = 0;
    let nearest = state.hazards[0], bestD = Infinity;
    for (const h of state.hazards) {
      const d = Math.hypot(h.x - state.player.x, h.y - state.player.y);
      if (d < bestD) { bestD = d; nearest = h; }
    }
    if (bestD < 620) {
      const baseA = Math.atan2(nearest.y - state.player.y, nearest.x - state.player.x);
      const spreads = wTier === 3 ? [-0.26, -0.13, 0, 0.13, 0.26] : (wTier === 2 ? [-0.15, 0, 0.15] : [-0.06, 0.06]);
      const col = wTier === 3 ? "#FDE047" : (wTier === 2 ? "#C084FC" : "#00E5FF");
      for (const sp of spreads) {
        const a = baseA + sp;
        state.bolts.push({
          x: state.player.x, y: state.player.y,
          vx: Math.cos(a) * 860, vy: Math.sin(a) * 860,
          life: 0.85, color: col, tier: wTier,
        });
      }
      audio.orb(Math.min(8, wTier + 2));
    }
  }

  for (let i = state.bolts.length - 1; i >= 0; i--) {
    const b = state.bolts[i];
    b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
    let hit = false;
    for (let j = state.hazards.length - 1; j >= 0; j--) {
      const h = state.hazards[j];
      if (Math.hypot(b.x - h.x, b.y - h.y) < h.r + 12) {
        h.hp = (h.hp || 1) - 1;
        h.flash = 1;
        hit = true;
        if (h.hp <= 0) {
          state.hazards.splice(j, 1);
          state.killStreak = (state.killStreak || 0) + 1;
          state.killTimer = 2.4;
          const pts = h.boss ? 800 : 120 * Math.min(3, wTier);
          state.score += pts;
          state.shake = Math.max(state.shake, h.boss ? 14 : 4);
          addParticles(h.x, h.y, h.boss ? "#FF3358" : b.color, h.boss ? 42 : 20);
          state.rings = state.rings || [];
          state.rings.push({ x: h.x, y: h.y, r: 8, maxR: h.boss ? 130 : 48, life: 0.3, color: b.color });

          if (h.boss) {
            addPopup(h.x, h.y - 18, "👑 BOSS DESTROYED +800!", "#FDE047");
            for (let g = 0; g < 3; g++) spawnOrb(true, false);
          } else if (state.killStreak === 2) addPopup(h.x, h.y - 12, "⚡ DOUBLE KILL!", "#38BDF8");
          else if (state.killStreak === 3) addPopup(h.x, h.y - 12, "🔥 TRIPLE KILL!", "#C084FC");
          else if (state.killStreak >= 4) addPopup(h.x, h.y - 12, `💥 GODLIKE ×${state.killStreak}!`, "#FDE047");
          else addPopup(h.x, h.y - 10, `KO +${pts}`, "#FDE047");

          // Lv.3 Chain Lightning Arc to another nearby drone!
          if (b.tier === 3 && state.hazards.length) {
            const chain = state.hazards.find((o) => Math.hypot(o.x - h.x, o.y - h.y) < 190);
            if (chain) {
              state.arcs = state.arcs || [];
              state.arcs.push({ x1: h.x, y1: h.y, x2: chain.x, y2: chain.y, life: 0.22 });
              chain.hp = (chain.hp || 1) - 1;
              chain.flash = 1;
            }
          }
        } else {
          addParticles(b.x, b.y, "#FFFFFF", 6);
        }
        break;
      }
    }
    if (hit || b.life <= 0) state.bolts.splice(i, 1);
  }

  // Update arcs & shockwave rings
  state.arcs = (state.arcs || []).filter((a) => { a.life -= dt; return a.life > 0; });
  state.rings = (state.rings || []).filter((r) => {
    r.life -= dt;
    r.r += (r.maxR - r.r) * Math.min(1, dt * 11);
    return r.life > 0;
  });
  for (const h of state.hazards) { if (h.flash > 0) h.flash = Math.max(0, h.flash - dt * 6); }

  // Update HUD
  els.score.textContent = state.score.toLocaleString();
  els.combo.textContent = `x${state.combo}`;
  els.time.textContent = `${state.timeLeft.toFixed(1)}s`;
  els.ocFill.style.width = `${Math.min(100, (state.overchargeTimer / 4.2) * 100)}%`;
  const statAtk = document.getElementById("stat-atk");
  const statDef = document.getElementById("stat-def");
  const statWin = document.getElementById("stat-win");
  if (statAtk) statAtk.textContent = String(Math.min(99, 75 + state.combo * 3));
  if (statDef) statDef.textContent = `${Math.max(10, 100 - state.hitsTaken * 15)}%`;
  if (statWin) statWin.textContent = `${Math.min(98, Math.max(35, Math.round(52 + state.score / 130)))}%`;

  const pIdx = elapsed > 30 ? 3 : (elapsed > 15 ? 2 : 1);
  els.phase.textContent = pIdx === 3 ? "SKY'S THE LIMIT" : (pIdx === 2 ? "OVERDRIVE" : "WARMUP");
  els.p1.classList.toggle("active", pIdx === 1);
  els.p2.classList.toggle("active", pIdx === 2);
  els.p3.classList.toggle("active", pIdx === 3);
}

function draw() {
  ctx.save();
  if (state.shake > 0) {
    ctx.translate((Math.random() - 0.5) * state.shake, (Math.random() - 0.5) * state.shake);
  }

  // AAA Top-Down Cyber Esports Arena Floor Map
  drawArenaBackdrop(ctx, W, H, performance.now() / 1000, state.overchargeTimer > 0);

  // Moving sky stars
  for (const s of state.stars) {
    ctx.fillStyle = "rgba(186, 230, 253, 0.42)";
    ctx.beginPath(); ctx.arc(s.x, s.y, s.s, 0, Math.PI * 2); ctx.fill();
  }

  // Orbs
  for (const o of state.orbs) {
    const glowR = o.r + 6 + Math.sin(o.pulse) * 3;
    ctx.save();
    if (o.kind === "ring") {
      ctx.strokeStyle = "#38BDF8";
      ctx.lineWidth = 4;
      ctx.shadowColor = "#38BDF8";
      ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.arc(o.x, o.y, glowR, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
      ctx.fill();
    } else if (o.kind === "gold") {
      ctx.fillStyle = "#FBBF24";
      ctx.shadowColor = "#F59E0B";
      ctx.shadowBlur = 22;
      ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFFBEB";
      ctx.beginPath(); ctx.arc(o.x - 4, o.y - 4, o.r * 0.35, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = "#00AEEF";
      ctx.shadowColor = "#00AEEF";
      ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#E0F2FE";
      ctx.beginPath(); ctx.arc(o.x - 4, o.y - 4, o.r * 0.36, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // Hazards (4-Blade Armored Interceptor Drones + 6-Blade Dreadnought Bosses)
  for (const h of state.hazards) {
    drawEnemyInterceptor(ctx, h.x, h.y, h.rot, h.r, h.boss, h.flash);
    if (h.boss) {
      const bw = 68, bx = h.x - bw / 2, by = h.y - h.r - 16;
      ctx.fillStyle = "rgba(0,0,0,0.85)";
      ctx.fillRect(bx - 1, by - 1, bw + 2, 8);
      ctx.fillStyle = "#FF3358";
      ctx.fillRect(bx, by, bw * Math.max(0, h.hp / h.maxHp), 6);
    }
  }

  // Shockwave Rings & Chain Lightning Arcs
  for (const r of (state.rings || [])) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, r.life * 2.2);
    ctx.strokeStyle = r.color;
    ctx.lineWidth = 4;
    ctx.shadowColor = r.color;
    ctx.shadowBlur = 18;
    ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  for (const a of (state.arcs || [])) {
    ctx.save();
    ctx.strokeStyle = "#7EE3FF";
    ctx.shadowColor = "#00C8FF";
    ctx.shadowBlur = 16;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(a.x1, a.y1);
    ctx.lineTo((a.x1 + a.x2) / 2 + (Math.random() - 0.5) * 24, (a.y1 + a.y2) / 2 + (Math.random() - 0.5) * 24);
    ctx.lineTo(a.x2, a.y2);
    ctx.stroke();
    ctx.restore();
  }

  // Player trail
  for (let i = 0; i < state.player.trail.length; i++) {
    const tr = state.player.trail[i];
    const a = (i + 1) / state.player.trail.length;
    ctx.fillStyle = state.overchargeTimer > 0
      ? `rgba(253, 224, 71, ${a * 0.35})`
      : `rgba(0, 174, 239, ${a * 0.3})`;
    ctx.beginPath(); ctx.arc(tr.x, tr.y, 6 + a * 12, 0, Math.PI * 2); ctx.fill();
  }

  // Glowing Multi-Tier Plasma Laser Beams (bright white core + colored neon aura)
  for (const b of state.bolts) {
    const col = b.color || "#00E5FF";
    const tx = b.x - b.vx * 0.036;
    const ty = b.y - b.vy * 0.036;
    ctx.save();
    ctx.strokeStyle = col;
    ctx.shadowColor = col;
    ctx.shadowBlur = 18;
    ctx.lineWidth = b.tier === 3 ? 6 : 4.5;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.restore();
  }

  // Player Cyber-Valkyrie Armored Mecha Fighter (rotates dynamically toward cursor/movement!)
  const pAng = Math.hypot(state.player.tx - state.player.x, state.player.ty - state.player.y) > 4
    ? Math.atan2(state.player.ty - state.player.y, state.player.tx - state.player.x)
    : -Math.PI / 2;
  const pCol = state.combo >= 6 ? "#FDE047" : (state.combo >= 3 ? "#C084FC" : "#00C8FF");
  drawArmoredMecha(ctx, state.player.x, state.player.y, pAng, pCol, 1.15, {
    overcharge: state.overchargeTimer > 0,
    shield: state.dashBurst > 0,
    timeSec: performance.now() / 1000,
  });

  // Particles
  for (const p of state.particles) {
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Floating score popups
  ctx.font = "800 18px Inter, sans-serif";
  ctx.textAlign = "center";
  for (const pop of state.popups) {
    ctx.globalAlpha = Math.min(1, pop.life * 1.4);
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, pop.x, pop.y);
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

function downloadScoreCard() {
  const c = document.createElement("canvas");
  c.width = 1080; c.height = 600;
  const g = c.getContext("2d");
  const bg = g.createLinearGradient(0, 0, 1080, 600);
  bg.addColorStop(0, "#071426"); bg.addColorStop(1, "#005599");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 600);
  g.fillStyle = "#00AEEF"; g.fillRect(60, 60, 110, 6);
  g.fillStyle = "#7DD3FC"; g.font = "800 22px Inter, sans-serif";
  g.fillText("CLOUD9 × JETBRAINS · SKY PULSE ARENA", 60, 110);
  g.fillStyle = "#FFFFFF"; g.font = "900 58px Inter, sans-serif";
  g.fillText(state.tag, 60, 195);
  g.fillStyle = "#FDE047"; g.font = "900 116px monospace";
  g.fillText(state.score.toLocaleString(), 60, 340);
  g.fillStyle = "#E0F2FE"; g.font = "700 28px Inter, sans-serif";
  g.fillText(`RANK TIER: ${getTier(state.score)}   ·   MAX COMBO: x${state.maxCombo}   ·   ORBS: ${state.orbsCaught}`, 60, 425);
  g.fillStyle = "rgba(255,255,255,0.65)"; g.font = "600 20px Inter, sans-serif";
  g.fillText("Sky's The Limit Hackathon 2026 · Built for Live Cloud9 Fan Booths", 60, 530);

  const a = document.createElement("a");
  a.download = `C9_SkyPulse_${state.tag}_${state.score}.png`;
  a.href = c.toDataURL("image/png");
  a.click();
}

function renderBoothQR() {
  const url = location.href;
  els.qrUrl.textContent = url;
  // Clean deterministic decorative kiosk QR grid (with external QR image fallback if online)
  els.qrBox.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=210x210&color=0B192C&data=${encodeURIComponent(url)}" alt="Booth QR Code" width="210" height="210" style="border-radius:10px;display:block;" />`;
  els.qrModal.showModal();
}

// Pointer / Touch controls
function setTargetFromEvent(e) {
  const rect = canvas.getBoundingClientRect();
  const pt = e.touches ? e.touches[0] : e;
  state.player.tx = ((pt.clientX - rect.left) / rect.width) * W;
  state.player.ty = ((pt.clientY - rect.top) / rect.height) * H;
}
canvas.addEventListener("mousemove", (e) => { if (state.running) setTargetFromEvent(e); });
canvas.addEventListener("touchstart", (e) => { if (state.running) { e.preventDefault(); setTargetFromEvent(e); } }, { passive: false });
canvas.addEventListener("touchmove", (e) => { if (state.running) { e.preventDefault(); setTargetFromEvent(e); } }, { passive: false });

window.addEventListener("keydown", (e) => {
  state.keys.add(e.code);
  if (e.code === "Space" && state.running) { e.preventDefault(); triggerDash(); }
});
window.addEventListener("keyup", (e) => state.keys.delete(e.code));

els.btnPlay.addEventListener("click", startMatch);
els.btnReplay.addEventListener("click", startMatch);
els.btnDash.addEventListener("click", triggerDash);
els.btnShare.addEventListener("click", downloadScoreCard);
els.btnSound.addEventListener("click", () => {
  audio.enabled = !audio.enabled;
  els.btnSound.textContent = audio.enabled ? "🔊 Sound ON" : "🔇 Muted";
});
els.btnQr.addEventListener("click", renderBoothQR);
els.qrClose.addEventListener("click", () => els.qrModal.close());

document.querySelectorAll("[data-gamespd]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-gamespd]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.gameSpeed = Number(btn.dataset.gamespd);
  });
});

renderLeaderboard();
let lastTs = performance.now();
function loop(ts) {
  const dt = Math.min(0.05, (ts - lastTs) / 1000) * state.gameSpeed;
  lastTs = ts;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
