export const STAGE_CONFIG = [
  {
    name: "第1城門",
    colors: { ground: "#69794a", path: "#9a9472" },
    castle: { x: 480, y: 68 },
    enemies: [
      ["samurai", 220, 180], ["samurai", 740, 200],
      ["archer", 330, 330], ["samurai", 620, 380]
    ]
  },
  {
    name: "二の丸",
    colors: { ground: "#607248", path: "#81775f" },
    castle: { x: 480, y: 60 },
    enemies: [
      ["samurai", 180, 150], ["samurai", 780, 160],
      ["archer", 260, 390], ["archer", 700, 390],
      ["samurai", 480, 230]
    ]
  },
  {
    name: "本丸",
    colors: { ground: "#586d43", path: "#766d58" },
    castle: { x: 480, y: 55 },
    enemies: [
      ["samurai", 170, 170], ["samurai", 790, 170],
      ["archer", 310, 350], ["archer", 650, 350],
      ["boss", 480, 145]
    ]
  }
];

export const ENEMY_STATS = {
  samurai: { hp: 42, speed: 66, damage: 10, radius: 15, range: 30, color: "#6f2522" },
  archer: { hp: 28, speed: 48, damage: 8, radius: 13, range: 260, color: "#7b5d2b" },
  boss: { hp: 150, speed: 58, damage: 16, radius: 20, range: 38, color: "#62212a" }
};
