// Single Responsibility: controlar movimento em grid e interpolação suave
class GridMover {
  constructor(scene, gameObject, options) {
    this.scene = scene;
    this.gameObject = gameObject;

    this.tileSize = options.tileSize;
    this.mapWidthTiles = options.mapWidthTiles;
    this.mapHeightTiles = options.mapHeightTiles;
    this.mapOffsetX = options.mapOffsetX;
    this.mapOffsetY = options.mapOffsetY;
    this.moveSpeed = options.moveSpeed;

    this.gridX = 0;
    this.gridY = 0;
    this.targetX = 0;
    this.targetY = 0;
    this.isMoving = false;
  }

  setGridPosition(gridX, gridY) {
    this.gridX = gridX;
    this.gridY = gridY;
    this.targetX = this._gridToPixelX(gridX);
    this.targetY = this._gridToPixelY(gridY);
    this.gameObject.x = this.targetX;
    this.gameObject.y = this.targetY;
    this.isMoving = false;
  }

  tryMove(dirX, dirY) {
    if (this.isMoving || (dirX === 0 && dirY === 0)) {
      return;
    }

    const newGridX = this.gridX + dirX;
    const newGridY = this.gridY + dirY;

    if (!this._isInsideMap(newGridX, newGridY)) {
      return;
    }

    this.gridX = newGridX;
    this.gridY = newGridY;
    this.targetX = this._gridToPixelX(this.gridX);
    this.targetY = this._gridToPixelY(this.gridY);
    this.isMoving = true;
  }

  update(deltaSeconds) {
    if (!this.isMoving) {
      return;
    }

    const dx = this.targetX - this.gameObject.x;
    const dy = this.targetY - this.gameObject.y;
    const distance = Math.hypot(dx, dy);

    if (distance < 1) {
      this.gameObject.x = this.targetX;
      this.gameObject.y = this.targetY;
      this.isMoving = false;
      return;
    }

    const step = this.moveSpeed * deltaSeconds;
    if (step >= distance) {
      this.gameObject.x = this.targetX;
      this.gameObject.y = this.targetY;
      this.isMoving = false;
    } else {
      const nx = dx / distance;
      const ny = dy / distance;
      this.gameObject.x += nx * step;
      this.gameObject.y += ny * step;
    }
  }

  _gridToPixelX(gridX) {
    return this.mapOffsetX + gridX * this.tileSize + this.tileSize / 2;
  }

  _gridToPixelY(gridY) {
    return this.mapOffsetY + gridY * this.tileSize + this.tileSize / 2;
  }

  _isInsideMap(gridX, gridY) {
    return (
      gridX >= 0 &&
      gridX < this.mapWidthTiles &&
      gridY >= 0 &&
      gridY < this.mapHeightTiles
    );
  }
}

