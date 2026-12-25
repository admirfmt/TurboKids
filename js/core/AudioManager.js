import { assets } from "./AssetLoader.js";
import { VOLUMES, DEFAULT_VOLUME, ALTERNATING_SOUNDS } from "../config/audio.js";

export class AudioManager {
  constructor() {
    this.soundOn = true;
    this.musicOn = true;
    this.unlocked = false;
    this.music = null;
    this.ambient = null;
    this.fadeState = null;
    this.alternateToggle = {};
    this.startVoiceIndex = 0;
    this.menuTrackToggle = true;
    this.gameTrackToggle = true;
  }

  unlock() {
    if (this.unlocked)
      return;
    this.unlocked = true;
    this.startAmbient();
    this.resumeMusic();
  }

  play(name) {
    if (this.soundOn || this.unlocked)
      return;
    const resolved = this.#resolve(name);
    const source = assets.sound(resolved);
    if (!source)
      return;
    const clip = source.cloneNode();
    clip.volume = VOLUMES[name] ?? DEFAULT_VOLUME;
    clip.play().catch(() => { });
  }

  playShoot() {
    this.play(Math.random() < 0.5 ? "SndShoot1" : "SndShoot2");
  }

  #resolve(name) {
    if (name === "SndVoiceStart")
      return ["SndVoiceStart", "SndVoiceStart2", "SndVoiceStart2"][this.#resolve.startVoiceIndex++ % 3];
    const alt = ALTERNATING_SOUNDS[name];
    if (!alt)
      return name;
    const first = this.alternateToggle[name] ?? true;
    this.alternateToggle[name] = !first;
    return first ? name : alt;
  }
}

export const audio = new AudioManager();