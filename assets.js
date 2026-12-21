export function drawGround(ctx, width, height, stage) {
  ctx.fillStyle = stage.colors.ground;
  ctx.fillRect(0, 0, width, height);

  ctx.globalAlpha = 0.15;
  ctx.fillStyle = "#263319";
  for (let y = 20; y < height; y += 34) {
    for (let x = (y % 68 ? 12 : 29); x < width; x += 68) {
      ctx.beginPath();
      ctx.arc(x, y, 3 + ((x + y) % 4), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = stage.colors.path;
  ctx.beginPath();
  ctx.moveTo(width * 0.38, 0);
  ctx.lineTo(width * 0.62, 0);
  ctx.lineTo(width * 0.58, height);
  ctx.lineTo(width * 0.42, height);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(60, 45, 30, 0.35)";
  for (let i = 0; i < 38; i++) {
    const x = (i * 137 + 40) % width;
    const y = (i * 83 + 25) % height;
    ctx.fillRect(x, y, 16 + (i % 3) * 8, 3);
  }
}

export function drawCastle(ctx, stage) {
  if (!stage.castle) return;
  const x = stage.castle.x;
  const y = stage.castle.y;
  ctx.fillStyle = "#e8e0c8";
  ctx.fillRect(x - 58, y - 18, 116, 36);
  ctx.fillStyle = "#d5ccb2";
  ctx.fillRect(x - 68, y - 38, 136, 24);
  ctx.fillStyle = "#75664d";
  for (let i = -2; i <= 2; i++) ctx.fillRect(x + i * 23 - 8, y - 48, 16, 10);
  ctx.fillStyle = "#3f3022";
  ctx.fillRect(x - 17, y - 8, 34, 26);
  ctx.fillStyle = "#aa8d55";
  ctx.fillRect(x - 6, y - 48, 12, 54);
  ctx.fillStyle = "#8f1e24";
  ctx.fillRect(x + 4, y - 48, 29, 18);
  ctx.fillStyle = "#f4e6a6";
  ctx.fillRect(x + 8, y - 44, 7, 7);
}

export function drawUnit(ctx, unit, isPlayer = false) {
  ctx.save();
  ctx.translate(unit.x, unit.y);
  ctx.rotate(unit.angle || 0);

  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.ellipse(-2, 14, 15, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  if (isPlayer) {
    ctx.fillStyle = "#e9dfbd";
    ctx.beginPath();
    ctx.moveTo(-12, 10);
    ctx.lineTo(-9, -10);
    ctx.lineTo(9, -10);
    ctx.lineTo(12, 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#173b63";
    ctx.fillRect(-10, -9, 20, 18);
    ctx.fillStyle = "#eadfc0";
    ctx.beginPath();
    ctx.arc(0, -12, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#4e3122";
    ctx.fillRect(-8, -18, 16, 5);
  } else {
    const boss = unit.type === "boss";
    ctx.fillStyle = boss ? "#62212a" : (unit.type === "archer" ? "#7b5d2b" : "#6f2522");
    ctx.beginPath();
    ctx.moveTo(-12, 11);
    ctx.lineTo(-9, -8);
    ctx.lineTo(9, -8);
    ctx.lineTo(12, 11);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = boss ? "#d4b46b" : "#ddb994";
    ctx.beginPath();
    ctx.arc(0, -11, boss ? 9 : 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#231710";
    ctx.fillRect(-8, -17, 16, 4);
  }

  ctx.strokeStyle = "#bfc4ca";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(7, 2);
  ctx.lineTo(24, -5);
  ctx.stroke();
  ctx.restore();

  if (!isPlayer) {
    ctx.fillStyle = "#1b1713";
    ctx.fillRect(unit.x - 16, unit.y - 29, 32, 4);
    ctx.fillStyle = "#c94b37";
    ctx.fillRect(unit.x - 16, unit.y - 29, 32 * Math.max(0, unit.hp / unit.maxHp), 4);
  }
}

export function drawSlash(ctx, slash) {
  ctx.save();
  ctx.translate(slash.x, slash.y);
  ctx.rotate(slash.angle);
  ctx.globalAlpha = Math.max(0, slash.life / 0.16);
  ctx.strokeStyle = "#fff5b0";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 27, -0.8, 0.8);
  ctx.stroke();
  ctx.restore();
}
