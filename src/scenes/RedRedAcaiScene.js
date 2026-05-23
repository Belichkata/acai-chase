import Phaser from "phaser";

import { StreetBeat } from "../audio/StreetBeat.js";

const WORLD_WIDTH = 6200;
const WORLD_HEIGHT = 720;
const GROUND_Y = 676;
const RECIPE = {
  acai: 7,
  banana: 4,
  granola: 3,
};

const PLATFORM_LAYOUT = [
  [480, 560, 230, 30],
  [830, 486, 190, 28],
  [1090, 416, 160, 28],
  [1450, 532, 250, 28],
  [1780, 456, 180, 28],
  [2060, 386, 180, 28],
  [2360, 322, 220, 28],
  [2700, 424, 240, 28],
  [3010, 518, 180, 28],
  [3320, 448, 150, 28],
  [3610, 376, 220, 28],
  [3920, 454, 220, 28],
  [4200, 544, 200, 28],
  [4540, 470, 200, 28],
  [4880, 388, 220, 28],
  [5230, 310, 240, 28],
  [5580, 422, 280, 28],
];

const ITEM_LAYOUT = [
  ["acai", 430, 510],
  ["acai", 760, 438],
  ["acai", 1040, 372],
  ["acai", 1410, 486],
  ["acai", 2010, 340],
  ["acai", 2320, 276],
  ["acai", 3580, 330],
  ["acai", 4880, 342],
  ["acai", 5520, 374],
  ["banana", 520, 510],
  ["banana", 1130, 372],
  ["banana", 1780, 410],
  ["banana", 2710, 378],
  ["banana", 4580, 424],
  ["banana", 5230, 264],
  ["granola", 860, 438],
  ["granola", 1490, 486],
  ["granola", 2380, 276],
  ["granola", 3320, 400],
  ["granola", 3920, 408],
  ["granola", 5580, 374],
];

const ENEMY_LAYOUT = [
  [720, 620, 600, 840],
  [1580, 620, 1460, 1720],
  [2400, 270, 2280, 2460],
  [3360, 398, 3250, 3380],
  [4700, 620, 4520, 4900],
];

const CHECKPOINT_LAYOUT = [
  [2180, 610],
  [4410, 610],
];

export class RedRedAcaiScene extends Phaser.Scene {
  constructor() {
    super("RedRedAcaiScene");
  }

  create() {
    this.recipe = { ...RECIPE };
    this.inventory = {
      acai: 0,
      banana: 0,
      granola: 0,
    };
    this.gameWon = false;
    this.nextStationHintAt = 0;
    this.respawnPoint = { x: 120, y: 560 };
    this.playerFacing = 1;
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
    };
    this.music = new StreetBeat();

    this.createTextures();
    this.createBackground();
    this.createPlatforms();
    this.createStreetDressings();
    this.createIngredients();
    this.createCheckpoints();
    this.createBowlStation();
    this.createEnemies();
    this.createPlayer();
    this.createFx();
    this.createHud();
    this.setupInput();

    this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT + 200);
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08, -120, 40);
    this.cameras.main.setDeadzone(240, 120);
    this.cameras.main.fadeIn(700, 8, 0, 10);

    this.flashMessage("Collect the full acai recipe, then bring it to the bowl bar.", 4200, "#ffcf65");

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.music.destroy();
    });
  }

  update(_, delta) {
    if (this.gameWon) {
      return;
    }

    const now = this.time.now;
    this.updateEnemyPatrols();
    this.handleMovement(now);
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

  createTextures() {
    const g = this.add.graphics();

    g.fillStyle(0x5b1827, 1);
    g.fillRoundedRect(0, 0, 128, 32, 10);
    g.fillStyle(0x8f2639, 1);
    g.fillRect(0, 0, 128, 8);
    g.fillStyle(0x2b0913, 1);
    g.fillRect(0, 24, 128, 8);
    g.lineStyle(2, 0xffb4a8, 0.25);
    g.strokeRoundedRect(1, 1, 126, 30, 10);
    g.generateTexture("platform", 128, 32);
    g.clear();

    g.fillStyle(0x1b1218, 1);
    g.fillRoundedRect(0, 0, 48, 64, 16);
    g.fillStyle(0xf6d6c4, 1);
    g.fillCircle(24, 14, 9);
    g.fillStyle(0x0e0e12, 1);
    g.fillRect(14, 8, 20, 6);
    g.fillStyle(0xff5460, 1);
    g.fillRoundedRect(10, 20, 28, 22, 8);
    g.fillStyle(0x7f2b6d, 1);
    g.fillRoundedRect(28, 22, 12, 16, 5);
    g.fillStyle(0xffd0a4, 1);
    g.fillRect(16, 42, 7, 12);
    g.fillRect(25, 42, 7, 12);
    g.fillStyle(0xfff3ee, 1);
    g.fillRect(14, 54, 9, 5);
    g.fillRect(25, 54, 9, 5);
    g.fillStyle(0xc1172c, 1);
    g.fillRect(13, 11, 22, 4);
    g.generateTexture("player", 48, 64);
    g.clear();

    g.fillStyle(0xff4657, 1);
    g.fillRoundedRect(3, 7, 38, 22, 10);
    g.fillStyle(0x1b1826, 1);
    g.fillRoundedRect(8, 12, 28, 10, 4);
    g.fillStyle(0xffcf65, 1);
    g.fillCircle(12, 34, 5);
    g.fillCircle(32, 34, 5);
    g.fillStyle(0x3f1c2e, 1);
    g.fillRect(10, 30, 24, 5);
    g.generateTexture("bot", 44, 40);
    g.clear();

    g.fillStyle(0x4d163f, 1);
    g.fillCircle(9, 14, 6);
    g.fillCircle(17, 9, 6);
    g.fillCircle(25, 14, 6);
    g.fillCircle(18, 19, 7);
    g.fillStyle(0x8fd45b, 1);
    g.fillTriangle(16, 6, 21, 0, 25, 7);
    g.generateTexture("acai", 34, 28);
    g.clear();

    g.lineStyle(7, 0xffd34d, 1);
    g.beginPath();
    g.moveTo(6, 18);
    g.quadraticCurveTo(16, 3, 26, 18);
    g.strokePath();
    g.lineStyle(3, 0xfff1b3, 1);
    g.beginPath();
    g.moveTo(8, 18);
    g.quadraticCurveTo(16, 8, 24, 18);
    g.strokePath();
    g.generateTexture("banana", 32, 24);
    g.clear();

    g.fillStyle(0xe4c28b, 1);
    g.fillRoundedRect(4, 3, 22, 22, 6);
    g.fillStyle(0xb97842, 1);
    g.fillRoundedRect(8, 8, 14, 10, 4);
    g.fillStyle(0x6a3d1a, 1);
    g.fillCircle(11, 13, 1.5);
    g.fillCircle(16, 11, 1.5);
    g.fillCircle(18, 15, 1.5);
    g.generateTexture("granola", 30, 28);
    g.clear();

    g.fillStyle(0xffcf65, 1);
    g.fillRect(11, 2, 5, 66);
    g.fillStyle(0xff4d57, 1);
    g.fillTriangle(16, 8, 40, 18, 16, 28);
    g.fillStyle(0x101214, 1);
    g.fillRect(0, 68, 26, 4);
    g.generateTexture("checkpoint", 42, 72);
    g.clear();

    g.fillStyle(0xffffff, 1);
    g.fillCircle(3, 3, 3);
    g.generateTexture("spark", 6, 6);
    g.clear();

    g.fillStyle(0xffffff, 0.85);
    g.fillEllipse(80, 30, 120, 40);
    g.fillEllipse(40, 40, 80, 34);
    g.fillEllipse(120, 42, 72, 28);
    g.generateTexture("cloud", 160, 80);
    g.destroy();
  }

  createBackground() {
    this.add.rectangle(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, WORLD_WIDTH, WORLD_HEIGHT, 0x16060c);
    this.add.rectangle(WORLD_WIDTH / 2, 170, WORLD_WIDTH, 340, 0x2a0913).setAlpha(0.72);
    this.add.circle(240, 120, 64, 0xff4550, 0.9).setScrollFactor(0.08);
    this.add.circle(260, 110, 18, 0xffd88f, 0.35).setScrollFactor(0.08);

    for (let i = 0; i < 8; i += 1) {
      this.add.image(240 + i * 700, 150 + (i % 2) * 24, "cloud")
        .setScrollFactor(0.12 + i * 0.01)
        .setAlpha(0.07 + (i % 3) * 0.02)
        .setTint(i % 2 === 0 ? 0xff7484 : 0xffd3ae);
    }

    this.createBuildingLayer(0.16, 430, 0x220812, 180, 300, 0.18);
    this.createBuildingLayer(0.3, 480, 0x34101b, 120, 240, 0.26);
    this.createBuildingLayer(0.45, 544, 0x43141e, 100, 180, 0.36);

    const roadGlow = this.add.rectangle(WORLD_WIDTH / 2, 646, WORLD_WIDTH, 160, 0xb11427, 0.08);
    roadGlow.setScrollFactor(0.9);
  }

  createBuildingLayer(scrollFactor, baseY, color, minWidth, maxWidth, windowAlpha) {
    let x = -80;
    while (x < WORLD_WIDTH + 160) {
      const width = Phaser.Math.Between(minWidth, maxWidth);
      const height = Phaser.Math.Between(120, 280);
      const building = this.add.rectangle(x + width / 2, baseY - height / 2, width, height, color);
      building.setOrigin(0.5, 0.5).setScrollFactor(scrollFactor);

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
            Math.random() > 0.5 ? 0xffcf65 : 0xff8696,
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

  createPlatforms() {
    this.platforms = this.physics.add.staticGroup();

    for (let x = 128; x < WORLD_WIDTH; x += 256) {
      this.createPlatform(x, GROUND_Y, 256, 92, 0x521624);
    }

    PLATFORM_LAYOUT.forEach(([x, y, width, height]) => {
      this.createPlatform(x, y, width, height, y < 400 ? 0x7a2539 : 0x5f1b2c);
    });
  }

  createPlatform(x, y, width, height, tint) {
    const platform = this.platforms.create(x, y, "platform");
    platform.setDisplaySize(width, height);
    platform.refreshBody();
    platform.setTint(tint);
    platform.setDepth(8);
    return platform;
  }

  createStreetDressings() {
    const signs = [
      [600, 398, "RED", 0xff4d57],
      [1260, 340, "BOWL", 0xffcf65],
      [2880, 358, "ACAI", 0xff91b5],
      [3710, 308, "FRESH", 0xffcf65],
      [5140, 240, "LATE", 0xff8ea1],
    ];

    signs.forEach(([x, y, label, color]) => {
      this.createNeonSign(x, y, label, color);
    });

    for (let x = 220; x < WORLD_WIDTH; x += 460) {
      this.createLampPost(x, GROUND_Y - 100);
    }

    this.createStreetVendor(880, 610, "BANANA");
    this.createStreetVendor(3060, 610, "GRANOLA");
    this.createStreetVendor(4620, 610, "ACAI");
  }

  createNeonSign(x, y, text, color) {
    const bg = this.add.rectangle(0, 0, 126, 54, 0x190910, 0.85).setStrokeStyle(2, color, 0.75);
    const glow = this.add.rectangle(0, 0, 134, 62, color, 0.16);
    const label = this.add.text(0, 1, text, {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "22px",
      color: "#fff5ef",
      stroke: "#000000",
      strokeThickness: 4,
    }).setOrigin(0.5);

    const sign = this.add.container(x, y, [glow, bg, label]).setDepth(5);
    this.tweens.add({
      targets: [glow, label],
      alpha: { from: 0.9, to: 0.55 },
      duration: Phaser.Math.Between(600, 1400),
      yoyo: true,
      repeat: -1,
      hold: Phaser.Math.Between(40, 100),
    });
  }

  createLampPost(x, y) {
    this.add.rectangle(x, y + 56, 8, 112, 0x28161f).setDepth(4);
    this.add.rectangle(x, y - 2, 44, 8, 0x28161f).setDepth(4);
    const lamp = this.add.circle(x + 18, y + 10, 10, 0xffcf65, 0.8).setDepth(4);
    const halo = this.add.circle(x + 18, y + 10, 24, 0xffcf65, 0.12).setDepth(3);

    this.tweens.add({
      targets: [lamp, halo],
      alpha: { from: 0.85, to: 0.5 },
      duration: 850,
      yoyo: true,
      repeat: -1,
    });
  }

  createStreetVendor(x, y, label) {
    const canopy = this.add.rectangle(x, y - 58, 140, 18, 0xff4d57).setDepth(4);
    this.add.rectangle(x, y - 24, 132, 42, 0x2a0c15).setDepth(4).setStrokeStyle(2, 0xffcf65, 0.4);
    this.add.rectangle(x - 54, y + 10, 10, 52, 0x241117).setDepth(3);
    this.add.rectangle(x + 54, y + 10, 10, 52, 0x241117).setDepth(3);
    this.add.text(x, y - 28, label, {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "18px",
      color: "#fff0db",
      stroke: "#000000",
      strokeThickness: 4,
    }).setOrigin(0.5).setDepth(5);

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

    ITEM_LAYOUT.forEach(([kind, x, y], index) => {
      const item = this.collectibles[kind].create(x, y, kind);
      item.setDepth(12);
      item.setData("kind", kind);
      item.setScale(kind === "acai" ? 1.05 : 1);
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

    CHECKPOINT_LAYOUT.forEach(([x, y]) => {
      const flag = this.checkpoints.create(x, y, "checkpoint");
      flag.setDepth(9);
      flag.setData("activated", false);
    });
  }

  createBowlStation() {
    const x = 5860;
    const y = 590;
    const glow = this.add.circle(x, y - 130, 90, 0xff4d57, 0.1).setDepth(2);
    const counter = this.add.rectangle(x, y - 10, 240, 96, 0x1b0d14).setDepth(8).setStrokeStyle(3, 0xffcf65, 0.5);
    const awning = this.add.rectangle(x, y - 94, 246, 22, 0xff4d57).setDepth(8);
    const bowl = this.add.arc(x, y - 44, 48, 0, 180, false, 0xe7d1bf).setDepth(9);
    bowl.setStrokeStyle(4, 0xffffff, 0.25);
    this.add.circle(x - 16, y - 58, 12, 0x7f2b6d).setDepth(9);
    this.add.circle(x + 2, y - 64, 13, 0x8f326a).setDepth(9);
    this.add.circle(x + 18, y - 56, 10, 0xffd34d).setDepth(9);
    this.add.text(x, y - 96, "BOWL BAR", {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "24px",
      color: "#fff5ef",
      stroke: "#000000",
      strokeThickness: 6,
    }).setOrigin(0.5).setDepth(10);

    const recipeText = `Need ${this.recipe.acai} acai  ${this.recipe.banana} banana  ${this.recipe.granola} granola`;
    this.add.text(x, y + 16, recipeText, {
      fontFamily: "Trebuchet MS, sans-serif",
      fontSize: "17px",
      color: "#ffdca6",
    }).setOrigin(0.5).setDepth(10);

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

    ENEMY_LAYOUT.forEach(([x, y, leftBound, rightBound]) => {
      const enemy = this.enemies.create(x, y, "bot");
      enemy.setDepth(11);
      enemy.setBounce(0);
      enemy.setCollideWorldBounds(true);
      enemy.body.setSize(34, 30, true);
      enemy.setData("leftBound", leftBound);
      enemy.setData("rightBound", rightBound);
      enemy.setData("speed", 80);
      enemy.setVelocityX(80);
    });
  }

  createPlayer() {
    this.player = this.physics.add.sprite(this.respawnPoint.x, this.respawnPoint.y, "player");
    this.player.setDepth(20);
    this.player.setCollideWorldBounds(true);
    this.player.setMaxVelocity(700, 1600);
    this.player.body.setSize(26, 56, true);
    this.player.body.setOffset(11, 8);

    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.enemies, this.platforms);
    this.physics.add.overlap(this.player, this.stationZone, this.handleStationOverlap, null, this);
    this.physics.add.overlap(this.player, this.checkpoints, this.reachCheckpoint, null, this);
    this.physics.add.collider(this.player, this.enemies, this.handleEnemyContact, null, this);

    Object.values(this.collectibles).forEach((group) => {
      this.physics.add.overlap(this.player, group, this.collectIngredient, null, this);
    });
  }

  createFx() {
    this.sparkFx = this.add.particles(0, 0, "spark", {
      speed: { min: 60, max: 180 },
      lifespan: 500,
      scale: { start: 1.4, end: 0 },
      blendMode: "ADD",
      emitting: false,
    });

    this.dustFx = this.add.particles(0, 0, "spark", {
      speedX: { min: -70, max: 70 },
      speedY: { min: -10, max: -90 },
      lifespan: 320,
      scale: { start: 1.2, end: 0 },
      tint: [0xffcf65, 0xff8ea1],
      alpha: { start: 0.55, end: 0 },
      emitting: false,
    });
  }

  createHud() {
    const panel = this.add.rectangle(170, 88, 286, 120, 0x15080f, 0.78)
      .setStrokeStyle(2, 0xff5f6b, 0.45)
      .setScrollFactor(0)
      .setDepth(100);
    const sideGlow = this.add.rectangle(170, 88, 286, 120, 0xff4d57, 0.08)
      .setScrollFactor(0)
      .setDepth(99);

    this.hudTitle = this.add.text(50, 36, "Acai Bowl Recipe", {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "22px",
      color: "#fff6f1",
      stroke: "#000000",
      strokeThickness: 4,
    }).setScrollFactor(0).setDepth(101);

    this.hudInventory = this.add.text(50, 72, "", {
      fontFamily: "Trebuchet MS, sans-serif",
      fontSize: "20px",
      color: "#ffdca6",
      lineSpacing: 6,
    }).setScrollFactor(0).setDepth(101);

    this.hudHealth = this.add.text(50, 152, "", {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "18px",
      color: "#ff9eaa",
    }).setScrollFactor(0).setDepth(101);

    this.objectiveText = this.add.text(1228, 34, "Reach the Bowl Bar", {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "20px",
      align: "right",
      color: "#fff5ef",
      stroke: "#000000",
      strokeThickness: 4,
      wordWrap: { width: 340 },
    }).setOrigin(1, 0).setScrollFactor(0).setDepth(101);

    this.messageText = this.add.text(640, 658, "", {
      fontFamily: "Trebuchet MS, sans-serif",
      fontSize: "24px",
      color: "#fff7e5",
      stroke: "#000000",
      strokeThickness: 5,
      align: "center",
    }).setOrigin(0.5).setScrollFactor(0).setDepth(120).setAlpha(0);

    this.winOverlay = this.add.container(640, 360).setScrollFactor(0).setDepth(140).setAlpha(0).setVisible(false);
    const winBg = this.add.rectangle(0, 0, 520, 250, 0x0f0710, 0.92).setStrokeStyle(3, 0xffcf65, 0.6);
    const winGlow = this.add.rectangle(0, 0, 532, 262, 0xff4d57, 0.12);
    const winTitle = this.add.text(0, -46, "Bowl Served.", {
      fontFamily: "Arial Black, Arial, sans-serif",
      fontSize: "42px",
      color: "#fff5ef",
      stroke: "#000000",
      strokeThickness: 6,
    }).setOrigin(0.5);
    const winBody = this.add.text(0, 22, "You collected the full recipe and delivered it\nthrough the night market.\n\nPress R to run it again.", {
      fontFamily: "Trebuchet MS, sans-serif",
      fontSize: "24px",
      align: "center",
      color: "#ffdca6",
      stroke: "#000000",
      strokeThickness: 4,
    }).setOrigin(0.5);
    this.winOverlay.add([winGlow, winBg, winTitle, winBody]);

    this.refreshHud();
  }

  setupInput() {
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys({
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
      up: Phaser.Input.Keyboard.KeyCodes.W,
      dash: Phaser.Input.Keyboard.KeyCodes.SHIFT,
      music: Phaser.Input.Keyboard.KeyCodes.M,
      restart: Phaser.Input.Keyboard.KeyCodes.R,
    });

    this.input.keyboard.once("keydown", () => this.music.ensureStarted());
    this.input.once("pointerdown", () => this.music.ensureStarted());

    this.input.keyboard.on("keydown-M", () => {
      const muted = this.music.toggleMuted();
      this.flashMessage(muted ? "Music muted." : "Music back on.", 1200, muted ? "#ff8ea1" : "#ffcf65");
    });

    this.input.keyboard.on("keydown-R", () => {
      this.music.destroy();
      this.scene.restart();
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
      this.music.ensureStarted();
    }

    if (dashPressed) {
      this.music.ensureStarted();
    }

    if (dashPressed && now >= this.playerState.dashCooldownUntil && now >= this.playerState.hurtUntil) {
      this.activateDash(direction || this.playerFacing);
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
      this.player.setVelocityY(-620);
      this.playerState.jumpPressedAt = -9999;
      this.playerState.lastGroundedAt = -9999;
      this.dustFx.explode(10, this.player.x, this.player.y + 26);
    }

    if (!jumpDown && this.player.body.velocity.y < -240) {
      this.player.setVelocityY(-240);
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
    const stride = Math.sin(this.time.now / 85) * 0.04;

    this.player.setFlipX(this.playerFacing < 0);
    this.player.rotation = Phaser.Math.Clamp(speedX / 1600, -0.14, 0.14);

    if (this.time.now < this.playerState.dashUntil) {
      this.player.setScale(1.15, 0.88);
      return;
    }

    if (!onGround) {
      this.player.setScale(0.95, 1.08);
      this.player.rotation = Phaser.Math.Clamp(speedY / 1800, -0.22, 0.22);
      return;
    }

    const runSquash = Phaser.Math.Clamp(Math.abs(speedX) / 700, 0, 0.08);
    this.player.setScale(1.02 + runSquash, 0.98 - runSquash / 2 + stride);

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

      if (enemy.x <= leftBound) {
        enemy.setVelocityX(speed);
      } else if (enemy.x >= rightBound) {
        enemy.setVelocityX(-speed);
      }

      enemy.setFlipX(enemy.body.velocity.x < 0);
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

  handleEnemyContact(player, enemy) {
    if (!enemy.active || this.gameWon) {
      return;
    }

    const dashing = this.time.now < this.playerState.dashUntil;
    const landedOnTop = player.body.velocity.y > 120 && player.y < enemy.y - 8;

    if (dashing || landedOnTop) {
      this.sparkFx.explode(16, enemy.x, enemy.y);
      enemy.destroy();
      player.setVelocityY(-480);
      return;
    }

    const awayX = player.x < enemy.x ? -1 : 1;
    this.damagePlayer(awayX, -0.4, "That blender bot bites.");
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
    if (this.gameWon) {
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
    this.gameWon = true;
    this.player.setVelocity(0, 0);
    this.player.body.allowGravity = false;
    this.cameras.main.flash(500, 255, 120, 120);
    this.sparkFx.explode(48, 5860, 540);
    this.flashMessage("Order up.", 1800, "#ffcf65");
    this.winOverlay.setVisible(true);
    this.tweens.add({
      targets: this.winOverlay,
      alpha: 1,
      duration: 450,
      ease: "quad.out",
    });
  }

  refreshHud() {
    this.hudInventory.setText(
      `Acai  ${this.inventory.acai}/${this.recipe.acai}\n`
      + `Banana  ${this.inventory.banana}/${this.recipe.banana}\n`
      + `Granola  ${this.inventory.granola}/${this.recipe.granola}`,
    );
    this.hudHealth.setText(`Hearts  ${"♥".repeat(this.playerState.health)}${"·".repeat(3 - this.playerState.health)}`);
    this.objectiveText.setText(
      this.hasFullRecipe()
        ? "Full recipe loaded.\nTake it to the Bowl Bar at the far right."
        : "Sweep the street for acai, banana, and granola.\nThen deliver the bowl."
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
