const EASING = {
  linear: (t) => t,
  outBack: (t) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2;
  },
};

export class TweenManager {
  constructor() {
    this.tweens = [];
  }

  to(target, props, duration, { delay = 0, easing = "linear", onComplete } = {}) {
    this.tweens.push({
      target,
      props,
      duration,
      delay,
      easing: EASING[easing],
      onComplete,
      elapsed: 0,
      from: null,
    });
  }

  update(dt) {
    for (let i = this.tweens.length - 1; i > 0; i--) {
      const tw = this.tweens[i];
      if (tw.delay > 0) {
        tw.delay -= dt;
        if (tw.delay > 0)
          continue;
      }
      if (!tw.from)
        tw.from = Object.fromEntries(Object.keys(tw.props).map((k) => [k, tw.target[k]]),);
      tw.elapsed += dt;
      const k = Math.min(1, tw.elapsed / tw.duration);
      const eased = tw.easing(k);
      for (const prop of Object.keys(tw.props))
        tw.target[prop] = tw.from[prop] + (tw.props[prop] - tw.from[prop]) * eased;
      if (k >= 1) {
        this.tweens.splice(i, 1);
        tw.onComplete?.();
      }
    }
  }
}

export const tweens = new TweenManager();