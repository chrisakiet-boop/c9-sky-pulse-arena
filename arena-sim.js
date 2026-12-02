// SKY PULSE · Live Simulated Tournament Battle Arena (4v4 Mecha Squads + Bracket + 1x/2x/4x Speed)
import { drawArenaBackdrop, drawArmoredMecha } from "./mecha-renderer.js?v=53";

const TEAMS = [
  { id: "C9",  name: "CLOUD9",       color: "#00c8ff", atk: 92, def: 86, spd: 94 },
  { id: "VTX", name: "VORTEX SQUAD", color: "#ff3358", atk: 94, def: 88, spd: 90 },
  { id: "SOL", name: "SOLARIS PRIME",color: "#f5b942", atk: 90, def: 93, spd: 86 },
  { id: "NOV", name: "NOVA PULSE",   color: "#a855f7", atk: 91, def: 82, spd: 95 },
  { id: "APX", name: "APEX DRIFT",   color: "#ff7a18", atk: 87, def: 85, spd: 89 },
  { id: "ORI", name: "ORION CORE",   color: "#3b82f6", atk: 86, def: 90, spd: 84 },
];

const SQUAD_ROLES = [
  { role: "VANGUARD", hp: 1450, atk: 76, range: 110, speed: 98,  size: 20, ultName: "Aegis Slam" },
  { role: "STRIKER",  hp: 1050, atk: 122, range: 240, speed: 120, size: 17, ultName: "Plasma Barrage" },
  { role: "SNIPER",   hp: 940,  atk: 138, range: 310, speed: 108, size: 16, ultName: "Railgun Beam" },
  { role: "SUPPORT",  hp: 1120, atk: 68,  range: 200, speed: 104, size: 17, ultName: "Pulse Shield" },
];

export class TournamentArenaSim {
  constructor(canvas, ui) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.ui = ui;

    this.blueTeam = TEAMS[0];
    this.redTeam = TEAMS[1];
    this.speed = 1;
    this.playing = false;
    this.active = false;
    this.elapsed = 0;
    this.units = [];
    this.beams = [];
    this.particles = [];
    this.floats = [];
    this.killFeed = [];
    this.rafId = 0;
    this.lastTs = 0;
    this.round = 1;
    this.scores = { blue: 0, red: 0 };

    this.populateSelectors();
    this.resetMatch();
  }

  populateSelectors() {
    if (!this.ui.selBlue || !this.ui.selRed) return;
    const opts = TEAMS.map((t, i) => `<option value="${i}">${t.id} · ${t.name} (ATK ${t.atk} / DEF ${t.def})</option>`).join("");
    this.ui.selBlue.innerHTML = opts;
    this.ui.selRed.innerHTML = opts;
    this.ui.selBlue.value = "0";
    this.ui.selRed.value = "1";
  }

  setTeams(blueIdx, redIdx) {
    this.blueTeam = TEAMS[blueIdx] || TEAMS[0];
    this.redTeam = TEAMS[redIdx] || TEAMS[1];
    if (this.blueTeam.id === this.redTeam.id) {
      this.redTeam = TEAMS[(blueIdx + 1) % TEAMS.length];
      if (this.ui.selRed) this.ui.selRed.value = String((blueIdx + 1) % TEAMS.length);
    }
    this.scores = { blue: 0, red: 0 };
    this.round = 1;
    this.resetMatch();
  }

  swapTeams() {
    const bi = TEAMS.indexOf(this.blueTeam);
    const ri = TEAMS.indexOf(this.redTeam);
    this.blueTeam = TEAMS[ri];
    this.redTeam = TEAMS[bi];
    if (this.ui.selBlue) this.ui.selBlue.value = String(ri);
    if (this.ui.selRed) this.ui.selRed.value = String(bi);
    this.resetMatch();
  }

  setSpeed(s) { this.speed = s; }

  start() {
    this.active = true;
    this.playing = true;
    this.lastTs = performance.now();
    if (this.ui.btnPlay) this.ui.btnPlay.textContent = "⏸ Pause";
    this.loop(this.lastTs);
  }

  stop() {
    this.active = false;
    this.playing = false;
    cancelAnimationFrame(this.rafId);
  }

  togglePlay() {
    this.playing = !this.playing;
    if (this.ui.btnPlay) this.ui.btnPlay.textContent = this.playing ? "⏸ Pause" : "▶ Play";
    if (this.playing) {
      this.lastTs = performance.now();
      this.loop(this.lastTs);
    }
  }

  resetMatch() {
    const W = this.canvas.width;
    const H = this.canvas.height;
    this.elapsed = 0;
    this.beams = [];
    this.particles = [];
    this.floats = [];
    this.killFeed = [];
    this.units = [];

    const spawnSide = (side, team) => {
      SQUAD_ROLES.forEach((r, idx) => {
        const y = 135 + idx * 135;
        const x = side === "blue" ? 130 + (idx === 0 ? 75 : 0) : W - 130 - (idx === 0 ? 75 : 0);
        const atkScale = team.atk / 88;
        const defScale = team.def / 86;
        const maxHp = Math.round(r.hp * defScale);
        this.units.push({
          id: `${side}-${idx}`,
          side,
          teamName: team.id,
          color: side === "blue" ? "#00c8ff" : "#ff3358",
          accent: team.color,
          role: r.role,
          ultName: r.ultName,
          x, y,
          vx: 0, vy: 0,
          hp: maxHp,
          maxHp,
          shield: 120,
          atk: Math.round(r.atk * atkScale),
          range: r.range,
          speed: r.speed * (team.spd / 88),
          size: r.size,
          cd: 0.35 + idx * 0.16,
          ultCd: 3.5 + idx * 1.1,
          alive: true,
        });
      });
    };

    spawnSide("blue", this.blueTeam);
    spawnSide("red", this.redTeam);
    this.updateHUD();
    this.draw();
  }

  loop(ts) {
    if (!this.active) return;
    const rawDt = Math.min(0.05, (ts - this.lastTs) / 1000);
    this.lastTs = ts;
    if (this.playing) {
      this.update(rawDt * this.speed);
    }
    this.draw();
    if (this.playing) {
      this.rafId = requestAnimationFrame((t) => this.loop(t));
    }
  }

  update(dt) {
    const W = this.canvas.width;
    const H = this.canvas.height;
    const blueAlive = this.units.filter((u) => u.side === "blue" && u.alive);
    const redAlive = this.units.filter((u) => u.side === "red" && u.alive);

    if (!blueAlive.length || !redAlive.length) {
      // Auto-advance round after brief celebration
      if (!this._roundEnded) {
        this._roundEnded = true;
        const winner = blueAlive.length ? this.blueTeam.name : this.redTeam.name;
        if (blueAlive.length) this.scores.blue += 1;
        else this.scores.red += 1;
        this.pushKill(`🏆 ROUND ${this.round} WINNER: ${winner} (${this.scores.blue} - ${this.scores.red})`);
        this.updateHUD();
        setTimeout(() => {
          if (!this.active) return;
          this._roundEnded = false;
          this.round += 1;
          this.resetMatch();
        }, 2200);
      }
      this.updateFX(dt);
      return;
    }

    this.elapsed += dt;

    for (const u of this.units) {
      if (!u.alive) continue;
      const enemies = u.side === "blue" ? redAlive : blueAlive;
      if (!enemies.length) continue;

      let target = enemies[0];
      let bestDist = Infinity;
      for (const e of enemies) {
        const d = Math.hypot(e.x - u.x, e.y - u.y);
        if (d < bestDist) { bestDist = d; target = e; }
      }

      // Movement & tactical strafing
      const dx = target.x - u.x;
      const dy = target.y - u.y;
      const dist = Math.max(1, bestDist);

      if (dist > u.range * 0.86) {
        u.vx = (dx / dist) * u.speed;
        u.vy = (dy / dist) * u.speed;
      } else if (dist < u.range * 0.55 && u.role !== "VANGUARD") {
        u.vx = -(dx / dist) * u.speed * 0.65;
        u.vy = -(dy / dist) * u.speed * 0.65;
      } else {
        // Orbit strafe
        const dir = u.side === "blue" ? 1 : -1;
        u.vx = (-dy / dist) * u.speed * 0.55 * dir;
        u.vy = (dx / dist) * u.speed * 0.55 * dir;
      }

      // Separation from allies
      for (const other of this.units) {
        if (other === u || !other.alive) continue;
        const od = Math.hypot(u.x - other.x, u.y - other.y);
        if (od < 46 && od > 0.1) {
          u.vx += ((u.x - other.x) / od) * 65;
          u.vy += ((u.y - other.y) / od) * 65;
        }
      }

      u.x = Math.max(55, Math.min(W - 55, u.x + u.vx * dt));
      u.y = Math.max(65, Math.min(H - 65, u.y + u.vy * dt));

      // Primary attack
      u.cd -= dt;
      if (u.cd <= 0 && dist <= u.range + 25) {
        u.cd = 0.62 + Math.random() * 0.25;
        const dmg = Math.round(u.atk * (0.85 + Math.random() * 0.35));
        this.applyDamage(u, target, dmg, false);
        this.beams.push({
          x1: u.x, y1: u.y, x2: target.x, y2: target.y,
          color: u.color, life: 0.18, maxLife: 0.18, width: 3.2,
        });
      }

      // Ultimate skill
      u.ultCd -= dt;
      if (u.ultCd <= 0) {
        u.ultCd = 5.0 + Math.random() * 1.8;
        if (u.role === "SUPPORT") {
          const allies = u.side === "blue" ? blueAlive : redAlive;
          allies.forEach((a) => { a.shield = Math.min(340, a.shield + 160); });
          this.floats.push({ x: u.x, y: u.y - 24, text: `✦ ${u.ultName}`, color: "#34d399", life: 1.0 });
          this.spawnRing(u.x, u.y, "#34d399", 72);
        } else {
          const ultDmg = Math.round(u.atk * 1.9);
          this.applyDamage(u, target, ultDmg, true);
          this.beams.push({
            x1: u.x, y1: u.y, x2: target.x, y2: target.y,
            color: "#f5b942", life: 0.32, maxLife: 0.32, width: 6.5,
          });
          this.floats.push({ x: u.x, y: u.y - 26, text: `⚡ ${u.ultName}`, color: "#f5b942", life: 1.0 });
          this.spawnRing(target.x, target.y, u.color, 64);
        }
      }
    }

    this.updateFX(dt);
    this.updateHUD();
  }

  applyDamage(attacker, target, dmg, isCrit) {
    let rem = dmg;
    if (target.shield > 0) {
      const absorbed = Math.min(target.shield, rem);
      target.shield -= absorbed;
      rem -= absorbed;
    }
    target.hp = Math.max(0, target.hp - rem);
    this.floats.push({
      x: target.x + (Math.random() - 0.5) * 20,
      y: target.y - 18,
      text: isCrit ? `-${dmg}!` : `-${dmg}`,
      color: isCrit ? "#f5b942" : "#ffffff",
      life: 0.72,
    });
    for (let i = 0; i < (isCrit ? 12 : 5); i++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = 50 + Math.random() * 140;
      this.particles.push({
        x: target.x, y: target.y,
        vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
        color: isCrit ? "#f5b942" : attacker.color,
        life: 0.42, maxLife: 0.42, r: 2.5 + Math.random() * 2.5,
      });
    }
    if (target.hp <= 0 && target.alive) {
      target.alive = false;
      this.spawnRing(target.x, target.y, "#ff3358", 85);
      this.pushKill(`💥 [${attacker.teamName}] ${attacker.role} eliminated [${target.teamName}] ${target.role}`);
    }
  }

  spawnRing(x, y, color, maxR) {
    this.particles.push({ ring: true, x, y, color, r: 10, maxR, life: 0.45, maxLife: 0.45 });
  }

  pushKill(msg) {
    this.killFeed.unshift({ t: `${this.elapsed.toFixed(1)}s`, msg });
    this.killFeed = this.killFeed.slice(0, 5);
    if (this.ui.killFeed) {
      this.ui.killFeed.innerHTML = this.killFeed.map((k) => `<div class="sim-kf-item"><span>${k.t}</span>${k.msg}</div>`).join("");
    }
  }

  updateFX(dt) {
    this.beams.forEach((b) => { b.life -= dt; });
    this.beams = this.beams.filter((b) => b.life > 0);
    this.particles.forEach((p) => {
      p.life -= dt;
      if (p.ring) p.r += (p.maxR - p.r) * Math.min(1, dt * 8);
      else { p.x += p.vx * dt; p.y += p.vy * dt; }
    });
    this.particles = this.particles.filter((p) => p.life > 0);
    this.floats.forEach((f) => { f.y -= 32 * dt; f.life -= dt; });
    this.floats = this.floats.filter((f) => f.life > 0);
  }

  updateHUD() {
    const blueUnits = this.units.filter((u) => u.side === "blue");
    const redUnits = this.units.filter((u) => u.side === "red");
    const bHp = blueUnits.reduce((s, u) => s + u.hp + u.shield, 0);
    const rHp = redUnits.reduce((s, u) => s + u.hp + u.shield, 0);
    const total = Math.max(1, bHp + rHp);
    const bWin = Math.round((bHp / total) * 100);
    const rWin = 100 - bWin;

    if (this.ui.clock) this.ui.clock.textContent = `R${this.round} · ${this.elapsed.toFixed(1)}s`;
    if (this.ui.score) this.ui.score.textContent = `${this.blueTeam.id} ${this.scores.blue} : ${this.scores.red} ${this.redTeam.id}`;
    if (this.ui.wpBlue) this.ui.wpBlue.textContent = `${this.blueTeam.name} · ${bWin}% WIN`;
    if (this.ui.wpRed) this.ui.wpRed.textContent = `${this.redTeam.name} · ${rWin}% WIN`;
    if (this.ui.wpBarBlue) this.ui.wpBarBlue.style.width = `${bWin}%`;
    if (this.ui.wpBarRed) this.ui.wpBarRed.style.width = `${rWin}%`;

    // Sync sidebar live telemetry too!
    const atkEl = document.getElementById("stat-atk");
    const defEl = document.getElementById("stat-def");
    const winEl = document.getElementById("stat-win");
    if (atkEl) atkEl.textContent = String(this.blueTeam.atk);
    if (defEl) defEl.textContent = `${Math.round((bHp / (blueUnits.reduce((s, u) => s + u.maxHp, 1))) * 100)}%`;
    if (winEl) winEl.textContent = `${bWin}%`;
  }

  draw() {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;

    // AAA Top-Down Cyber Esports Arena Floor
    drawArenaBackdrop(ctx, W, H, this.elapsed, false);

    // Beams
    for (const b of this.beams) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, b.life / b.maxLife);
      ctx.strokeStyle = b.color;
      ctx.lineWidth = b.width;
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
      ctx.restore();
    }

    // Particles & Shockwave rings
    for (const p of this.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      if (p.ring) {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.stroke();
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // Armored Cyber-Valkyrie Mecha Units
    for (const u of this.units) {
      if (!u.alive) continue;
      const aimAngle = (Math.hypot(u.vx, u.vy) > 5) ? Math.atan2(u.vy, u.vx) : (u.side === "blue" ? 0 : Math.PI);
      drawArmoredMecha(ctx, u.x, u.y, aimAngle, u.color, u.role === "VANGUARD" ? 1.05 : 0.92, {
        shield: u.shield > 10,
        timeSec: this.elapsed,
      });

      // Role tag + HP Bar
      const bw = 54;
      const bx = u.x - bw / 2;
      const by = u.y - u.size - 16;
      ctx.fillStyle = "rgba(4, 10, 22, 0.88)";
      ctx.fillRect(bx - 1, by - 1, bw + 2, 7);
      const pct = Math.max(0, u.hp / u.maxHp);
      ctx.fillStyle = u.side === "blue" ? "#00c8ff" : "#ff3358";
      ctx.fillRect(bx, by, bw * pct, 5);
      if (u.shield > 0) {
        ctx.fillStyle = "#34d399";
        ctx.fillRect(bx, by, Math.min(bw, (u.shield / u.maxHp) * bw), 2);
      }

      ctx.fillStyle = "#dbeafe";
      ctx.font = "800 10px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(`${u.teamName}·${u.role.slice(0, 3)}`, u.x, by - 4);
    }

    // Floating damage & ultimate callouts
    for (const f of this.floats) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, f.life * 1.4);
      ctx.fillStyle = f.color;
      ctx.font = "900 13px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    }
  }
}
