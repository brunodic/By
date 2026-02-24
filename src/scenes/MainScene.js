// Cena principal: orquestra mapa, player e UI
class MainScene extends Phaser.Scene {
  constructor() {
    super("MainScene");
    this.player = null;
    this.mapConfig = null;
  }

  create() {
    const totalWidth = MAP_WIDTH_TILES * TILE_SIZE;
    const totalHeight = MAP_HEIGHT_TILES * TILE_SIZE;
    const offsetX = (this.scale.width - totalWidth) / 2;
    const offsetY = (this.scale.height - totalHeight) / 2;

    this.mapConfig = {
      tileSize: TILE_SIZE,
      mapWidthTiles: MAP_WIDTH_TILES,
      mapHeightTiles: MAP_HEIGHT_TILES,
      mapOffsetX: offsetX,
      mapOffsetY: offsetY,
      moveSpeed: MOVE_SPEED
    };

    this._createGridBackground();
    this._createPlayer();
    this._createUI();
  }

  update(time, delta) {
    const deltaSeconds = delta / 1000;
    if (this.player) {
      this.player.update(deltaSeconds);
    }
  }

  _createGridBackground() {
    const totalWidth = this.mapConfig.mapWidthTiles * this.mapConfig.tileSize;
    const totalHeight = this.mapConfig.mapHeightTiles * this.mapConfig.tileSize;
    const offsetX = this.mapConfig.mapOffsetX;
    const offsetY = this.mapConfig.mapOffsetY;

    const graphics = this.add.graphics();
    graphics.lineStyle(1, 0x333344, 1);

    for (let x = 0; x <= this.mapConfig.mapWidthTiles; x++) {
      const px = offsetX + x * this.mapConfig.tileSize;
      graphics.lineBetween(px, offsetY, px, offsetY + totalHeight);
    }

    for (let y = 0; y <= this.mapConfig.mapHeightTiles; y++) {
      const py = offsetY + y * this.mapConfig.tileSize;
      graphics.lineBetween(offsetX, py, offsetX + totalWidth, py);
    }
  }

  _createPlayer() {
    this.player = new Player(this, this.mapConfig);
  }

  _createUI() {
    this.add.text(
      16,
      16,
      "Use WASD para mover\nMovimento em grid com transição suave",
      {
        fontSize: "16px",
        fill: "#ffffff"
      }
    );
  }
}

