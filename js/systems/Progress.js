import { POWERUP } from "../config/constants.js";
import { saveStore } from "../core/SaveStore.js";
import { LEVELS, LEVELS_COUNT } from "../data/levels.js";
import { UPGRADES_INFO } from "../data/upgrades.js";
import { achievements } from "./AchievementManager.js";

export class Progress {
  constructor() {
    this.reset(false);
  }

  load() {
    this.coins = saveStore.get("champ", 0);
    this.marathonBest = saveStore.get("marathon", 0);
    this.marathonUnlocked = saveStore.get("mUnlocked", 0);
    this.levelStates = saveStore.get("lvState", Array(LEVELS_COUNT).fill("locked"),);
    this.levelPlaces = saveStore.get("lvPos", Array(LEVELS_COUNT).fill(0),);
    this.upgrades = saveStore.get("upg", Array(UPGRADES_INFO.length).fill(0),);
    this.powerupStates = saveStore.get("pw", Array(POWERUP.COUNT).fill("locked"),);
    achievements.load();

    if (this.levelStates[0] === "locked") {
      this.championshipComplete = false;
      this.unlockLevel(0);
    } else if (this.levelStates[LEVELS_COUNT - 1] === "passed") {
      this.championshipComplete = true;
      this.currentLevel = this.newestLevel = LEVELS_COUNT - 1;
    } else {
      this.championshipComplete = false;
      this.newestLevel = this.levelStates.indexOf("new");
      this.currentLevel = this.newestLevel;
    }
  }

  reset(persist = true) {
    if (persist)
      saveStore.clear();
    this.coins = 0;
    this.marathonBest = 0;
    this.marathonUnlocked = false;
    this.levelStates = Array(LEVELS_COUNT).fill("locked");
    this.levelPlaces = Array(LEVELS_COUNT).fill(0);
    this.upgrades = Array(UPGRADES_INFO.length).fill(0);
    this.powerupStates = Array(POWERUP.COUNT).fill("locked");
    this.currentLevel = 0;
    this.newestLevel = 0;
    this.championshipComplete = false;
    this.lastPrize = 0;
    this.lastScore = 0;
    if (persist) {
      achievements.states.fill("off");
      this.load();
    }
  }

  buyUpgrade(row) {
    const info = UPGRADES_INFO[row];
    const next = this.upgrades[row] + 1;
    if (next >= info.levelMax || this.coins < info.price[next])
      return false;
    this.coins -= info.price[next];
    this.upgrades[row] = next;
    saveStore.set("champ", this.coins);
    saveStore.set("upg", this.upgrades);
    return true;
  }

  unlockLevel(index) {
    if (this.levelStates[index] !== "locked")
      return;
    this.levelStates[index] = "new";
    this.newestLevel = index;
    this.currentLevel = index;
    saveStore.set("lvState", this.levelStates);
    for (const powerup of LEVELS[index].powerupToUnlock ?? []) {
      if (this.powerupStates[powerup] === "locked")
        this.powerupStates[powerup] = "unlocked";
    }
    saveStore.set("pw", this.powerupStates);
  }

  isPowerupUnlocked(powerup) {
    return this.powerupStates[powerup] === 'unlocked';
  }
}

export const progress = new Progress();