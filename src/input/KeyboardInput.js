// Single Responsibility: lidar apenas com leitura de input de teclado
class KeyboardInput {
  constructor(scene) {
    this.keys = scene.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      right: Phaser.Input.Keyboard.KeyCodes.D
    });
  }

  getDirection() {
    let x = 0;
    let y = 0;

    if (this.keys.left.isDown) {
      x = -1;
    } else if (this.keys.right.isDown) {
      x = 1;
    } else if (this.keys.up.isDown) {
      y = -1;
    } else if (this.keys.down.isDown) {
      y = 1;
    }

    return { x, y };
  }
}

