import Phaser from "phaser";
import "./style.css";

import { RedRedAcaiScene } from "./scenes/RedRedAcaiScene.js";

function ensureRuntimeOverlay() {
  let overlay = document.getElementById("runtime-error");

  if (!overlay) {
    overlay = document.createElement("pre");
    overlay.id = "runtime-error";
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
    overlay.style.display = "none";
    document.body.appendChild(overlay);
  }

  return overlay;
}

function reportRuntimeError(message) {
  const overlay = ensureRuntimeOverlay();
  overlay.textContent = `Runtime error\n${message}`;
  overlay.style.display = "block";
  console.error(message);
}

window.addEventListener("error", (event) => {
  reportRuntimeError(event.error?.stack || event.message || "Unknown error");
});

window.addEventListener("unhandledrejection", (event) => {
  const reason = event.reason;
  reportRuntimeError(reason?.stack || String(reason));
});

const config = {
  type: Phaser.AUTO,
  parent: "game",
  width: 960,
  height: 540,
  backgroundColor: "#101319",
  pixelArt: true,
  antialias: false,
  physics: {
    default: "arcade",
    arcade: {
      fps: 120,
      fixedStep: true,
      gravity: { y: 1300 },
      overlapBias: 24,
      debug: false,
    },
  },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 960,
    height: 540,
  },
  render: {
    pixelArt: true,
    antialias: false,
    roundPixels: true,
  },
  scene: [RedRedAcaiScene],
};

try {
  new Phaser.Game(config);
} catch (error) {
  reportRuntimeError(error?.stack || String(error));
}
