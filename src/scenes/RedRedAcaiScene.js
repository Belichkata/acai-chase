import Phaser from "phaser";

const DEFAULT_LEVEL_WIDTH = 2172;
const WORLD_HEIGHT = 720;
const GROUND_Y = 676;
const VIEW_WIDTH = 960;
const VIEW_HEIGHT = 540;
const EMPTY_RECIPE = {
  acai: 0,
  banana: 0,
  granola: 0,
};

const PALETTE = {
  skyTop: 0x7bd389,
  skyMid: 0x63b3ed,
  skyBottom: 0xf2c14e,
  hazePink: 0xff7d7d,
  bridgeGreen: 0x1c8f59,
  deepBridge: 0x145c3d,
  grass: 0x7bc96f,
  road: 0x2a3140,
  curb: 0xc7d2e2,
  platformTop: 0x53d769,
  platformFace: 0x2f7f4f,
  rooftop: 0xff8f4a,
  neonMint: 0x99f6b5,
  neonRed: 0xff5e6c,
  neonBlue: 0x5fb2ff,
  signGold: 0xffd166,
  wallPurple: 0x7b5cff,
  shadow: 0x13202c,
};

const LEVELS = [
  {
    id: "neon-market",
    name: "Neon Market",
    width: DEFAULT_LEVEL_WIDTH,
    backgroundKey: "bg-street-loop",
    backgroundTint: 0xffffff,
    overlayColor: 0x09111a,
    overlayAlpha: 0.12,
    hazeColor: 0x62ffd7,
    hazeAlpha: 0.08,
    recipe: { acai: 4, banana: 3, granola: 2 },
    spawn: { x: 124, y: 560 },
    bowl: { x: 2034, y: 590 },
    checkpoints: [
      [1108, 606],
    ],
    platforms: [
      { x: 1086, y: 676, width: 2172, height: 96, style: "ground" },
      { x: 340, y: 582, width: 252, height: 46, style: "awning-red", supportHeight: 72, collisionHeight: 60 },
      { x: 612, y: 506, width: 228, height: 42, style: "awning-mint", supportHeight: 94, collisionHeight: 56 },
      { x: 878, y: 438, width: 236, height: 42, style: "roof-green", supportHeight: 108, collisionHeight: 56 },
      { x: 1148, y: 496, width: 246, height: 40, style: "awning-plum", supportHeight: 84, collisionHeight: 54 },
      { x: 1414, y: 430, width: 232, height: 40, style: "roof-blue", supportHeight: 108, collisionHeight: 54 },
      { x: 1682, y: 372, width: 220, height: 38, style: "catwalk", supportHeight: 126, collisionHeight: 52 },
      { x: 1928, y: 438, width: 230, height: 40, style: "awning-orange", supportHeight: 98, collisionHeight: 54 },
    ],
    items: [
      ["acai", 208, 594],
      ["banana", 340, 534],
      ["acai", 404, 534],
      ["granola", 612, 458],
      ["acai", 676, 458],
      ["banana", 878, 390],
      ["acai", 942, 390],
      ["granola", 1148, 448],
      ["banana", 1214, 448],
      ["acai", 1414, 382],
      ["acai", 1682, 324],
      ["acai", 1928, 390],
    ],
    enemies: [
      [520, 618, 428, 620],
      [878, 378, 796, 960],
      [1508, 618, 1398, 1612],
      [1682, 312, 1608, 1758],
    ],
    props: [
      [186, 606, "crate", 1.72],
      [294, 610, "planter", 2.05],
      [1186, 608, "crate", 1.7],
      [1298, 610, "planter", 2.05],
      [1836, 610, "planter", 2.05],
    ],
    ambientNpcs: [
      [628, 590, "char-blue", false],
      [1488, 590, "char-orange", true],
    ],
    coolCrowd: [
      [874, 592, "elder-cool-f", false],
    ],
    vendors: [
      [284, 610, "BERRIES"],
      [1270, 610, "TOPPINGS"],
      [1872, 610, "BOWLS"],
    ],
    lamps: [280, 1040, 1820],
    backTags: [
      [566, 460, "REDRED", 0xcc454a, 66, 0.22],
      [1614, 404, "FLOW", 0x67b6ff, 54, 0.18],
    ],
  },
  {
    id: "rooftop-jam",
    name: "Rooftop Jam",
    width: DEFAULT_LEVEL_WIDTH,
    backgroundKey: "bg-street-loop",
    backgroundTint: 0xd8e6ff,
    overlayColor: 0x1a1030,
    overlayAlpha: 0.2,
    hazeColor: 0x5fb2ff,
    hazeAlpha: 0.1,
    recipe: { acai: 4, banana: 2, granola: 2 },
    spawn: { x: 120, y: 560 },
    bowl: { x: 2010, y: 590 },
    checkpoints: [
      [1108, 606],
    ],
    platforms: [
      { x: 1086, y: 676, width: 2172, height: 96, style: "ground" },
      { x: 312, y: 576, width: 248, height: 44, style: "awning-mint", supportHeight: 78, collisionHeight: 58 },
      { x: 572, y: 504, width: 232, height: 42, style: "roof-blue", supportHeight: 96, collisionHeight: 56 },
      { x: 834, y: 438, width: 228, height: 40, style: "catwalk", supportHeight: 112, collisionHeight: 54 },
      { x: 1096, y: 372, width: 220, height: 40, style: "roof-red", supportHeight: 126, collisionHeight: 54 },
      { x: 1358, y: 438, width: 232, height: 40, style: "awning-gold", supportHeight: 98, collisionHeight: 54 },
      { x: 1624, y: 360, width: 220, height: 38, style: "roof-blue", supportHeight: 132, collisionHeight: 52 },
      { x: 1888, y: 432, width: 236, height: 42, style: "awning-orange", supportHeight: 102, collisionHeight: 56 },
    ],
    items: [
      ["acai", 312, 526],
      ["banana", 372, 526],
      ["granola", 572, 456],
      ["acai", 636, 456],
      ["acai", 834, 390],
      ["banana", 896, 390],
      ["granola", 1096, 324],
      ["acai", 1160, 324],
      ["acai", 1358, 390],
      ["acai", 1624, 312],
      ["acai", 1888, 384],
    ],
    enemies: [
      [312, 520, 228, 394],
      [834, 378, 752, 916],
      [1358, 378, 1278, 1440],
      [1624, 302, 1546, 1704],
    ],
    props: [
      [184, 606, "planter", 2.05],
      [542, 516, "crate", 1.56],
      [1092, 432, "crate", 1.52],
      [1698, 430, "planter", 1.74],
      [2014, 606, "crate", 1.68],
    ],
    ambientNpcs: [
      [1422, 588, "char-green", true],
      [2020, 588, "char-hood", false],
    ],
    coolCrowd: [
      [540, 592, "elder-cool-m", true],
    ],
    vendors: [
      [260, 610, "VINYL"],
      [1106, 610, "MIXES"],
      [1996, 610, "FRUIT"],
    ],
    lamps: [236, 842, 1518, 2042],
    backTags: [
      [1016, 246, "BASSLINE", 0x69cbff, 58, 0.2],
      [1770, 424, "COOL", 0xffd166, 48, 0.16],
    ],
  },
  {
    id: "bowl-district",
    name: "Bowl District",
    width: DEFAULT_LEVEL_WIDTH,
    backgroundKey: "bg-street-loop",
    backgroundTint: 0xffeadb,
    overlayColor: 0x32101f,
    overlayAlpha: 0.16,
    hazeColor: 0xff7a96,
    hazeAlpha: 0.08,
    recipe: { acai: 5, banana: 3, granola: 2 },
    spawn: { x: 120, y: 560 },
    bowl: { x: 2010, y: 590 },
    checkpoints: [
      [1118, 606],
    ],
    platforms: [
      { x: 1086, y: 676, width: 2172, height: 96, style: "ground" },
      { x: 298, y: 574, width: 238, height: 44, style: "roof-green", supportHeight: 78, collisionHeight: 58 },
      { x: 544, y: 500, width: 224, height: 42, style: "awning-gold", supportHeight: 96, collisionHeight: 56 },
      { x: 794, y: 430, width: 220, height: 40, style: "catwalk", supportHeight: 112, collisionHeight: 54 },
      { x: 1048, y: 364, width: 214, height: 40, style: "roof-red", supportHeight: 126, collisionHeight: 54 },
      { x: 1306, y: 430, width: 224, height: 40, style: "awning-mint", supportHeight: 98, collisionHeight: 54 },
      { x: 1562, y: 348, width: 214, height: 38, style: "roof-blue", supportHeight: 132, collisionHeight: 52 },
      { x: 1814, y: 280, width: 206, height: 36, style: "catwalk", supportHeight: 150, collisionHeight: 50 },
      { x: 2010, y: 430, width: 234, height: 42, style: "awning-plum", supportHeight: 104, collisionHeight: 56 },
    ],
    items: [
      ["acai", 210, 594],
      ["banana", 298, 524],
      ["acai", 360, 524],
      ["granola", 544, 452],
      ["banana", 608, 452],
      ["acai", 794, 382],
      ["acai", 856, 382],
      ["granola", 1048, 316],
      ["banana", 1112, 316],
      ["acai", 1306, 382],
      ["banana", 1562, 300],
      ["acai", 1814, 234],
      ["acai", 2010, 382],
    ],
    enemies: [
      [298, 520, 218, 380],
      [794, 370, 716, 876],
      [1306, 370, 1226, 1388],
      [1814, 224, 1736, 1892],
    ],
    props: [
      [176, 606, "crate", 1.72],
      [676, 610, "planter", 2.05],
      [1006, 606, "crate", 1.7],
      [1310, 610, "planter", 2.05],
      [1912, 610, "crate", 1.56],
    ],
    ambientNpcs: [
      [660, 590, "char-cross", false],
      [1540, 590, "char-blue", true],
    ],
    coolCrowd: [
      [948, 592, "elder-cool-f", false],
      [1866, 592, "elder-cool-m", true],
    ],
    vendors: [
      [252, 610, "BERRIES"],
      [1080, 610, "GRANOLA"],
      [1860, 610, "FINISH"],
    ],
    lamps: [224, 904, 1492, 2052],
    backTags: [
      [1254, 460, "ACAI", 0xff6d7c, 62, 0.2],
      [1732, 212, "CHASE", 0x79ffe1, 46, 0.16],
    ],
  },
];

const SPRITE_FRAME = {
  frameWidth: 480,
  frameHeight: 640,
};

const CHARACTER_CHOICES = [
  { key: "char-green", label: "Parka", sheet: "/sprites/original-cast/char-green-sheet.png" },
  { key: "char-cross", label: "Cross", sheet: "/sprites/original-cast/char-cross-sheet.png" },
  { key: "char-blue", label: "Blue", sheet: "/sprites/original-cast/char-blue-sheet.png" },
  { key: "char-orange", label: "Orange", sheet: "/sprites/original-cast/char-orange-sheet.png" },
  { key: "char-hood", label: "Hood", sheet: "/sprites/original-cast/char-hood-sheet.png" },
];

const ELDER_VARIANTS = [
  { grumpKey: "elder-grump-f", coolKey: "elder-cool-f" },
  { grumpKey: "elder-grump-m", coolKey: "elder-cool-m" },
];

const ELDER_SHEETS = [
  { key: "elder-grump-f", path: "/sprites/original-cast/elder-grump-f-sheet.png" },
  { key: "elder-cool-f", path: "/sprites/original-cast/elder-cool-f-sheet.png" },
  { key: "elder-grump-m", path: "/sprites/original-cast/elder-grump-m-sheet.png" },
  { key: "elder-cool-m", path: "/sprites/original-cast/elder-cool-m-sheet.png" },
];

export class RedRedAcaiScene extends Phaser.Scene {
  constructor() {
    super("RedRedAcaiScene");
  }

  preload() {
    this.load.image("bg-menu", "/backgrounds/alley-menu.png");
    this.load.image("bg-street-loop", "/backgrounds/alley-loop.png");
    CHARACTER_CHOICES.forEach((choice) => {
      this.load.spritesheet(choice.key, choice.sheet, SPRITE_FRAME);
    });
    ELDER_SHEETS.forEach((sheet) => {
      this.load.spritesheet(sheet.key, sheet.path, SPRITE_FRAME);
    });
  }

  create() {
    try {
      this.recipe = { ...EMPTY_RECIPE };
      this.inventory = {
        acai: 0,
        banana: 0,
        granola: 0,
      };
      this.gameWon = false;
      this.gameMode = "boot";
      this.nextStationHintAt = 0;
      this.respawnPoint = { x: 120, y: 560 };
      this.playerFacing = 1;
      this.currentLevelIndex = 0;
      this.currentLevel = LEVELS[0];
      this.currentLevelWidth = this.currentLevel.width;
      this.levelVisuals = [];
      this.levelColliders = [];
      this.characterTextureKeys = [...CHARACTER_CHOICES];
      this.selectedCharacter = this.characterTextureKeys[0];
      this.playerState = {
        dashUntil: 0,
        dashCooldownUntil: 0,
        hurtUntil: 0,
        invulnerableUntil: 0,
        lastGroundedAt: 0,
        jumpPressedAt: 0,
        nextTrailAt: 0,
        nextFootstepAt: 0,
        health: 3,
        shotCooldownUntil: 0,
      };
      this.isMuted = false;
      this.convertedEnemies = 0;

      this.createTextures();
      this.createAnimations();
      this.createFx();
      this.loadLevel(0, { initial: true });
      this.createHud();
      this.setupInput();

      this.cameras.main.startFollow(this.player, true, 0.08, 0.08, -120, 40);
      this.cameras.main.setDeadzone(180, 84);
      this.cameras.main.fadeIn(700, 18, 28, 34);

      this.showStartScreen();
      this.physics.world.pause();

      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
        this.menuMusic?.pause();
        this.gameMusic?.pause();
      });
    } catch (error) {
      this.showSceneError(error);
      throw error;
    }
  }

  showSceneError(error) {
    if (typeof document === "undefined") {
      return;
    }

    const overlay = document.getElementById("runtime-error") ?? document.createElement("pre");
    overlay.id = "runtime-error";
    overlay.textContent = `Scene error\n${error?.stack || String(error)}`;
    overlay.style.position = "fixed";
    overlay.style.left = "16px";
    overlay.style.right = "16px";
    overlay.style.bottom = "16px";
    overlay.style.zIndex = "9999";
    overlay.style.margin = "0";
    overlay.style.padding = "14px 16px";
    overlay.style.borderRadius = "14px";
    overlay.style.background = "rgba(24, 6, 12, 0.92)";
    overlay.style.border = "1px solid rgba(255, 120, 140, 0.5)";
    overlay.style.color = "#fff1e7";
    overlay.style.font = "14px/1.45 Consolas, Monaco, monospace";
    overlay.style.whiteSpace = "pre-wrap";
    overlay.style.display = "block";

    if (!overlay.parentNode) {
      document.body.appendChild(overlay);
    }
  }

  addLevelVisual(gameObject) {
    this.levelVisuals.push(gameObject);
    return gameObject;
  }

  registerLevelCollider(collider) {
    this.levelColliders.push(collider);
    return collider;
  }

  clearLevelColliders() {
    this.levelColliders.forEach((collider) => collider?.destroy());
    this.levelColliders = [];
  }

  clearLevelVisuals() {
    this.levelVisuals.forEach((gameObject) => gameObject?.destroy());
    this.levelVisuals = [];
  }

  cleanupCurrentLevel() {
    this.clearLevelColliders();
    this.clearLevelVisuals();
    this.stationZone?.destroy();
    this.stationZone = null;
    this.platforms?.clear(true, true);
    this.checkpoints?.clear(true, true);
    this.enemies?.clear(true, true);
    if (this.collectibles) {
      Object.values(this.collectibles).forEach((group) => group?.clear(true, true));
    }
    this.collectibles = null;
    this.activeCheckpoint = null;
    if (this.musicShots) {
      this.musicShots.children.each((shot) => {
        if (!shot.active) {
          return;
        }
        this.musicShots.killAndHide(shot);
        shot.body.stop();
      });
    }
  }

  loadLevel(levelIndex, { initial = false } = {}) {
    this.cleanupCurrentLevel();
    this.currentLevelIndex = levelIndex;
    this.currentLevel = LEVELS[levelIndex];
    this.currentLevelWidth = this.currentLevel.width;
    this.recipe = { ...this.currentLevel.recipe };
    this.inventory = {
      acai: 0,
      banana: 0,
      granola: 0,
    };
    this.convertedEnemies = 0;
    this.gameWon = false;
    this.nextStationHintAt = 0;
    this.respawnPoint = { ...this.currentLevel.spawn };
    this.playerState.health = 3;
    this.playerState.hurtUntil = 0;
    this.playerState.invulnerableUntil = 0;
    this.playerState.dashUntil = 0;
    this.playerState.shotCooldownUntil = 0;

    this.createBackground();
    this.createPlatforms();
    this.createStreetDressings();
    this.createIngredients();
    this.createCheckpoints();
    this.createBowlStation();
    this.createEnemies();
    if (!this.player) {
      this.createPlayer();
    } else {
      this.resetPlayerForLevel();
      this.bindLevelPhysics();
    }

    this.cameras.main.setBounds(0, 0, this.currentLevelWidth, WORLD_HEIGHT);
    this.physics.world.setBounds(0, 0, this.currentLevelWidth, WORLD_HEIGHT + 220);
    this.cameras.main.centerOn(this.respawnPoint.x, this.respawnPoint.y);
    if (this.hudInventory) {
      this.refreshHud();
    }

    if (!initial) {
      this.flashMessage(`${this.currentLevel.name}. New route, same mission.`, 2200, "#99f6b5");
    }
  }

  resetPlayerForLevel() {
    this.player.clearTint();
    this.player.setTexture(this.selectedCharacter.key);
    this.player.setFrame(0);
    this.player.setPosition(this.respawnPoint.x, this.respawnPoint.y);
    this.player.setVelocity(0, 0);
    this.player.setScale(this.playerBaseScale);
    this.player.body.allowGravity = true;
    this.player.setFlipX(false);
    this.syncPlayerHitbox();
  }

  bindLevelPhysics() {
    this.clearLevelColliders();
    this.registerLevelCollider(this.physics.add.collider(this.player, this.platforms));
    this.registerLevelCollider(this.physics.add.collider(this.enemies, this.platforms));
    this.registerLevelCollider(this.physics.add.collider(this.player, this.enemies, this.handleEnemyContact, null, this));
    this.registerLevelCollider(this.physics.add.overlap(this.player, this.stationZone, this.handleStationOverlap, null, this));
    this.registerLevelCollider(this.physics.add.overlap(this.player, this.checkpoints, this.reachCheckpoint, null, this));
    this.registerLevelCollider(this.physics.add.overlap(this.musicShots, this.enemies, this.handleMusicHitEnemy, null, this));
    Object.values(this.collectibles).forEach((group) => {
      this.registerLevelCollider(this.physics.add.overlap(this.player, group, this.collectIngredient, null, this));
    });
  }

  update(_, delta) {
    if (this.gameWon || this.gameMode !== "play") {
      return;
    }

    const now = this.time.now;
    this.updateEnemyPatrols();
    this.handleMovement(now);
    this.updateMusicShots();
    this.updatePlayerPose(delta);
    this.updateCheckpointGlow();

    if (this.player.y > WORLD_HEIGHT + 120) {
      this.handleFallOut();
    }

    if (this.playerState.dashUntil > 0 && now >= this.playerState.dashUntil) {
      this.endDash();
    }

    if (this.playerState.hurtUntil > 0 && now >= this.playerState.hurtUntil) {
      this.playerState.hurtUntil = 0;
    }

    if (this.player.body.blocked.down) {
      this.playerState.lastGroundedAt = now;
    }

    this.player.setAlpha(now < this.playerState.invulnerableUntil && Math.floor(now / 70) % 2 === 0 ? 0.55 : 1);
  }

  drawPixelTexture(graphics, key, palette, rows, pixelSize = 2) {
    const width = rows[0].length * pixelSize;
    const height = rows.length * pixelSize;

    rows.forEach((row, y) => {
      for (let x = 0; x < row.length; x += 1) {
        const code = row[x];
        if (code === "." || palette[code] === undefined) {
          continue;
        }

        graphics.fillStyle(palette[code], 1);
        graphics.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
      }
    });

    graphics.generateTexture(key, width, height);
    graphics.clear();
  }

  createTextures() {
    const g = this.add.graphics();

    this.drawPixelTexture(g, "platform", {
      K: 0x121212,
      T: 0xbfc7cf,
      G: 0x6d7884,
      D: 0x49535d,
      B: 0x8a969f,
    }, [
      "KKKKKKKKKKKKKKKK",
      "KTTTTTTTTTTTTTTK",
      "KBBBBBBBBBBBBBBK",
      "KGGGGDGGGGDGGGGK",
      "KGGGGGGGGGGGGGGK",
      "KDDDGGDDDGGDDDGK",
      "KGGGGGGGGGGGGGGK",
      "KKKKKKKKKKKKKKKK",
    ], 3);

    this.drawPixelTexture(g, "player", {
      K: 0x121212,
      H: 0x6e4b33,
      S: 0xf0d4b2,
      B: 0xe2dbd1,
      O: 0xf18a34,
      D: 0x222738,
      W: 0xf4f5f7,
      G: 0x4b4f5e,
    }, [
      "................",
      ".....BBBBBB.....",
      "....BHHHHHHB....",
      "...KHHHHHHHHK...",
      "...KHSSSSSSHK...",
      "...KSSKSSKSSK...",
      "...KSSSSSSSSK...",
      "...KKSSSSSSKK...",
      "...KOOOOOOOOK...",
      "..KOOODDDDOOOK..",
      "..KOODDDDDDOOK..",
      "..KOODDDDDDOOK..",
      "..KOOODDDDOOOK..",
      "...KOOODDDOOK...",
      "...KDDDKKDDDK...",
      "...KDDK..KDDK...",
      "...KDDK..KDDK...",
      "...KWWK..KWWK...",
      "..KWWWK..KWWWK..",
      "................",
    ], 2);

    this.drawPixelTexture(g, "bot", {
      K: 0x121212,
      H: 0x1c1a1d,
      S: 0xf0d1af,
      N: 0x28324b,
      R: 0xdb5649,
      W: 0xf4f4f5,
      G: 0x505666,
    }, [
      "................",
      ".....HHHHHH.....",
      "....HHHHHHHH....",
      "...KHHHHHHHHK...",
      "...KHSSSSSSHK...",
      "...KSSKSSKSSK...",
      "...KSSSSSSSSK...",
      "...KKSSSSSSKK...",
      "...KNNNRRNNNK...",
      "..KNNNRRRRNNNK..",
      "..KNNNNRRNNNNK..",
      "..KNNNRRNNNNNK..",
      "..KNNRRRRRNNNK..",
      "...KNNNKKNNNK...",
      "...KNNK..KNNK...",
      "...KNNK..KNNK...",
      "...KWWK..KWWK...",
      "..KWWWK..KWWWK..",
      "................",
      "................",
    ], 2);

    this.drawPixelTexture(g, "npcGreen", {
      K: 0x121212,
      H: 0x6e4b33,
      S: 0xf0d4b2,
      C: 0xd4d9c7,
      D: 0x2d3342,
      W: 0xf6f6f6,
      G: 0x6a717d,
    }, [
      "................",
      ".....HHHHHH.....",
      "....HHHHHHHH....",
      "...KHHHHHHHHK...",
      "...KHSSSSSSHK...",
      "...KSSKSSKSSK...",
      "...KSSSSSSSSK...",
      "...KKSSSSSSKK...",
      "...KCCCCCCCCK...",
      "..KCCCCCCCCCCK..",
      "..KCCCDDDDDCCK..",
      "..KCCCDDDDDCCK..",
      "..KCCCDDDDDCCK..",
      "...KCCCDDDCCK...",
      "...KDDDKKDDDK...",
      "...KDDK..KDDK...",
      "...KDDK..KDDK...",
      "...KWWK..KWWK...",
      "..KWWWK..KWWWK..",
      "................",
    ], 2);

    this.drawPixelTexture(g, "npcBlue", {
      K: 0x121212,
      H: 0x7a563c,
      S: 0xf0d1af,
      B: 0x304d86,
      R: 0xd85c50,
      W: 0xf6f6f6,
      D: 0x2c3240,
    }, [
      "................",
      ".....HHHHHH.....",
      "....HHHHHHHH....",
      "...KHHHHHHHHK...",
      "...KHSSSSSSHK...",
      "...KSSKSSKSSK...",
      "...KSSSSSSSSK...",
      "...KKSSSSSSKK...",
      "...KBBBBBBBBK...",
      "..KBBBRWWRBBBK..",
      "..KBBBWWWWBBBK..",
      "..KBBBDDDBBBBK..",
      "..KBBBDDDBBBBK..",
      "...KBBBDDDBBK...",
      "...KDDDKKDDDK...",
      "...KDDK..KDDK...",
      "...KDDK..KDDK...",
      "...KWWK..KWWK...",
      "..KWWWK..KWWWK..",
      "................",
    ], 2);

    this.drawPixelTexture(g, "npcHood", {
      K: 0x121212,
      H: 0x27272b,
      S: 0xf0d1af,
      O: 0xb58a58,
      C: 0xf0f0f0,
      L: 0x9fc0e6,
      D: 0x243040,
      Y: 0xf1cc4b,
    }, [
      "................",
      ".....CCCCCC.....",
      "....CCCHHHCC....",
      "...KCCCHHHHCK...",
      "...KCHSSSSSCK...",
      "...KCSSKSSKSK...",
      "...KCSSSSSSSK...",
      "...KKCSSSSCKK...",
      "...KOOOOOOOOK...",
      "..KOOOOOOOOOOK..",
      "..KOOODDDDOOOK..",
      "..KOOODDDDOOYK..",
      "..KOOODDDDOOYK..",
      "...KOOODDDOOK...",
      "...KDDDKKDDDK...",
      "...KDDL..KL DK...",
      "...KDDL..KLDK...",
      "...KWWK..KWWK...",
      "..KWWWK..KWWWK..",
      "................",
    ].map((row) => row.replaceAll(" ", "")), 2);

    this.drawPixelTexture(g, "acai", {
      K: 0x121212,
      P: 0x6c3aa0,
      L: 0x9360c2,
      G: 0x6fbf54,
    }, [
      "........",
      "...GG...",
      "..GPPG..",
      ".KPLLPK.",
      ".KPPP PK.".replaceAll(" ", ""),
      "..KPPK..",
      "...KK...",
      "........",
    ], 3);

    this.drawPixelTexture(g, "banana", {
      K: 0x121212,
      Y: 0xf3cf4d,
      L: 0xffeb94,
      B: 0x8d5d28,
    }, [
      "............",
      "....YY......",
      "..YYYYY.....",
      ".KYYYYYY....",
      ".KYYYLLYYK..",
      "..KYYYYYK...",
      "...KYYYK....",
      "....KBK.....",
    ], 3);

    this.drawPixelTexture(g, "granola", {
      K: 0x121212,
      T: 0xe2c187,
      B: 0xb57a3d,
      D: 0x6f4a24,
    }, [
      "........",
      "..KTTK..",
      ".KTBBTK.",
      ".KBTDBK.",
      ".KTBBTK.",
      "..KTTK..",
      "........",
      "........",
    ], 3);

    this.drawPixelTexture(g, "checkpoint", {
      K: 0x121212,
      P: 0x49535d,
      M: 0x9af0b7,
      D: 0x5abf7a,
    }, [
      "..PP....",
      "..PPMMMM",
      "..PPMDDM",
      "..PPMMMM",
      "..PP....",
      "..PP....",
      "..PP....",
      "KKPPKK..",
    ], 4);

    this.drawPixelTexture(g, "spark", {
      W: 0xffffff,
      Y: 0xf7db74,
    }, [
      ".W.",
      "WYW",
      ".W.",
    ], 2);

    this.drawPixelTexture(g, "soundwave", {
      K: 0x121212,
      C: 0x79ffe1,
      B: 0x59b6ff,
      P: 0xff5e6c,
      G: 0xffd166,
    }, [
      "................",
      "...C..P..G......",
      "..CCC.PP.GGG....",
      ".CCBCPPPGGGB....",
      "..CCC.PP.GGG....",
      "...C..P..G......",
      "..BB..CC..PP....",
      ".BBBBCCCCPPPP...",
    ], 3);

    this.drawPixelTexture(g, "cloud", {
      C: 0xf5f6ff,
      S: 0xdfe4f1,
    }, [
      "....CCCCCC....",
      "..CCCCCCCCCC..",
      "CCCCCCCCCCCCCC",
      "SSSSSSSSSSSSSS",
      "..SSSSSSSSSS..",
    ], 3);

    this.drawPixelTexture(g, "bridge", {
      K: 0x121212,
      G: 0x2b9b62,
      D: 0x1d6f47,
      L: 0x9cf0b8,
    }, [
      "KKKKKKKKKKKKKKKK",
      "KGGGGGGGGGGGGGGK",
      "KLLLLGLLLGLLLGGK",
      "KDDDDDDDDDDDDDDK",
      "KKKKKKKKKKKKKKKK",
    ], 3);

    this.drawPixelTexture(g, "crate", {
      K: 0x121212,
      O: 0xbc7746,
      L: 0xd59964,
      D: 0x7c4d2d,
    }, [
      "KKKKKK",
      "KOOLDK",
      "KLOODK",
      "KODLOK",
      "KDOOLK",
      "KKKKKK",
    ], 3);

    this.drawPixelTexture(g, "planter", {
      K: 0x121212,
      B: 0x4d3a2d,
      G: 0x2d9e5c,
      L: 0x74d98f,
    }, [
      "..GGGGGG..",
      ".GGGLLGGG.",
      "KKKKKKKKKK",
      "KBBBBBBBBK",
      "KBBBBBBBBK",
      "KKKKKKKKKK",
    ], 3);

    this.drawPixelTexture(g, "tree", {
      K: 0x121212,
      B: 0x5c4634,
      G: 0x2f9d59,
      L: 0x7bdd92,
    }, [
      "....GGGG....",
      "...GGLLGG...",
      "..GGGGGGGG..",
      "...GGGGGG...",
      ".....BB.....",
      ".....BB.....",
      ".....BB.....",
      "....KBBK....",
    ], 3);
    g.destroy();
  }

  createAnimations() {
    CHARACTER_CHOICES.forEach((choice) => {
      if (this.anims.exists(`${choice.key}-walk`)) {
        return;
      }
      this.anims.create({
        key: `${choice.key}-walk`,
        frames: this.anims.generateFrameNumbers(choice.key, { frames: [1, 0, 2] }),
        frameRate: 8,
        repeat: -1,
      });
    });

    ELDER_VARIANTS.forEach((variant) => {
      if (!this.anims.exists(`${variant.grumpKey}-walk`)) {
        this.anims.create({
          key: `${variant.grumpKey}-walk`,
          frames: this.anims.generateFrameNumbers(variant.grumpKey, { frames: [1, 0, 2] }),
          frameRate: 6,
          repeat: -1,
        });
      }
      if (!this.anims.exists(`${variant.coolKey}-groove`)) {
        this.anims.create({
          key: `${variant.coolKey}-groove`,
          frames: this.anims.generateFrameNumbers(variant.coolKey, { frames: [1, 0, 2, 0] }),
          frameRate: 7,
          repeat: -1,
        });
      }
    });
  }

  createBackground() {
    const level = this.currentLevel;
    this.addLevelVisual(this.add.rectangle(level.width / 2, WORLD_HEIGHT / 2, level.width, WORLD_HEIGHT, 0x061018).setDepth(-80));
    this.addLevelVisual(this.add.image(level.width / 2, 352, level.backgroundKey)
      .setDisplaySize(level.width, 724)
      .setDepth(-72)
      .setTint(level.backgroundTint ?? 0xffffff));
    this.addLevelVisual(this.add.rectangle(level.width / 2, 102, level.width, 204, level.overlayColor ?? 0x081018, level.overlayAlpha ?? 0.12).setDepth(-69));
    this.addLevelVisual(this.add.rectangle(level.width / 2, 582, level.width, 116, level.hazeColor ?? PALETTE.neonMint, level.hazeAlpha ?? 0.06).setDepth(-68));
    this.addLevelVisual(this.add.rectangle(level.width / 2, 696, level.width, 54, 0x04070d, 0.54).setDepth(1));
    this.addLevelVisual(this.add.rectangle(level.width / 2, 630, level.width, 10, 0xf4deb6, 0.12).setDepth(2));
    level.backTags?.forEach(([x, y, text, color, size, alpha]) => {
      this.createSprayPaintTag(x, y, text, color, size, alpha);
    });
  }

  createSprayPaintTag(x, y, text, color, size = 52, alpha = 0.18) {
    const blobA = this.add.circle(-24, 8, 20, color, 0.16);
    const blobB = this.add.circle(18, -6, 15, color, 0.14);
    const drip = this.add.rectangle(22, 26, 8, 32, color, 0.14).setOrigin(0.5, 0);
    const shadow = this.add.text(2, 2, text, {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: `${size}px`,
      color: "#101010",
      stroke: "#101010",
      strokeThickness: 6,
    }).setOrigin(0.5);
    const label = this.add.text(0, 0, text, {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: `${size}px`,
      color: Phaser.Display.Color.IntegerToColor(color).rgba,
      stroke: "#f1e8da",
      strokeThickness: 1,
    }).setOrigin(0.5);
    const tag = this.add.container(x, y, [blobA, blobB, drip, shadow, label])
      .setDepth(-30)
      .setAlpha(alpha)
      .setRotation(Phaser.Math.DegToRad(Phaser.Math.Between(-6, 6)));
    this.addLevelVisual(tag);
    return tag;
  }

  getPlatformStyleColors(style) {
    const styleMap = {
      ground: { top: 0x2e3747, face: 0x181f2b, accent: 0x51606d, support: 0x314055 },
      "awning-red": { top: 0xb64759, face: 0x6f2937, accent: 0xf6e0bf, support: 0x3d4557, stripes: true },
      "awning-plum": { top: 0x7c4a87, face: 0x45254b, accent: 0xe6dcb2, support: 0x374257, stripes: true },
      "awning-mint": { top: 0x4ca98d, face: 0x23524b, accent: 0xe8f1df, support: 0x314255, stripes: true },
      "awning-orange": { top: 0xc86a3f, face: 0x6e3925, accent: 0xf1d8ae, support: 0x374257, stripes: true },
      "awning-gold": { top: 0xcf9c3a, face: 0x72551d, accent: 0xf5e4b7, support: 0x3a4254, stripes: true },
      "roof-green": { top: 0x43755c, face: 0x263f34, accent: 0x9ef0b9, support: 0x344155, rail: true },
      "roof-blue": { top: 0x4a6590, face: 0x29364f, accent: 0x91d5ff, support: 0x354255, rail: true },
      "roof-red": { top: 0x9d4d57, face: 0x54262b, accent: 0xffb8a7, support: 0x354255, rail: true },
      catwalk: { top: 0x627286, face: 0x334050, accent: 0xa8f4ff, support: 0x40506a, grate: true, rail: true },
      "sign-blue": { top: 0x5479b6, face: 0x26436d, accent: 0xe9f2ff, support: 0x3d4558, billboard: true },
      "sign-gold": { top: 0xc99d3f, face: 0x6d501b, accent: 0xf9edbf, support: 0x3d4558, billboard: true },
      "sign-plum": { top: 0x7c4a87, face: 0x44244d, accent: 0xf7e9ff, support: 0x3d4558, billboard: true },
    };
    return styleMap[style] ?? styleMap.ground;
  }

  decoratePlatform(platformData) {
    const topY = platformData.y - (platformData.height / 2);
    if (platformData.style === "ground") {
      this.addLevelVisual(this.add.rectangle(platformData.x, topY + 4, platformData.width, 8, 0xf5e5c4, 0.12).setDepth(2));
      this.addLevelVisual(this.add.rectangle(platformData.x, topY + 18, platformData.width, 22, 0x071018, 0.18).setDepth(2));
      return;
    }

    const colors = this.getPlatformStyleColors(platformData.style);
    const shadow = this.add.rectangle(0, 16, platformData.width - 2, 22, 0x04070d, 0.2);
    const top = this.add.rectangle(0, 0, platformData.width, 12, colors.top);
    const face = this.add.rectangle(0, 11, platformData.width - 6, 14, colors.face, 0.96);
    const under = this.add.rectangle(0, 22, platformData.width - 18, 8, colors.support, 0.86);
    const accent = this.add.rectangle(0, -5, platformData.width - 14, 4, colors.accent, 0.7);
    const pieces = [shadow, top, face, under, accent];

    if (colors.stripes) {
      for (let offset = -platformData.width / 2 + 14; offset < platformData.width / 2 - 8; offset += 26) {
        pieces.push(this.add.rectangle(offset, 10, 12, 14, colors.accent, 0.7));
      }
    }

    if (colors.grate) {
      for (let offset = -platformData.width / 2 + 18; offset < platformData.width / 2 - 10; offset += 18) {
        pieces.push(this.add.rectangle(offset, 0, 4, 10, colors.face, 0.72));
      }
    }

    if (colors.rail) {
      pieces.push(this.add.rectangle(0, -14, platformData.width - 10, 4, colors.support, 0.88));
      pieces.push(this.add.rectangle(-platformData.width / 2 + 8, -7, 4, 18, colors.support, 0.88));
      pieces.push(this.add.rectangle(platformData.width / 2 - 8, -7, 4, 18, colors.support, 0.88));
    }

    if (colors.billboard) {
      pieces.push(this.add.rectangle(0, 50, platformData.width * 0.72, 56, colors.face, 0.98).setStrokeStyle(2, colors.accent, 0.42));
      pieces.push(this.add.rectangle(0, 52, platformData.width * 0.56, 10, colors.accent, 0.14));
    }

    const supportHeight = platformData.supportHeight ?? 92;
    const supportOffsets = [-platformData.width * 0.3, 0, platformData.width * 0.3];
    supportOffsets.forEach((offset, index) => {
      if (platformData.style.startsWith("sign-") && index === 1) {
        return;
      }
      pieces.push(this.add.rectangle(offset, supportHeight / 2 + 20, 6, supportHeight, colors.support, 0.84));
    });

    if (platformData.style.startsWith("roof-")) {
      pieces.push(this.add.rectangle(-platformData.width * 0.22, -18, 26, 16, 0x202834, 0.9));
      pieces.push(this.add.rectangle(platformData.width * 0.18, -18, 32, 18, 0x2a3342, 0.9));
    }

    const container = this.add.container(platformData.x, topY + 8, pieces).setDepth(8).setAlpha(0.94);
    this.addLevelVisual(container);
  }

  createBuildingLayer(scrollFactor, baseY, color, minWidth, maxWidth, windowAlpha) {
    let x = -80;
    while (x < this.currentLevelWidth + 160) {
      const width = Phaser.Math.Between(minWidth, maxWidth);
      const height = Phaser.Math.Between(120, 280);
      const building = this.add.rectangle(x + width / 2, baseY - height / 2, width, height, color);
      building.setOrigin(0.5, 0.5).setScrollFactor(scrollFactor);
      building.setStrokeStyle(2, 0xf8fbff, 0.08);

      this.add.rectangle(
        x + width / 2,
        baseY - height + 10,
        width,
        10,
        Phaser.Utils.Array.GetRandom([PALETTE.neonRed, PALETTE.neonBlue, PALETTE.neonMint, PALETTE.signGold]),
        0.55,
      ).setScrollFactor(scrollFactor);

      const floorCount = Math.floor(height / 32);
      const colCount = Math.max(2, Math.floor(width / 34));

      for (let row = 0; row < floorCount; row += 1) {
        for (let col = 0; col < colCount; col += 1) {
          if (Math.random() < 0.45) {
            continue;
          }

          const light = this.add.rectangle(
            x + 20 + col * 26,
            baseY - height + 20 + row * 24,
            Phaser.Math.Between(6, 10),
            Phaser.Math.Between(8, 13),
            Phaser.Utils.Array.GetRandom([PALETTE.signGold, PALETTE.neonMint, PALETTE.neonBlue, PALETTE.neonRed]),
            windowAlpha,
          );
          light.setScrollFactor(scrollFactor);
          if (Math.random() > 0.7) {
            this.tweens.add({
              targets: light,
              alpha: { from: windowAlpha, to: windowAlpha * 0.35 },
              duration: Phaser.Math.Between(700, 1800),
              yoyo: true,
              repeat: -1,
            });
          }
        }
      }

      x += width - Phaser.Math.Between(20, 60);
    }
  }

  createReferenceAlleyscape() {
    const leftPalette = [0xd9d4ca, 0xf4e5bd, 0xc9d8df, 0xe5c6ae];
    const rightPalette = [0xc8d7df, 0xd8dfd4, 0xbfd4cb, 0xd7cbc1];

    for (let segmentX = 0; segmentX < this.currentLevelWidth; segmentX += 920) {
      const leftBase = segmentX + 110;
      const rightBase = segmentX + 780;

      for (let i = 0; i < 4; i += 1) {
        const width = 120 - i * 16;
        const height = 260 - i * 26;
        const y = 470 - i * 18;
        this.add.rectangle(leftBase + i * 38, y, width, height, leftPalette[i % leftPalette.length], 0.88)
          .setDepth(2)
          .setScrollFactor(0.5);
        this.add.rectangle(rightBase - i * 36, y, width, height, rightPalette[i % rightPalette.length], 0.88)
          .setDepth(2)
          .setScrollFactor(0.5);
      }

      this.add.triangle(segmentX + 220, 575, segmentX + 20, 720, segmentX + 310, 402, segmentX + 390, 402, 0x7a756b, 0.5)
        .setDepth(2)
        .setScrollFactor(0.52);
      this.add.triangle(segmentX + 700, 575, segmentX + 900, 720, segmentX + 510, 402, segmentX + 590, 402, 0x70776f, 0.5)
        .setDepth(2)
        .setScrollFactor(0.52);

      for (let pole = 0; pole < 3; pole += 1) {
        this.add.rectangle(segmentX + 320 + pole * 180, 258, 6, 236, 0x666b74, 0.6).setDepth(3).setScrollFactor(0.46);
      }
    }
  }

  createAlleySignage() {
    const signColors = [0xf8f0cf, 0xfde047, 0xfb7185, 0x60a5fa, 0x34d399, 0xffffff];
    const signData = [
      [260, 250, 30, 140, 0xfde047],
      [330, 220, 34, 170, 0xffffff],
      [420, 258, 24, 118, 0xfb7185],
      [520, 210, 46, 156, 0xfde047],
      [760, 220, 34, 156, 0xf8f0cf],
      [1080, 190, 52, 152, 0x34d399],
      [1260, 260, 34, 134, 0xffffff],
      [1480, 198, 44, 144, 0xfb7185],
      [1720, 234, 38, 148, 0xfde047],
      [2010, 186, 52, 172, 0xffffff],
      [2350, 252, 30, 124, 0x34d399],
      [2760, 206, 48, 164, 0xf8f0cf],
      [3180, 236, 38, 138, 0xfb7185],
      [3560, 194, 34, 168, 0xffffff],
      [3940, 248, 36, 132, 0xfde047],
      [4320, 228, 48, 150, 0xffffff],
      [4680, 206, 42, 170, 0x34d399],
      [5040, 260, 34, 122, 0xfb7185],
      [5380, 198, 44, 160, 0xf8f0cf],
      [5720, 220, 50, 150, 0x34d399],
    ];

    signData.forEach(([x, y, width, height, fill]) => {
      const sign = this.add.rectangle(x, y, width, height, fill, 0.95).setDepth(3);
      sign.setStrokeStyle(2, 0x1b1b1b, 0.7);
      for (let offset = -height / 2 + 14; offset < height / 2 - 8; offset += 20) {
        const rowWidth = Phaser.Math.Between(8, width - 8);
        this.add.rectangle(x, y + offset, rowWidth, 6, Phaser.Utils.Array.GetRandom(signColors), 0.92).setDepth(4);
      }
    });

    for (let x = 120; x < this.currentLevelWidth; x += 420) {
      this.add.rectangle(x, 500, 200, 16, Phaser.Utils.Array.GetRandom([0x24303e, 0x55324c, 0x2f7453, 0x3d5d9c]), 0.88).setDepth(3);
      this.add.rectangle(x + 18, 514, 160, 8, 0x1b1f25, 0.88).setDepth(3);
    }
  }

  createWireMesh() {
    const graphics = this.add.graphics().setScrollFactor(0.28).setDepth(4);
    graphics.lineStyle(2, 0x1b1f28, 0.3);

    for (let x = -100; x < this.currentLevelWidth + 180; x += 220) {
      graphics.lineBetween(x, 130, x + 220, 210);
      graphics.lineBetween(x, 180, x + 260, 120);
      graphics.lineBetween(x, 230, x + 240, 180);
      graphics.lineBetween(x + 70, 110, x + 70, 280);
    }
  }

  createPlatforms() {
    this.platforms = this.physics.add.staticGroup();
    this.currentLevel.platforms.forEach((platformData) => {
      this.createArchitecturalPlatform(platformData);
    });
  }

  createArchitecturalPlatform(platformData) {
    const collisionHeight = platformData.collisionHeight
      ?? (platformData.style === "ground"
        ? platformData.height
        : Math.max(54, platformData.height + 14));
    const collisionY = platformData.y + Math.max(0, collisionHeight - platformData.height) / 2;
    const platform = this.platforms.create(platformData.x, collisionY, "platform");
    platform.setDisplaySize(platformData.width, collisionHeight);
    platform.refreshBody();
    platform.setVisible(false);
    platform.setAlpha(0);
    platform.setDepth(8);
    platform.setData("style", platformData.style);
    this.decoratePlatform(platformData);
    return platform;
  }

  createStreetDressings() {
    this.currentLevel.lamps?.forEach((x) => {
      this.createLampPost(x, GROUND_Y - 108);
    });

    this.currentLevel.props?.forEach(([x, y, key, scale]) => {
      this.addLevelVisual(this.add.image(x, y, key).setScale(scale).setDepth(9));
    });

    this.currentLevel.ambientNpcs?.forEach(([x, y, key, flip]) => {
      this.addLevelVisual(this.add.sprite(x, y, key, 0)
        .setScale(0.18)
        .setFlipX(flip)
        .setDepth(10));
    });

    this.currentLevel.coolCrowd?.forEach(([x, y, key, flip]) => {
      const elder = this.addLevelVisual(this.add.sprite(x, y, key, 0)
        .setScale(0.18)
        .setFlipX(flip)
        .setDepth(10));
      elder.play(`${key}-groove`);
    });

    this.currentLevel.vendors?.forEach(([x, y, label]) => {
      this.createStreetVendor(x, y, label);
    });
  }

  createNeonSign(x, y, text, color) {
    const splatA = this.add.circle(-18, 2, 16, color, 0.16);
    const splatB = this.add.circle(18, -4, 12, color, 0.16);
    const labelShadow = this.add.text(2, 2, text, {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "26px",
      color: "#111111",
      stroke: "#111111",
      strokeThickness: 4,
    }).setOrigin(0.5);
    const label = this.add.text(0, 0, text, {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "26px",
      color: Phaser.Display.Color.IntegerToColor(color).rgba,
      stroke: "#f4f1e8",
      strokeThickness: 1,
    }).setOrigin(0.5);

    const sign = this.add.container(x, y, [splatA, splatB, labelShadow, label]).setDepth(5);
    sign.setRotation(Phaser.Math.DegToRad(Phaser.Math.Between(-10, 8)));
    this.tweens.add({
      targets: [label, splatA, splatB],
      alpha: { from: 0.95, to: 0.7 },
      duration: Phaser.Math.Between(1200, 2200),
      yoyo: true,
      repeat: -1,
    });
    this.addLevelVisual(sign);
  }

  createLampPost(x, y) {
    const post = this.add.rectangle(x, y + 56, 8, 112, 0x38475d).setDepth(4);
    const beam = this.add.rectangle(x, y - 2, 44, 8, 0x38475d).setDepth(4);
    const lamp = this.add.rectangle(x + 18, y + 10, 12, 12, PALETTE.signGold, 0.9).setDepth(4);
    const halo = this.add.rectangle(x + 18, y + 10, 28, 28, PALETTE.signGold, 0.16).setDepth(3);
    this.addLevelVisual(post);
    this.addLevelVisual(beam);
    this.addLevelVisual(lamp);
    this.addLevelVisual(halo);

    this.tweens.add({
      targets: [lamp, halo],
      alpha: { from: 0.85, to: 0.5 },
      duration: 850,
      yoyo: true,
      repeat: -1,
    });
  }

  createStreetVendor(x, y, label) {
    const canopy = this.add.rectangle(x, y - 58, 140, 18, Phaser.Utils.Array.GetRandom([PALETTE.neonRed, PALETTE.neonBlue, PALETTE.bridgeGreen])).setDepth(4);
    const stall = this.add.rectangle(x, y - 24, 132, 42, 0x1a2330).setDepth(4).setStrokeStyle(2, PALETTE.signGold, 0.5);
    const postLeft = this.add.rectangle(x - 54, y + 10, 10, 52, 0x38475d).setDepth(3);
    const postRight = this.add.rectangle(x + 54, y + 10, 10, 52, 0x38475d).setDepth(3);
    const text = this.add.text(x, y - 28, label, {
      fontFamily: "Courier New, monospace",
      fontSize: "16px",
      color: "#fff9ec",
      stroke: "#000000",
      strokeThickness: 2,
    }).setOrigin(0.5).setDepth(5);
    this.addLevelVisual(canopy);
    this.addLevelVisual(stall);
    this.addLevelVisual(postLeft);
    this.addLevelVisual(postRight);
    this.addLevelVisual(text);

    this.tweens.add({
      targets: canopy,
      angle: { from: -1, to: 1 },
      duration: 1300,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
  }

  createIngredients() {
    this.collectibles = {
      acai: this.physics.add.group({ allowGravity: false, immovable: true }),
      banana: this.physics.add.group({ allowGravity: false, immovable: true }),
      granola: this.physics.add.group({ allowGravity: false, immovable: true }),
    };

    this.currentLevel.items.forEach(([kind, x, y], index) => {
      const item = this.collectibles[kind].create(x, y, kind);
      item.setDepth(12);
      item.setData("kind", kind);
      item.setScale(kind === "acai" ? 1.8 : 1.6);
      item.body.setAllowGravity(false);
      item.body.setSize(item.width * 0.75, item.height * 0.75, true);

      this.tweens.add({
        targets: item,
        y: y - 10,
        duration: 800 + (index % 4) * 120,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    });
  }

  createCheckpoints() {
    this.checkpoints = this.physics.add.staticGroup();

    this.currentLevel.checkpoints.forEach(([x, y]) => {
      const flag = this.checkpoints.create(x, y, "checkpoint");
      flag.setDepth(9);
      flag.setScale(2);
      flag.setData("activated", false);
    });
  }

  createBowlStation() {
    const { x, y } = this.currentLevel.bowl;
    const glow = this.addLevelVisual(this.add.rectangle(x, y - 126, 220, 130, PALETTE.neonMint, 0.14).setDepth(2));
    const counter = this.addLevelVisual(this.add.rectangle(x, y - 10, 240, 96, 0x1a2330).setDepth(8).setStrokeStyle(4, PALETTE.signGold, 0.8));
    const awning = this.addLevelVisual(this.add.rectangle(x, y - 94, 246, 22, PALETTE.bridgeGreen).setDepth(8));
    const bowl = this.addLevelVisual(this.add.arc(x, y - 42, 48, 0, 180, false, 0xf0dfca).setDepth(9));
    bowl.setStrokeStyle(4, PALETTE.neonBlue, 0.35);
    this.addLevelVisual(this.add.rectangle(x - 18, y - 58, 14, 14, 0x5d2f85).setDepth(9));
    this.addLevelVisual(this.add.rectangle(x + 0, y - 64, 14, 14, 0x8347aa).setDepth(9));
    this.addLevelVisual(this.add.rectangle(x + 18, y - 56, 12, 12, 0xffd84b).setDepth(9));
    this.addLevelVisual(this.add.text(x, y - 96, "BOWL BAR", {
      fontFamily: "Courier New, monospace",
      fontSize: "22px",
      color: "#fffaf0",
      stroke: "#000000",
      strokeThickness: 3,
    }).setOrigin(0.5).setDepth(10));

    const recipeText = `Need ${this.recipe.acai} acai  ${this.recipe.banana} banana  ${this.recipe.granola} granola`;
    this.addLevelVisual(this.add.text(x, y + 16, recipeText, {
      fontFamily: "Courier New, monospace",
      fontSize: "15px",
      color: "#fef3cb",
    }).setOrigin(0.5).setDepth(10));

    this.tweens.add({
      targets: [glow, awning],
      alpha: { from: 0.9, to: 0.65 },
      duration: 1000,
      yoyo: true,
      repeat: -1,
    });

    this.stationZone = this.add.zone(x, y - 24, 220, 180);
    this.physics.add.existing(this.stationZone, true);
  }

  createEnemies() {
    this.enemies = this.physics.add.group();

    this.currentLevel.enemies.forEach(([x, y, leftBound, rightBound], index) => {
      const variant = ELDER_VARIANTS[index % ELDER_VARIANTS.length];
      const enemy = this.enemies.create(x, y, variant.grumpKey, 0);
      enemy.setDepth(11);
      enemy.setScale(0.18);
      enemy.setBounce(0);
      enemy.setCollideWorldBounds(true);
      enemy.setData("leftBound", leftBound);
      enemy.setData("rightBound", rightBound);
      enemy.setData("speed", 74 + (index % 2) * 8);
      enemy.setData("hostile", true);
      enemy.setData("grumpKey", variant.grumpKey);
      enemy.setData("coolKey", variant.coolKey);
      this.syncEnemyHitbox(enemy);
      enemy.setVelocityX(enemy.getData("speed"));
      enemy.play(`${variant.grumpKey}-walk`);
    });
  }

  createPlayer() {
    this.player = this.physics.add.sprite(this.respawnPoint.x, this.respawnPoint.y, this.selectedCharacter.key, 0);
    this.playerBaseScale = 0.19;
    this.player.setDepth(20);
    this.player.setScale(this.playerBaseScale);
    this.player.setCollideWorldBounds(true);
    this.player.setMaxVelocity(700, 1220);
    this.syncPlayerHitbox();
    this.bindLevelPhysics();
  }

  syncPlayerHitbox() {
    const bodyWidth = Math.round(this.player.displayWidth * 0.36);
    const bodyHeight = Math.round(this.player.displayHeight * 0.42);
    const offsetX = Math.round((this.player.displayWidth - bodyWidth) / 2);
    const offsetY = Math.round(this.player.displayHeight - bodyHeight - 8);
    this.player.body.setSize(bodyWidth, bodyHeight, false);
    this.player.body.setOffset(offsetX, offsetY);
  }

  syncEnemyHitbox(enemy) {
    const bodyWidth = Math.round(enemy.displayWidth * 0.42);
    const bodyHeight = Math.round(enemy.displayHeight * 0.62);
    const offsetX = Math.round((enemy.displayWidth - bodyWidth) / 2);
    const offsetY = Math.round(enemy.displayHeight - bodyHeight - 14);
    enemy.body.setSize(bodyWidth, bodyHeight, false);
    enemy.body.setOffset(offsetX, offsetY);
  }

  createFx() {
    this.musicShots = this.physics.add.group({ allowGravity: false, maxSize: 16 });
    this.sparkFx = this.add.particles(0, 0, "spark", {
      speed: { min: 50, max: 140 },
      lifespan: 420,
      scale: { start: 2.2, end: 0 },
      tint: [PALETTE.neonMint, PALETTE.signGold, PALETTE.neonRed],
      blendMode: "ADD",
      emitting: false,
    });

    this.dustFx = this.add.particles(0, 0, "spark", {
      speedX: { min: -70, max: 70 },
      speedY: { min: -10, max: -90 },
      lifespan: 320,
      scale: { start: 2, end: 0 },
      tint: [PALETTE.signGold, PALETTE.neonBlue],
      alpha: { start: 0.55, end: 0 },
      emitting: false,
    });
    this.waveTrailFx = this.add.particles(0, 0, "spark", {
      speedX: { min: -42, max: 42 },
      speedY: { min: -22, max: 22 },
      lifespan: 240,
      scale: { start: 1.8, end: 0 },
      tint: [PALETTE.neonMint, PALETTE.neonBlue, PALETTE.neonRed, PALETTE.signGold],
      alpha: { start: 0.8, end: 0 },
      blendMode: "ADD",
      emitting: false,
    });
  }

  fireMusicShot() {
    const direction = this.playerFacing || 1;
    const shot = this.musicShots.get(
      this.player.x + direction * 34,
      this.player.y - 26,
      "soundwave",
    );

    if (!shot) {
      return;
    }

    shot.setActive(true);
    shot.setVisible(true);
    shot.setDepth(18);
    shot.setBlendMode(Phaser.BlendModes.ADD);
    shot.setScale(0.64, 0.82);
    shot.body.allowGravity = false;
    shot.body.setSize(60, 32, true);
    shot.setVelocity(direction * 470, 0);
    shot.setFlipX(direction < 0);
    shot.setTint(direction < 0 ? 0xff7d7d : 0x79ffe1);
    shot.setData("expireAt", this.time.now + 980);
    shot.setData("firedAt", this.time.now);
    shot.setData("pulseOffset", Phaser.Math.Between(0, 360));
    shot.setData("trailAt", this.time.now);
    shot.setData("direction", direction);
    this.playerState.shotCooldownUntil = this.time.now + 280;
    this.sparkFx.explode(14, shot.x, shot.y);
    this.waveTrailFx.explode(10, shot.x, shot.y);
  }

  updateMusicShots() {
    this.musicShots.children.each((shot) => {
      if (!shot.active) {
        return;
      }

      const age = this.time.now - (shot.getData("firedAt") ?? this.time.now);
      const pulse = Math.sin((this.time.now + (shot.getData("pulseOffset") ?? 0)) / 54);
      shot.setScale(0.64 + (pulse * 0.06), 0.82 - (pulse * 0.05));
      shot.setAlpha(Math.max(0.5, 0.9 - (age / 1400)));
      if (this.time.now >= (shot.getData("trailAt") ?? 0)) {
        shot.setData("trailAt", this.time.now + 48);
        this.waveTrailFx.explode(3, shot.x - ((shot.getData("direction") ?? 1) * 12), shot.y);
      }

      const expired = this.time.now >= (shot.getData("expireAt") ?? 0);
      const outOfBounds = shot.x < -60 || shot.x > this.currentLevelWidth + 60;
      if (expired || outOfBounds) {
        this.musicShots.killAndHide(shot);
        shot.body.stop();
      }
    });
  }

  createHud() {
    this.add.rectangle(142, 72, 224, 98, 0x15212b, 0.88)
      .setStrokeStyle(3, PALETTE.neonMint, 0.6)
      .setScrollFactor(0)
      .setDepth(100);
    this.add.rectangle(142, 72, 224, 98, PALETTE.neonBlue, 0.1)
      .setScrollFactor(0)
      .setDepth(99);

    this.hudTitle = this.add.text(36, 24, "Acai Run Recipe", {
      fontFamily: "Courier New, monospace",
      fontSize: "16px",
      color: "#fffced",
      stroke: "#000000",
      strokeThickness: 2,
    }).setScrollFactor(0).setDepth(101);

    this.hudInventory = this.add.text(36, 50, "", {
      fontFamily: "Courier New, monospace",
      fontSize: "15px",
      color: "#fef3cb",
      lineSpacing: 4,
    }).setScrollFactor(0).setDepth(101);

    this.hudStage = this.add.text(VIEW_WIDTH / 2, 18, "", {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "16px",
      color: "#fffaf0",
      stroke: "#000000",
      strokeThickness: 3,
    }).setOrigin(0.5, 0).setScrollFactor(0).setDepth(101);

    this.hudHearts = this.add.text(VIEW_WIDTH - 34, 22, "", {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "24px",
      align: "right",
      color: "#ff5e6c",
      stroke: "#000000",
      strokeThickness: 3,
    }).setOrigin(1, 0).setScrollFactor(0).setDepth(101);

    this.objectiveText = this.add.text(VIEW_WIDTH - 24, 58, "Reach the Bowl Bar", {
      fontFamily: "Courier New, monospace",
      fontSize: "14px",
      align: "right",
      color: "#fffef5",
      stroke: "#000000",
      strokeThickness: 2,
      wordWrap: { width: 240 },
    }).setOrigin(1, 0).setScrollFactor(0).setDepth(101);

    this.messageText = this.add.text(VIEW_WIDTH / 2, VIEW_HEIGHT - 42, "", {
      fontFamily: "Courier New, monospace",
      fontSize: "16px",
      color: "#fff7e5",
      stroke: "#000000",
      strokeThickness: 2,
      align: "center",
    }).setOrigin(0.5).setScrollFactor(0).setDepth(120).setAlpha(0);

    this.winOverlay = this.add.container(VIEW_WIDTH / 2, VIEW_HEIGHT / 2).setScrollFactor(0).setDepth(140).setAlpha(0).setVisible(false);
    const winBg = this.add.rectangle(0, 0, 420, 180, 0x12212c, 0.94).setStrokeStyle(3, PALETTE.signGold, 0.75);
    const winGlow = this.add.rectangle(0, 0, 434, 194, PALETTE.neonMint, 0.12);
    const winTitle = this.add.text(0, -46, "Run Cleared.", {
      fontFamily: "Courier New, monospace",
      fontSize: "28px",
      color: "#fffdf0",
      stroke: "#000000",
      strokeThickness: 3,
    }).setOrigin(0.5);
    const winBody = this.add.text(0, 22, "You cleared every district and served the final bowl.\nThe night market is yours.\n\nPress R to run it again.", {
      fontFamily: "Courier New, monospace",
      fontSize: "16px",
      align: "center",
      color: "#fef3cb",
      stroke: "#000000",
      strokeThickness: 2,
    }).setOrigin(0.5);
    this.winOverlay.add([winGlow, winBg, winTitle, winBody]);

    this.refreshHud();
  }

  showStartScreen() {
    const overlay = this.add.container(VIEW_WIDTH / 2, VIEW_HEIGHT / 2)
      .setScrollFactor(0)
      .setDepth(190);

    const backdrop = this.add.image(0, 0, "bg-menu").setDisplaySize(1080, 540).setAlpha(0.94);
    const dim = this.add.rectangle(0, 0, VIEW_WIDTH, VIEW_HEIGHT, 0x061018, 0.62);
    const glow = this.add.rectangle(0, 0, 560, 286, PALETTE.neonRed, 0.12);
    const panel = this.add.rectangle(0, 0, 520, 252, 0x0d1824, 0.94).setStrokeStyle(4, PALETTE.signGold, 0.84);
    const title = this.add.text(0, -56, "Acai Run", {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "44px",
      color: "#fffaf0",
      stroke: "#000000",
      strokeThickness: 6,
    }).setOrigin(0.5);
    const subtitle = this.add.text(0, 8, "Choose your runner.\nCollect the recipe. Blast the grumps. Clear all 3 maps.", {
      fontFamily: "Courier New, monospace",
      fontSize: "18px",
      align: "center",
      color: "#f8ebc3",
    }).setOrigin(0.5);
    const startButton = this.add.rectangle(0, 88, 230, 56, PALETTE.neonMint, 0.94).setStrokeStyle(3, 0xffffff, 0.5);
    const startLabel = this.add.text(0, 88, "Start", {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "24px",
      color: "#081018",
      stroke: "#f8fffb",
      strokeThickness: 1,
    }).setOrigin(0.5);

    overlay.add([backdrop, dim, glow, panel, title, subtitle, startButton, startLabel]);

    startButton.setInteractive({ useHandCursor: true });
    startButton.on("pointerover", () => startButton.setFillStyle(0xc7ffe1, 1));
    startButton.on("pointerout", () => startButton.setFillStyle(PALETTE.neonMint, 0.92));
    startButton.on("pointerdown", () => this.beginCharacterSelect());

    this.startOverlay = overlay;
  }

  beginCharacterSelect() {
    if (this.gameMode !== "boot") {
      return;
    }

    this.gameMode = "select";
    this.startOverlay?.destroy();
    this.startOverlay = null;
    this.startMenuMusic();
    this.showCharacterSelect();
  }

  showCharacterSelect() {
    const overlay = this.add.container(VIEW_WIDTH / 2, VIEW_HEIGHT / 2)
      .setScrollFactor(0)
      .setDepth(180);

    const backdrop = this.add.image(0, 0, "bg-menu").setDisplaySize(1080, 540).setAlpha(0.94);
    const dim = this.add.rectangle(0, 0, VIEW_WIDTH, VIEW_HEIGHT, 0x081018, 0.66);
    const panel = this.add.rectangle(0, 4, 822, 388, 0x0e1a28, 0.94).setStrokeStyle(4, PALETTE.signGold, 0.82);
    const glow = this.add.rectangle(0, 4, 844, 410, PALETTE.neonRed, 0.1);
    const title = this.add.text(0, -150, "Choose Your Runner", {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "30px",
      color: "#fffaf0",
      stroke: "#000000",
      strokeThickness: 5,
    }).setOrigin(0.5);
    const subtitle = this.add.text(0, -114, "Click a character or press 1-5. Original cast, same energy. REDRED starts here.", {
      fontFamily: "Courier New, monospace",
      fontSize: "14px",
      color: "#f6e7bf",
      align: "center",
    }).setOrigin(0.5);

    overlay.add([backdrop, dim, glow, panel, title, subtitle]);

    this.characterTextureKeys.forEach((choice, index) => {
      const x = -308 + index * 154;
      const y = 28;
      const card = this.add.container(x, y);
      const cardBg = this.add.rectangle(0, 0, 124, 196, 0x172432, 0.96).setStrokeStyle(3, 0x6a7a8d, 0.8);
      const cardGlow = this.add.rectangle(0, 0, 114, 186, PALETTE.neonBlue, 0.08);
      const sprite = this.add.sprite(0, 34, choice.key, 0).setOrigin(0.5, 1).setScale(0.25);
      const number = this.add.text(0, 70, `${index + 1}`, {
        fontFamily: "Arial Black, Arial, sans-serif",
        fontSize: "18px",
        color: "#fffaf0",
        stroke: "#000000",
        strokeThickness: 4,
      }).setOrigin(0.5);
      const label = this.add.text(0, 94, choice.label, {
        fontFamily: "Courier New, monospace",
        fontSize: "13px",
        color: "#f1f5f9",
      }).setOrigin(0.5);

      card.add([cardBg, cardGlow, sprite, number, label]);
      card.setSize(124, 196);
      card.setInteractive(new Phaser.Geom.Rectangle(-62, -98, 124, 196), Phaser.Geom.Rectangle.Contains);
      card.on("pointerover", () => cardBg.setStrokeStyle(3, PALETTE.neonMint, 1));
      card.on("pointerout", () => cardBg.setStrokeStyle(3, 0x6a7a8d, 0.8));
      card.on("pointerdown", () => this.selectCharacter(choice));
      overlay.add(card);
    });

    this.selectOverlay = overlay;

    this.input.keyboard.on("keydown-ONE", () => this.selectCharacter(this.characterTextureKeys[0]));
    this.input.keyboard.on("keydown-TWO", () => this.selectCharacter(this.characterTextureKeys[1]));
    this.input.keyboard.on("keydown-THREE", () => this.selectCharacter(this.characterTextureKeys[2]));
    this.input.keyboard.on("keydown-FOUR", () => this.selectCharacter(this.characterTextureKeys[3]));
    this.input.keyboard.on("keydown-FIVE", () => this.selectCharacter(this.characterTextureKeys[4]));
  }

  selectCharacter(choice) {
    if (this.gameMode !== "select") {
      return;
    }

    this.selectedCharacter = choice;
    this.player.setTexture(choice.key);
    this.player.setFrame(0);
    this.syncPlayerHitbox();
    this.startGameplay();
  }

  startMenuMusic() {
    if (this.menuMusic && !this.menuMusic.paused) {
      return;
    }

    if (!this.menuMusic) {
      this.menuMusic = new window.Audio("/audio/redred-instrumental.mp3");
      this.menuMusic.loop = true;
      this.menuMusic.volume = 0.55;
    }

    this.menuMusic.muted = this.isMuted;
    this.menuMusic.play().catch(() => {});
  }

  startGameplayMusic() {
    if (this.gameMusic && !this.gameMusic.paused) {
      return;
    }

    if (!this.gameMusic) {
      this.gameMusic = new window.Audio("/audio/acai-instrumental.mp3");
      this.gameMusic.loop = true;
      this.gameMusic.volume = 0.6;
    }

    this.gameMusic.muted = this.isMuted;
    this.gameMusic.play().catch(() => {});
  }

  startGameplay() {
    this.gameMode = "play";
    this.selectOverlay?.destroy();
    this.selectOverlay = null;
    this.physics.world.resume();
    if (this.menuMusic && !this.menuMusic.paused) {
      this.menuMusic.pause();
      this.menuMusic.currentTime = 0;
    }
    this.startGameplayMusic();
    this.flashMessage(`${this.currentLevel.name}. Collect ingredients, blast grumps, and serve the bowl.`, 3200, "#ffcf65");
  }

  setupInput() {
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      up: Phaser.Input.Keyboard.KeyCodes.W,
      dash: Phaser.Input.Keyboard.KeyCodes.SHIFT,
      shoot: Phaser.Input.Keyboard.KeyCodes.F,
      music: Phaser.Input.Keyboard.KeyCodes.M,
      restart: Phaser.Input.Keyboard.KeyCodes.R,
    });

    this.input.keyboard.on("keydown-M", () => {
      this.isMuted = !this.isMuted;
      if (this.menuMusic) {
        this.menuMusic.muted = this.isMuted;
      }
      if (this.gameMusic) {
        this.gameMusic.muted = this.isMuted;
      }
      this.flashMessage(this.isMuted ? "Music muted." : "Music back on.", 1200, this.isMuted ? "#ff8ea1" : "#ffcf65");
    });

    this.input.keyboard.on("keydown-R", () => {
      if (this.menuMusic) {
        this.menuMusic.pause();
        this.menuMusic.currentTime = 0;
      }
      if (this.gameMusic) {
        this.gameMusic.pause();
        this.gameMusic.currentTime = 0;
      }
      this.scene.restart();
    });

    this.input.keyboard.on("keydown-ENTER", () => {
      if (this.gameMode === "boot") {
        this.beginCharacterSelect();
      }
    });
    this.input.keyboard.on("keydown-SPACE", () => {
      if (this.gameMode === "boot") {
        this.beginCharacterSelect();
      }
    });
  }

  handleMovement(now) {
    const leftDown = this.cursors.left.isDown || this.keys.left.isDown;
    const rightDown = this.cursors.right.isDown || this.keys.right.isDown;
    const jumpDown = this.cursors.up.isDown || this.keys.up.isDown || this.cursors.space.isDown;
    const jumpPressed = Phaser.Input.Keyboard.JustDown(this.cursors.up)
      || Phaser.Input.Keyboard.JustDown(this.keys.up)
      || Phaser.Input.Keyboard.JustDown(this.cursors.space);
    const dashPressed = Phaser.Input.Keyboard.JustDown(this.keys.dash);
    const shootPressed = Phaser.Input.Keyboard.JustDown(this.keys.shoot);
    const onGround = this.player.body.blocked.down;

    let direction = 0;
    if (leftDown) {
      direction -= 1;
    }
    if (rightDown) {
      direction += 1;
    }

    if (direction !== 0) {
      this.playerFacing = direction;
    }

    if (jumpPressed) {
      this.playerState.jumpPressedAt = now;
    }

    if (dashPressed && now >= this.playerState.dashCooldownUntil && now >= this.playerState.hurtUntil) {
      this.activateDash(direction || this.playerFacing);
    }

    if (shootPressed && now >= this.playerState.shotCooldownUntil && this.gameMode === "play") {
      this.fireMusicShot();
    }

    const dashing = now < this.playerState.dashUntil;
    if (!dashing && now >= this.playerState.hurtUntil) {
      const targetSpeed = direction * 290;
      const blend = onGround ? 0.22 : 0.12;
      const current = this.player.body.velocity.x;
      this.player.setVelocityX(Phaser.Math.Linear(current, targetSpeed, blend));

      if (direction === 0 && onGround) {
        this.player.setVelocityX(Phaser.Math.Linear(current, 0, 0.28));
      }
    }

    const canUseCoyote = now - this.playerState.lastGroundedAt <= 110;
    const jumpBuffered = now - this.playerState.jumpPressedAt <= 120;
    if (jumpBuffered && (onGround || canUseCoyote) && now >= this.playerState.hurtUntil) {
      this.player.setVelocityY(-650);
      this.playerState.jumpPressedAt = -9999;
      this.playerState.lastGroundedAt = -9999;
      this.dustFx.explode(10, this.player.x, this.player.y + 26);
    }

    if (!jumpDown && this.player.body.velocity.y < -270) {
      this.player.setVelocityY(-270);
    }

    if (dashing && now >= this.playerState.nextTrailAt) {
      this.playerState.nextTrailAt = now + 28;
      const trail = this.add.image(this.player.x, this.player.y + 8, "spark")
        .setTint(0xff8ea1)
        .setScale(4.8, 3)
        .setAlpha(0.6)
        .setDepth(19);

      this.tweens.add({
        targets: trail,
        alpha: 0,
        scaleX: 1,
        scaleY: 0.4,
        duration: 180,
        onComplete: () => trail.destroy(),
      });
    }

    if (onGround && Math.abs(this.player.body.velocity.x) > 120 && now >= this.playerState.nextFootstepAt) {
      this.playerState.nextFootstepAt = now + 140;
      this.dustFx.explode(2, this.player.x, this.player.y + 26);
    }
  }

  activateDash(direction) {
    const dashDirection = direction || 1;
    this.playerState.dashUntil = this.time.now + 150;
    this.playerState.dashCooldownUntil = this.time.now + 900;
    this.playerState.nextTrailAt = this.time.now;
    this.player.body.allowGravity = false;
    this.player.setVelocity(dashDirection * 620, -30);
    this.player.setTint(0xffb1be);
  }

  endDash() {
    this.playerState.dashUntil = 0;
    this.player.body.allowGravity = true;
    this.player.clearTint();
  }

  updatePlayerPose(delta) {
    const speedX = this.player.body.velocity.x;
    const speedY = this.player.body.velocity.y;
    const onGround = this.player.body.blocked.down;
    const baseScale = this.playerBaseScale ?? 2;
    const walkKey = `${this.selectedCharacter.key}-walk`;

    this.player.setFlipX(this.playerFacing < 0);
    this.player.rotation = Phaser.Math.Clamp(speedX / 1600, -0.14, 0.14);

    if (this.time.now < this.playerState.dashUntil) {
      this.player.anims.stop();
      this.player.setFrame(3);
      this.player.setScale(baseScale * 1.15, baseScale * 0.88);
      return;
    }

    if (!onGround) {
      this.player.anims.stop();
      this.player.setFrame(3);
      this.player.setScale(baseScale * 0.95, baseScale * 1.08);
      this.player.rotation = Phaser.Math.Clamp(speedY / 1800, -0.22, 0.22);
      return;
    }

    this.player.setScale(baseScale);
    if (Math.abs(speedX) > 42) {
      this.player.play(walkKey, true);
    } else {
      this.player.anims.stop();
      this.player.setFrame(0);
    }

    if (delta > 0 && Math.abs(speedX) < 20) {
      this.player.rotation *= 0.75;
    }
  }

  updateEnemyPatrols() {
    this.enemies.children.each((enemy) => {
      if (!enemy.active) {
        return;
      }

      const leftBound = enemy.getData("leftBound");
      const rightBound = enemy.getData("rightBound");
      const speed = enemy.getData("speed");
      const hostile = enemy.getData("hostile");

      if (enemy.x <= leftBound) {
        enemy.setVelocityX(speed);
      } else if (enemy.x >= rightBound) {
        enemy.setVelocityX(-speed);
      }

      enemy.setFlipX(enemy.body.velocity.x < 0);
      if (Math.abs(enemy.body.velocity.x) > 8) {
        const animKey = hostile ? `${enemy.getData("grumpKey")}-walk` : `${enemy.getData("coolKey")}-groove`;
        enemy.play(animKey, true);
      } else {
        enemy.anims.stop();
        enemy.setFrame(hostile ? 0 : 3);
      }
    });
  }

  updateCheckpointGlow() {
    this.checkpoints.children.each((flag) => {
      if (!flag.getData("activated")) {
        return;
      }

      flag.setTint(0xffcf65);
    });
  }

  collectIngredient(_, item) {
    const kind = item.getData("kind");
    this.inventory[kind] += 1;
    this.sparkFx.explode(16, item.x, item.y);
    item.destroy();

    this.refreshHud();

    if (this.hasFullRecipe()) {
    this.flashMessage("Recipe stocked. Take it to the Bowl Bar.", 2200, "#ffcf65");
    }
  }

  reachCheckpoint(_, checkpoint) {
    if (checkpoint.getData("activated")) {
      return;
    }

    checkpoint.setData("activated", true);
    this.respawnPoint = { x: checkpoint.x, y: checkpoint.y - 80 };
    this.flashMessage("Checkpoint locked in.", 1600, "#ffcf65");
    this.sparkFx.explode(18, checkpoint.x + 12, checkpoint.y - 26);
  }

  handleMusicHitEnemy(shot, enemy) {
    if (!shot.active || !enemy.active) {
      return;
    }

    this.musicShots.killAndHide(shot);
    shot.body.stop();
    this.sparkFx.explode(16, enemy.x, enemy.y - 18);

    if (!enemy.getData("hostile")) {
      return;
    }

    enemy.setData("hostile", false);
    enemy.setTexture(enemy.getData("coolKey"));
    enemy.setFrame(3);
    this.syncEnemyHitbox(enemy);
    enemy.play(`${enemy.getData("coolKey")}-groove`, true);
    enemy.setVelocityX(enemy.body.velocity.x === 0 ? 96 : Math.sign(enemy.body.velocity.x) * 96);
    enemy.setData("speed", 96);
    this.convertedEnemies += 1;
    this.waveTrailFx.explode(10, enemy.x, enemy.y - 18);
    this.cameras.main.shake(70, 0.0012);
    this.refreshHud();
    this.flashMessage("Music hit. That grump just got cool.", 1400, "#99f6b5");
  }

  handleEnemyContact(player, enemy) {
    if (!enemy.active || this.gameWon) {
      return;
    }

    if (!enemy.getData("hostile")) {
      return;
    }

    const awayX = player.x < enemy.x ? -1 : 1;
    this.damagePlayer(awayX, -0.4, "That grump is throwing shade.");
  }

  damagePlayer(xDir, yDir, message) {
    const now = this.time.now;
    if (now < this.playerState.invulnerableUntil) {
      return;
    }

    this.playerState.health -= 1;
    this.playerState.hurtUntil = now + 260;
    this.playerState.invulnerableUntil = now + 1200;
    this.endDash();
    this.player.setVelocity(320 * xDir, 320 * yDir);
    this.player.setTint(0xff8ea1);
    this.time.delayedCall(180, () => this.player.clearTint());
    this.loseIngredients();
    this.refreshHud();
    this.flashMessage(message, 1400, "#ff8ea1");

    if (this.playerState.health <= 0) {
      this.respawnPlayer();
    }
  }

  loseIngredients() {
    Object.keys(this.inventory).forEach((key) => {
      if (this.inventory[key] > 0) {
        this.inventory[key] -= 1;
      }
    });
  }

  handleFallOut() {
    if (this.time.now < this.playerState.invulnerableUntil) {
      return;
    }

    this.playerState.health = Math.max(1, this.playerState.health - 1);
    this.loseIngredients();
    this.respawnPlayer();
    this.flashMessage("Watch the drop.", 1400, "#ff8ea1");
  }

  respawnPlayer() {
    this.playerState.health = 3;
    this.playerState.invulnerableUntil = this.time.now + 1500;
    this.player.setPosition(this.respawnPoint.x, this.respawnPoint.y);
    this.player.setVelocity(0, 0);
    this.player.body.allowGravity = true;
    this.flashMessage("Back in the run.", 1600, "#ffcf65");
    this.refreshHud();
  }

  handleStationOverlap() {
    if (this.gameWon || this.gameMode === "transition") {
      return;
    }

    if (this.hasFullRecipe()) {
      this.completeDelivery();
      return;
    }

    if (this.time.now >= this.nextStationHintAt) {
      const missing = Object.entries(this.recipe)
        .map(([key, value]) => {
          const needed = Math.max(0, value - this.inventory[key]);
          return needed > 0 ? `${needed} ${key}` : null;
        })
        .filter(Boolean)
        .join("  ");

      this.flashMessage(`Still need ${missing}.`, 1800, "#ffcf65");
      this.nextStationHintAt = this.time.now + 2200;
    }
  }

  hasFullRecipe() {
    return this.inventory.acai >= this.recipe.acai
      && this.inventory.banana >= this.recipe.banana
      && this.inventory.granola >= this.recipe.granola;
  }

  completeDelivery() {
    const { x, y } = this.currentLevel.bowl;
    this.player.setVelocity(0, 0);
    this.player.body.allowGravity = false;
    this.cameras.main.flash(500, 255, 120, 120);
    this.sparkFx.explode(48, x, y - 48);
    this.waveTrailFx.explode(18, x, y - 56);

    if (this.currentLevelIndex < LEVELS.length - 1) {
      this.gameMode = "transition";
      this.flashMessage(`${this.currentLevel.name} served. Next stop.`, 1800, "#ffcf65");
      this.time.delayedCall(520, () => {
        this.cameras.main.fadeOut(420, 12, 18, 24);
        this.time.delayedCall(440, () => {
          this.loadLevel(this.currentLevelIndex + 1);
          this.player.body.allowGravity = true;
          this.gameMode = "play";
          this.cameras.main.fadeIn(420, 12, 18, 24);
        });
      });
      return;
    }

    this.gameWon = true;
    this.flashMessage("Order up. All three districts cleared.", 2200, "#ffcf65");
    this.winOverlay.setVisible(true);
    this.tweens.add({
      targets: this.winOverlay,
      alpha: 1,
      duration: 450,
      ease: "quad.out",
    });
  }

  refreshHud() {
    const fullHeart = String.fromCharCode(0x2665);
    const emptyHeart = String.fromCharCode(0x2661);
    this.hudInventory.setText(
      `Acai  ${this.inventory.acai}/${this.recipe.acai}\n`
      + `Banana  ${this.inventory.banana}/${this.recipe.banana}\n`
      + `Granola  ${this.inventory.granola}/${this.recipe.granola}`,
    );
    this.hudHearts.setText(`${"♥".repeat(this.playerState.health)}${"♡".repeat(3 - this.playerState.health)}`);
    this.hudHearts.setText(`${fullHeart.repeat(this.playerState.health)}${emptyHeart.repeat(3 - this.playerState.health)}`);
    this.hudStage.setText(`MAP ${this.currentLevelIndex + 1}/3  ${this.currentLevel.name.toUpperCase()}`);
    this.objectiveText.setText(
      this.hasFullRecipe()
        ? "Full recipe loaded.\nTake it to the Bowl Bar at the far right."
        : "Sweep the street for acai, banana, and granola.\nThen deliver the bowl."
    );
    this.objectiveText.setText(
      this.hasFullRecipe()
        ? "Full recipe loaded.\nTake it to the Bowl Bar at the far right."
        : `Sweep the street for acai, banana, and granola.\nPress F to flip grumps cool. ${this.convertedEnemies}/5 converted.`
    );
    const totalEnemies = this.currentLevel?.enemies?.length ?? 0;
    this.objectiveText.setText(
      this.hasFullRecipe()
        ? `Map ${this.currentLevelIndex + 1}: recipe packed.\nHit the Bowl Bar and move to the next district.`
        : `Collect the recipe, ride the ledges, and press F to flip grumps cool.\n${this.convertedEnemies}/${totalEnemies} converted this map.`
    );
  }

  flashMessage(text, duration = 1800, color = "#fff7e5") {
    this.messageText.setText(text);
    this.messageText.setColor(color);
    this.messageText.setAlpha(1);
    this.tweens.killTweensOf(this.messageText);
    this.tweens.add({
      targets: this.messageText,
      alpha: 0,
      duration,
      ease: "quad.out",
    });
  }
}
