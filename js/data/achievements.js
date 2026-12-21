export const ACHIEVEMENTS = Object.freeze({
  ACH_COMBOFREEZE1: 0,
  ACH_COMBOFREEZE2: 1,
  ACH_COMBOFREEZE3: 2,
  ACH_GOLD1: 3,
  ACH_GOLD2: 4,
  ACH_GOLD3: 5,
  ACH_COMBOSPEED1: 6,
  ACH_COMBOSPEED2: 7,
  ACH_COMBOSPEED3: 8,
  ACH_DODGER1: 9,
  ACH_DODGER2: 10,
  ACH_JUMPER1: 11,
  ACH_JUMPER2: 12,
  ACH_COMBOJUMP1: 13,
  ACH_COMBOJUMP2: 14,
  ACH_COMBOJUMP3: 15,
  ACH_TOTALFREEZE1: 16,
  ACH_TOTALFREEZE2: 17,
  ACH_TOTALFREEZE3: 18,
  ACH_CHAMPIONSHIP: 19,
});

export const ACHIEVEMENTS_INFO = [
  {
    "title": "DOUBLE FREEZE",
    "desc": "Freeze 2 opponents at once",
    "need": 2,
    "reward": 200,
    "mfz": "Double Freeze"
  },
  {
    "title": "MULTI FREEZE",
    "desc": "Freeze 4 opponents at once",
    "need": 4,
    "reward": 400,
    "mfz": "Multi Freeze"
  },
  {
    "title": "MASSIVE FREEZE",
    "desc": "Freeze 5 opponents at once",
    "need": 5,
    "reward": 700,
    "mfz": "Massive Freeze"
  },
  {
    "title": "FIRST GOLD",
    "desc": "Finish in 1st place at any stage",
    "need": 1,
    "reward": 200,
    "mfz": "First Gold"
  },
  {
    "title": "THIRD GOLD",
    "desc": "Finish in 1st place three times",
    "need": 3,
    "reward": 400,
    "mfz": "Third Gold"
  },
  {
    "title": "BORN TO WIN",
    "desc": "Finish in 1st place six times",
    "need": 6,
    "reward": 700,
    "mfz": "Born to Win"
  },
  {
    "title": "SPEEDY",
    "desc": "2x combo taking speed power-up",
    "need": 2,
    "reward": 200,
    "mfz": "Speedy"
  },
  {
    "title": "I LOVE SPEED",
    "desc": "3x combo taking speed power-up",
    "need": 4,
    "reward": 300,
    "mfz": "I Love Speed"
  },
  {
    "title": "SPEED MANIAC",
    "desc": "4x combo taking speed power-up",
    "need": 4,
    "reward": 500,
    "mfz": "Speed Maniac"
  },
  {
    "title": "DODGER",
    "desc": "Complete 2 stages without hit",
    "need": 2,
    "reward": 200,
    "mfz": "Dodger"
  },
  {
    "title": "UNTOUCHABLE",
    "desc": "Complete 4 stages without hit",
    "need": 4,
    "reward": 400,
    "mfz": "Untouchable"
  },
  {
    "title": "SKILLFUL JUMPER",
    "desc": "Complete stage without falling",
    "need": 1,
    "reward": 200,
    "mfz": "Skillful Jumper"
  },
  {
    "title": "I NEVER FALL",
    "desc": "Complete 3 stages without falling",
    "need": 3,
    "reward": 500,
    "mfz": "I Never Fall"
  },
  {
    "title": "AIRWALKER",
    "desc": "2x combo taking jump power-up",
    "need": 2,
    "reward": 300,
    "mfz": "Airwalker"
  },
  {
    "title": "GRAVITY FIGTER",
    "desc": "3x combo taking jump power-up",
    "need": 3,
    "reward": 500,
    "mfz": "Gravity Fighter"
  },
  {
    "title": "BORN TO FLY",
    "desc": "4x combo taking jump power-up",
    "need": 4,
    "reward": 700,
    "mfz": "Born to Fly"
  },
  {
    "title": "ICE SCULPTOR",
    "desc": "Freeze your opponents 20 times",
    "need": 20,
    "reward": 200,
    "mfz": "Ice Sculptor"
  },
  {
    "title": "ICE GENERATOR",
    "desc": "Freeze your opponents 50 times",
    "need": 50,
    "reward": 400,
    "mfz": "Ice Generator"
  },
  {
    "title": "ICE MANIAC",
    "desc": "Freeze your opponents 100 times",
    "need": 100,
    "reward": 700,
    "mfz": "Ice Maniac"
  },
  {
    "title": "TURBO KID",
    "desc": "Complete the championship",
    "need": 0,
    "reward": 1000,
    "mfz": "Turbo Kid"
  }
].map(Object.freeze);

export const ACHIEVEMENTS_COUNT = ACHIEVEMENTS_INFO.length;