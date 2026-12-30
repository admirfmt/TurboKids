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

  playMenuMusic() {
    this.menuTrackToggle = !this.menuTrackToggle;
    this.#playMusic(
      this.menuTrackToggle ? "SndMusicMenu2" : "SndMusicMenu1",
      this.menuTrackToggle ? 0.5 : 0.6,
    );
  }

  playGameMusic() {
    this.gameTrackToggle = !this.gameTrackToggle;
    this.#playMusic(this.gameTrackToggle ? "SndMusicGame2" : "SndMusicGame1", 0.6);
  }

  fadeOutMusic(seconds) {
    if (this.music)
      this.fadeState = {
        t: 0,
        duration: seconds,
        from: this.music.volume,
        track: this.music
      };
  }

  pauseMusic() {
    this.music?.pause();
  }

  resumeMusic() {
    if (this.music && this.musicOn && this.unlocked)
      this.music.play().catch(() => { });
  }

  toogleMusic() {
    this.musicOn = !this.musicOn;
    if (this.musicOn)
      this.resumeMusic();
    else this.pauseMusic();
  }

  toogleSound() {
    this.soundOn = !this.soundOn;
    if (!this.ambient)
      return;
    if (this.soundOn)
      this.ambient.play().catch(() => { });
    else this.ambient.pause();
  }

  startAmbient() {
    const track = assets.sound('SndAmbient');
    if (!track)
      return;
    if (!this.ambient) {
      this.ambient = track;
      track.loop = true;
      track.volume = 0.5;
    }
    if (this.soundOn && this.unlocked)
      track.play().catch(() => { });
  }

  update(dt) {
    if (!this.fadeState)
      return;
    const f = this.fadeState;
    f.t += dt;
    const k = Math.min(1, f.t / f.duration);
    f.track.volume = Math.max(f.from * (1 - k));
    if (k >= 1) {
      f.track.pause();
      this.fadeState = null;
    }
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

  #playMusic(name, volume) {
    this.music?.pause();
    this.fadeState = null;
    const track = assets.sound(name);
    if (!track)
      return;
    track.loop = true;
    track.volume = volume;
    try {
      track.currentTime = 0;
    } catch { }
    this.music = track;
    if (this.musicOn && this.unlocked)
      track.play().catch(() => { });
  }
}

export const audio = new AudioManager();