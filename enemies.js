import { ENEMY_STATS } from "./data.js";

export class Enemy {
  constructor(type, x, y) {
    const stats = ENEMY_STATS[type];
    this.type = type;
    this.x = x;
    this.y = y;
    this.radius = stats.radius;
    this.speed = stats.speed;
    this.damage = stats.damage;
    this.range = stats.range;
    this.hp = stats.hp;
    this.maxHp = stats.hp;
    this.angle = 0;
    this.attackCooldown = Math.random();
  }

  update(dt, player, projectiles) {
    const dx = player.x - this.x;
    const dy = player.y - this.y;
    const distance = Math.hypot(dx, dy) || 1;
    this.angle = Math.atan2(dy, dx);
    this.attackCooldown = Math.max(0, this.attackCooldown - dt);

    if (this.type === "archer") {
      if (distance > 190) {
        this.x += dx / distance * this.speed * dt;
        this.y += dy / distance * this.speed * dt;
      } else if (distance < 130) {
        this.x -= dx / distance * this.speed * dt;
        this.y -= dy / distance * this.speed * dt;
      }
      if (distance < this.range && this.attackCooldown <= 0) {
        projectiles.push({
          x: this.x,
          y: this.y,
          vx: dx / distance * 230,
          vy: dy / distance * 230,
          damage: this.damage,
          radius: 4,
          life: 2
        });
        this.attackCooldown = 1.7;
      }
      return;
    }

    if (distance > this.radius + 16) {
      this.x += dx / distance * this.speed * dt;
      this.y += dy / distance * this.speed * dt;
    } else if (this.attackCooldown <= 0) {
      if (player.takeDamage(this.damage)) {
        this.attackCooldown = 1;
      }
    }
  }
}
