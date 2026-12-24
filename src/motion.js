class Runner {
  constructor(x, y, face = 1) {
    this.minX = 42;
    this.maxX = 1238;
    this.x = Math.max(this.minX, Math.min(this.maxX, x));
    this.y = Math.max(74, Math.min(620, y));
    this.face = face < 0 ? -1 : 1;
    this.vx = this.vy = 0;
    this.grounded = this.y === 620;
    this.canDash = true;
    this.canDouble = true;
    this.airDashUsed = false;
    this.cooldown = 0;
    this.dash = 0;
    this.jumpBuffer = 0;
    this.heldTime = 0;
  }

  rebound(){
    this.vy=-804;
    // A rebound is independent of K, including the short-hop cut on key-up.
    this.heldTime=.2;
    this.jumpBuffer=this.dash=this.cooldown=0;
    this.grounded=this.airDashUsed=false;
    this.canDouble=this.canDash=true;
  }

  // Seconds, direction, K edge, K held, L edge.
  update(dt, dir, jumpPressed, held = true, dashPressed = false, dashCooldown = .46) {
    const dashTime = 17 / 120;
    let action = '';
    if (jumpPressed) this.jumpBuffer = 0.085;
    this.cooldown = Math.max(0, this.cooldown - dt);
    // Turn before L. Simultaneous K stays buffered throughout the dash.
    if (dir && !this.dash) this.face = dir;
    if (dashPressed && !this.cooldown && !this.airDashUsed && !this.dash) {
      this.cooldown = dashCooldown;
      this.airDashUsed = !this.grounded;
      this.dash = dashTime;
      this.vy = 0;
      action = 'dash';
    }
    if (!this.dash && this.jumpBuffer > 0) {
      if (this.grounded) {
        this.vy = -1000;
        this.heldTime = 0;
        this.grounded = false;
        action = 'jump';
      } else if (this.canDouble) {
        // The second leap has a fixed lift, independent of key length.
        this.vy = -900;
        this.canDouble = false;
        action = 'double';
      }
      this.jumpBuffer = action ? 0 : Math.max(0, this.jumpBuffer - dt);
    }

    const dashing = this.dash > 0;
    if (dashing) {
      this.vx = this.face * (860 + 570 * this.dash / dashTime);
      this.dash = Math.max(0, this.dash - dt);
      if (this.dash < 1e-8) this.dash = 0;
    } else {
      this.vx = dir * 432;
    }
    this.x += this.vx * dt;
    if (this.x <= this.minX || this.x >= this.maxX) {
      this.x = Math.max(this.minX, Math.min(this.maxX, this.x));
      this.vx = this.dash = 0;
    }
    if (!this.grounded && !dashing) {
      const riseGravity = 2900;
      if (this.canDouble && this.vy < 0 && this.heldTime < 0.2) {
        if (held) {
          this.heldTime += dt;
        } else {
          // Release once. Remove up to 88 px of rise using v² = 2gh.
          // Taps up to 50 ms give the same low hop.
          const cut = 88 * Math.min(1, (0.2 - this.heldTime) / 0.15);
          this.vy = -Math.sqrt(Math.max(0, this.vy ** 2 - 2 * riseGravity * cut));
          this.heldTime = 0.2;
        }
      }
      const gravity = (this.vy < 0 ? riseGravity : 3600) *
        (Math.abs(this.vy) < 145 ? 0.5 : 1);
      this.vy = Math.min(1160, this.vy + gravity * dt);
      this.y += this.vy * dt;
      if (this.y >= 620) {
        this.y = 620;
        this.vy = this.dash = 0;
        this.grounded = this.canDouble = true;
        this.airDashUsed = false;
      } else if (this.y <= 74) {
        this.y = 74;
        this.vy = 0;
      }
    }
    this.canDash = !this.cooldown && !this.airDashUsed && !this.dash;
    return action;
  }
}

