import { drawGround, drawCastle, drawUnit, drawSlash } from "./assets.js";
import { Player } from "./player.js";
import { StageManager } from "./stages.js";
import { Sound } from "./sound.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const overlay = document.getElementById("overlay");
const startButton = document.getElementById("start-button");
const stageName = document.getElementById("stage-name");
const scoreLabel = document.getElementById("score");
const hpBar = document.getElementById("hp-bar");
const skillBar = document.getElementById("skill-bar");

const player = new Player();
const stages = new StageManager();
const sound = new Sound();
const input = {
  keys: new Set(),
  mouse: { x: 480, y: 270, down: false },
  dashPressed: false
};

let enemies = [];
let projectiles = [];
let slashes = [];
let particles = [];
let score = 0;
let running = false;
let paused = false;
let stageClearing = false;
let clearTimer = 0;
let lastTime = performance.now();

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * canvas.width / rect.width,
    y: (event.clientY - rect.top) * canvas.height / rect.height
  };
}

window.addEventListener("keydown", event => {
  input.keys.add(event.code);
  if (event.code === "KeyE") input.dashPressed = true;
  if (event.code === "Escape" && running) paused = !paused;
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(event.code)) {
    event.preventDefault();
  }
});
window.addEventListener("keyup", event => input.keys.delete(event.code));
canvas.addEventListener("mousemove", event => Object.assign(input.mouse, canvasPoint(event)));
canvas.addEventListener("mousedown", event => {
  input.mouse.down = true;
  Object.assign(input.mouse, canvasPoint(event));
});
window.addEventListener("mouseup", () => input.mouse.down = false);

function loadStage() {
  enemies = stages.createEnemies();
  projectiles = [];
  slashes = [];
  player.x = 480;
  player.y = 450;
  player.hp = Math.min(player.maxHp, player.hp + 30);
  stageClearing = false;
  stageName.textContent = stages.stage.name;
}

function startGame() {
  stages.reset();
  player.reset();
  score = 0;
  running = true;
  paused = false;
  overlay.classList.add("hidden");
  loadStage();
  sound.ensure();
  sound.tone(196, 0.15, "triangle", 0.04);
}

startButton.addEventListener("click", startGame);

function addParticles(x, y, color, count = 8) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 30 + Math.random() * 100;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0.35 + Math.random() * 0.25,
      color
    });
  }
}

function attack() {
  if (input.keys.has("Space") || input.mouse.down) {
    const slash = player.attack();
    if (slash) {
      slashes.push(slash);
      sound.slash();
      for (const enemy of enemies) {
        const dx = enemy.x - player.x;
        const dy = enemy.y - player.y;
        const distance = Math.hypot(dx, dy);
        const angleToEnemy = Math.atan2(dy, dx);
        let difference = Math.abs(angleToEnemy - player.angle);
        difference = Math.abs(Math.atan2(Math.sin(difference), Math.cos(difference)));
        if (distance < 48 && difference < 1.05) {
          enemy.hp -= 20;
          addParticles(enemy.x, enemy.y, "#f3d59b", 5);
          if (enemy.hp <= 0) sound.kill();
          else sound.hit();
        }
      }
    }
  }
}

function update(dt) {
  if (!running || paused) return;
  player.update(dt, input, canvas.width, canvas.height);
  attack();

  for (const enemy of enemies) {
    enemy.update(dt, player, projectiles);
  }

  for (let i = enemies.length - 1; i >= 0; i--) {
    if (enemies[i].hp <= 0) {
      score++;
      addParticles(enemies[i].x, enemies[i].y, "#a82d26", 12);
      enemies.splice(i, 1);
    }
  }

  for (let i = projectiles.length - 1; i >= 0; i--) {
    const projectile = projectiles[i];
    projectile.x += projectile.vx * dt;
    projectile.y += projectile.vy * dt;
    projectile.life -= dt;
    if (Math.hypot(projectile.x - player.x, projectile.y - player.y) < projectile.radius + player.radius) {
      player.takeDamage(projectile.damage);
      projectiles.splice(i, 1);
      continue;
    }
    if (projectile.life <= 0) projectiles.splice(i, 1);
  }

  for (let i = slashes.length - 1; i >= 0; i--) {
    slashes[i].life -= dt;
    if (slashes[i].life <= 0) slashes.splice(i, 1);
  }

  for (let i = particles.length - 1; i >= 0; i--) {
    const particle = particles[i];
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.life -= dt;
    if (particle.life <= 0) particles.splice(i, 1);
  }

  if (player.hp <= 0) {
    running = false;
    overlay.classList.remove("hidden");
    overlay.querySelector("h1").textContent = "討ち死に";
    overlay.querySelector("p").textContent = `討伐数：${score}`;
    startButton.textContent = "再出陣";
  }

  if (!stageClearing && enemies.length === 0) {
    stageClearing = true;
    clearTimer = 2;
  }

  if (stageClearing) {
    clearTimer -= dt;
    if (clearTimer <= 0) {
      stages.next();
      if (stages.finished) {
        running = false;
        overlay.classList.remove("hidden");
        overlay.querySelector("h1").textContent = "福山城落城";
        overlay.querySelector("p").textContent = `城主討伐！　討伐数：${score}`;
        startButton.textContent = "再挑戦";
        sound.win();
      } else {
        loadStage();
      }
    }
  }

  hpBar.style.width = `${player.hp / player.maxHp * 100}%`;
  const skill = 1 - player.dashCooldown / 2;
  skillBar.style.width = `${Math.max(0, Math.min(1, skill)) * 100}%`;
  scoreLabel.textContent = `敵討伐 ${score}`;
  input.dashPressed = false;
}

function draw() {
  drawGround(ctx, canvas.width, canvas.height, stages.stage);
  drawCastle(ctx, stages.stage);

  for (const particle of particles) {
    ctx.globalAlpha = Math.max(0, particle.life * 2);
    ctx.fillStyle = particle.color;
    ctx.fillRect(particle.x - 2, particle.y - 2, 4, 4);
  }
  ctx.globalAlpha = 1;

  for (const projectile of projectiles) {
    ctx.fillStyle = "#d7bf72";
    ctx.beginPath();
    ctx.arc(projectile.x, projectile.y, projectile.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const enemy of enemies) drawUnit(ctx, enemy, false);
  drawUnit(ctx, player, true);
  for (const slash of slashes) drawSlash(ctx, slash);

  if (paused) {
    ctx.fillStyle = "rgba(10, 8, 6, 0.65)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff4ca";
    ctx.textAlign = "center";
    ctx.font = "bold 48px Yu Gothic";
    ctx.fillText("一時停止", canvas.width / 2, canvas.height / 2);
  }
}

function loop(time) {
  const dt = Math.min(0.033, (time - lastTime) / 1000);
  lastTime = time;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
