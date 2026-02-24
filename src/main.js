const config = {
  type: Phaser.AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  parent: "game-container",
  backgroundColor: "#202030",
  pixelArt: true,
  roundPixels: true,
  physics: {
    default: "arcade",
    arcade: {
      debug: false
    }
  },
  scene: [MainScene]
};

window.addEventListener("load", () => {
  // eslint-disable-next-line no-new
  new Phaser.Game(config);
});

