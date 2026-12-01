// AAA 2.5D Top-Down Cyber Mecha & Arena Map Renderer for SKY PULSE
// Shared by both Play 45s Mode (game.js) and Live 4v4 Simulated Arena (arena-sim.js)

const arenaFloorImg = new Image();
arenaFloorImg.src = "arena-floor.jpg?v=52";

export function drawArenaBackdrop(ctx, W, H, timeSec = 0, overcharge = false) {
  ctx.fillStyle = "#050912";
  ctx.fillRect(0, 0, W, H);

  if (arenaFloorImg.complete && arenaFloorImg.naturalWidth > 0) {
    ctx.save();
    ctx.globalAlpha = overcharge ? 0.78 : 0.64;
    ctx.drawImage(arenaFloorImg, 0, 0, W, H);
    ctx.restore();
  }

  // Deep tactical vignette so bright ships & laser beams pop with AAA contrast
  const vig = ctx.createRadialGradient(W / 2, H / 2, W * 0.14, W / 2, H / 2, W * 0.68);
  vig.addColorStop(0, overcharge ? "rgba(0, 174, 239, 0.12)" : "rgba(4, 10, 22, 0.18)");
  vig.addColorStop(1, "rgba(3, 6, 14, 0.76)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  // Subtle rotating holographic radar ring at center
  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.rotate(timeSec * 0.35);
  ctx.strokeStyle = overcharge ? "rgba(56, 189, 248, 0.42)" : "rgba(0, 200, 255, 0.22)";
  ctx.lineWidth = 1.6;
  ctx.setLineDash([18, 14]);
  ctx.beginPath();
  ctx.arc(0, 0, 162, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawArmoredMecha(ctx, x, y, angle, primaryColor, scale = 1, opts = {}) {
  const { shield = false, overcharge = false, timeSec = 0, label = "" } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  // 1. Animated Twin Thruster Flames
  const flameLen = 14 + Math.sin(timeSec * 38) * 5 + (overcharge ? 8 : 0);
  const drawFlame = (fy) => {
    const fg = ctx.createLinearGradient(-16, fy, -16 - flameLen, fy);
    fg.addColorStop(0, "#FFFFFF");
    fg.addColorStop(0.35, primaryColor);
    fg.addColorStop(1, "rgba(0, 200, 255, 0)");
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(-14, fy - 3.5);
    ctx.lineTo(-14 - flameLen, fy);
    ctx.lineTo(-14, fy + 3.5);
    ctx.closePath();
    ctx.fill();
  };
  drawFlame(-8);
  drawFlame(8);

  // 2. Swept Cyber Energy Wings (Outer Neon Edge + Dark Metallic Armor)
  ctx.save();
  ctx.shadowColor = primaryColor;
  ctx.shadowBlur = overcharge ? 26 : 16;
  ctx.fillStyle = primaryColor;
  ctx.beginPath();
  ctx.moveTo(6, 0);
  ctx.lineTo(-12, -26);
  ctx.lineTo(-20, -21);
  ctx.lineTo(-10, -5);
  ctx.lineTo(-10, 5);
  ctx.lineTo(-20, 21);
  ctx.lineTo(-12, 26);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Inner dark metallic wing armor plating
  const wingGrad = ctx.createLinearGradient(-18, -22, 12, 22);
  wingGrad.addColorStop(0, "#334155");
  wingGrad.addColorStop(0.5, "#0f172a");
  wingGrad.addColorStop(1, "#475569");
  ctx.fillStyle = wingGrad;
  ctx.beginPath();
  ctx.moveTo(4, 0);
  ctx.lineTo(-11, -21);
  ctx.lineTo(-16, -17);
  ctx.lineTo(-8, -4);
  ctx.lineTo(-8, 4);
  ctx.lineTo(-16, 17);
  ctx.lineTo(-11, 21);
  ctx.closePath();
  ctx.fill();

  // 3. Dual Under-Wing Plasma Cannon Barrels
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(2, -13, 14, 3);
  ctx.fillRect(2, 10, 14, 3);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(14, -12.5, 4, 2);
  ctx.fillRect(14, 10.5, 4, 2);

  // 4. Sleek Armored Fuselage Body
  const bodyGrad = ctx.createLinearGradient(-16, 0, 24, 0);
  bodyGrad.addColorStop(0, "#1e293b");
  bodyGrad.addColorStop(0.6, "#cbd5e1");
  bodyGrad.addColorStop(1, "#ffffff");
  ctx.fillStyle = bodyGrad;
  ctx.strokeStyle = primaryColor;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(24, 0);
  ctx.lineTo(6, -8);
  ctx.lineTo(-16, -6);
  ctx.lineTo(-12, 0);
  ctx.lineTo(-16, 6);
  ctx.lineTo(6, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 5. Glowing Visor Cockpit Canopy
  ctx.fillStyle = primaryColor;
  ctx.shadowColor = primaryColor;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.ellipse(6, 0, 7, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(8, -0.8, 3, 1.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // 6. Optional Energy Shield Bubble
  if (shield || overcharge) {
    ctx.strokeStyle = overcharge ? "rgba(253, 224, 71, 0.85)" : "rgba(52, 211, 153, 0.72)";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  if (label) {
    ctx.save();
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "800 10px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText(label, x, y + 32 * scale);
    ctx.restore();
  }
}

export function drawEnemyInterceptor(ctx, x, y, rot, r, boss = false, flash = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  const mainCol = flash > 0 ? "#ffffff" : (boss ? "#ff1e4d" : "#ef4444");
  ctx.shadowColor = mainCol;
  ctx.shadowBlur = boss ? 28 : 14;

  // 4-Blade Armored Cyber Rotor
  ctx.fillStyle = flash > 0 ? "#ffffff" : "#1e1b2e";
  ctx.strokeStyle = mainCol;
  ctx.lineWidth = boss ? 2.6 : 1.8;
  for (let i = 0; i < (boss ? 6 : 4); i++) {
    ctx.rotate((Math.PI * 2) / (boss ? 6 : 4));
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.35);
    ctx.lineTo(r * 1.15, -r * 0.14);
    ctx.lineTo(r * 0.9, r * 0.22);
    ctx.lineTo(0, r * 0.25);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Central Armored Hex Core
  ctx.fillStyle = mainCol;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.48, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = boss ? "#fde047" : "#fee2e2";
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
