// Entidade Player: compõe GridMover + KeyboardInput
class Player extends Phaser.GameObjects.Rectangle {
  constructor(scene, mapConfig) {
    const startGridX = Math.floor(mapConfig.mapWidthTiles / 2);
    const startGridY = Math.floor(mapConfig.mapHeightTiles / 2);

    const startPixelX =
      mapConfig.mapOffsetX + startGridX * mapConfig.tileSize + mapConfig.tileSize / 2;
    const startPixelY =
      mapConfig.mapOffsetY + startGridY * mapConfig.tileSize + mapConfig.tileSize / 2;

    super(
      scene,
      startPixelX,
      startPixelY,
      mapConfig.tileSize * 0.8,
      mapConfig.tileSize * 0.8,
      0x00ff88
    );

    scene.add.existing(this);

    this.input = new KeyboardInput(scene);
    this.mover = new GridMover(scene, this, {
      tileSize: mapConfig.tileSize,
      mapWidthTiles: mapConfig.mapWidthTiles,
      mapHeightTiles: mapConfig.mapHeightTiles,
      mapOffsetX: mapConfig.mapOffsetX,
      mapOffsetY: mapConfig.mapOffsetY,
      moveSpeed: mapConfig.moveSpeed
    });

    this.mover.setGridPosition(startGridX, startGridY);
  }

  update(deltaSeconds) {
    const dir = this.input.getDirection();
    this.mover.tryMove(dir.x, dir.y);
    this.mover.update(deltaSeconds);
  }
}

