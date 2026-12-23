import { assets } from "../core/AssetLoader.js";
import { renderer } from "../core/Renderer.js";

const MAX_PARTICLES = 400;

export class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  emit(config) {
    if (this.particles.length >= MAX_PARTICLES)
      return;
    this.particles.push({
      t: 0,
      life: 0.5,
      vx: 0,
      vy: 0,
      gravity: 0,
      rotation: 0,
      spin: 0,
      alpha: 1,
      cellSize: 0,
      frame: 0,
      ...config,
    });
  }

  update(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.t += dt;
      if (p.t >= p.life) {
        this.particles.splice(i, 1);
        continue;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rotation += p.spin * dt;
    }
  }

  draw(scrollX, scrollY) {
    const { ctx } = renderer;
    for (const p of this.particles) {
      const img = assets.image(p.image);
      if (!img)
        return;
      const cell = p.cellSize || img.height;
      ctx.save();
      ctx.globalAlpha = p.alpha * (1 - p.t / p.life);
      ctx.translate(Math.round(p.x + scrollX), Math.round(p.y * scrollY));
      if (p.rotation)
        ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.drawImage(
        img,
        p.frame * cell, 0, cell,
        img.height,
        -cell / 2,
        -img.height / 2, cell, img.height,
      );
      ctx.restore();
    }
  }

  clear() {
    this.particles.length = 0;
  }
}

export const particles = new ParticleSystem();