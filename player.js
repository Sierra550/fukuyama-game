export class Player {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = 480;
    this.y = 450;
    this.radius = 15;
    this.maxHp = 100;
    this.hp = 100;
    this.speed = 175;
    this.angle = -Math.PI / 2;
    this.attackCooldown = 0;
    this.dashCooldown = 0;
    this.dashTime = 0;
    this.invulnerable = 0;
  }

  update(dt, input, width, height) {
    let dx = 0;
    let dy = 0;
    if (input.keys.has("KeyW") || input.keys.has("ArrowUp")) dy--;
    if (input.keys.has("KeyS") || input.keys.has("ArrowDown")) dy++;
    if (input.keys.has("KeyA") || input.keys.has("ArrowLeft")) dx--;
    if (input.keys.has("KeyD") || input.keys.has("ArrowRight")) dx++;

    const length = Math.hypot(dx, dy);
    if (length > 0) {
      dx /= length;
      dy /= length;
    }

    const dashSpeed = this.dashTime > 0 ? 520 : 0;
    if (dashSpeed > 0) {
      this.x += this.dashDx * dashSpeed * dt;
      this.y += this.dashDy * dashSpeed * dt;
      this.dashTime -= dt;
    } else {
      this.x += dx * this.speed * dt;
      this.y += dy * this.speed * dt;
    }

    this.x = Math.max(this.radius, Math.min(width - this.radius, this.x));
    this.y = Math.max(this.radius, Math.min(height - this.radius, this.y));
    this.angle = Math.atan2(input.mouse.y - this.y, input.mouse.x - this.x);
    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    this.invulnerable = Math.max(0, this.invulnerable - dt);

    if (input.dashPressed && this.dashCooldown <= 0) {
      const dashLength = Math.hypot(dx, dy) || 1;
      this.dashDx = length > 0 ? dx : Math.cos(this.angle);
      this.dashDy = length > 0 ? dy : Math.sin(this.angle);
      this.dashTime = 0.16;
      this.dashCooldown = 2;
      this.invulnerable = 0.22;
    }
  }

  attack() {
    if (this.attackCooldown > 0) return null;
    this.attackCooldown = 0.32;
    return { x: this.x, y: this.y, angle: this.angle, life: 0.16 };
  }

  takeDamage(amount) {
    if (this.invulnerable > 0) return false;
    this.hp = Math.max(0, this.hp - amount);
    this.invulnerable = 0.7;
    return true;
  }
}
