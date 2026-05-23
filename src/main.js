import Phaser from "phaser";
import "./style.css";

import { RedRedAcaiScene } from "./scenes/RedRedAcaiScene.js";

const config = {
  type: Phaser.AUTO,
  parent: "game",
  width: 1280,
  height: 720,
  backgroundColor: "#14070d",
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 1300 },
      debug: false,
    },
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [RedRedAcaiScene],
};

new Phaser.Game(config);
