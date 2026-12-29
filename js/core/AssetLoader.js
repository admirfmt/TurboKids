import { MANIFEST } from "../config/manifest.js";

export class AssetLoader {
  constructor() {
    this.images = {};
    this.sounds = {};
  }

  load(onProgress = () => { }) {
    return new Promise((resolve) => {
      const total = MANIFEST.img.length + 2;
      let done = 0;
      const tick = () => {
        done += 1;
        onProgress(done / total);
        if (done >= total)
          resolve();
      };
      MANIFEST.img.forEach((key) => {
        const image = new Image();
        image.onload = image.onerror = tick;
        image.src = `assets/img/${key}.png`;
        this.images[key] = image;
      });
      ["Tondu", "TimKid"].forEach((family) =>
        this.#loadFont(family).then(tick),
      );
      MANIFEST.snd.forEach((key) => {
        const audio = new Audio();
        audio.preload = "auto";
        audio.src = `assets/snd/${key}.mp3`;
        this.sounds[key] = audio;
      });
    });
  }

  image(key) {
    return this.images[key];
  }

  sound(key) {
    return this.sounds[key];
  }

  async #loadFont(family) {
    try {
      const face = await new FontFace(
        family,
        `url(assets/fonts/${family}.ttf)`,
      ).load();
      document.fonts.add(face);
    } catch (error) {
      console.warn(`Font ${family} failed to load.`, error);
    }
  }
}

export const assets = new AssetLoader();