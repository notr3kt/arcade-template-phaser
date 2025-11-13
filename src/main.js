import Phaser from 'phaser';
import { loadGameConfig } from './configLoader';

class ArcadeScene extends Phaser.Scene {
  constructor() {
    super('ArcadeScene');
    this.gameConfig = null;
    this.player = null;
    this.playerSpeed = 0;
    this.enemySpeed = 0;
    this.enemies = null;
    this.cursors = null;
    this.statusText = null;
    this.background = null;
  }

  create() {
    const { width, height } = this.scale;
    this.statusText = this.add
      .text(width / 2, height / 2, 'Loading game configuration...', {
        color: '#ffffff',
        fontSize: '24px',
      })
      .setOrigin(0.5);

    loadGameConfig()
      .then((config) => {
        this.gameConfig = config;
        this.playerSpeed = config.playerSpeed ?? 200;
        this.enemySpeed = config.enemySpeed ?? 50;

        if (config.title) {
          document.title = config.title;
        }

        this.cameras.main.setBackgroundColor(config.backgroundColor || '#000000');

        this.load.image('player', config.spritePaths.player);
        this.load.image('enemy', config.spritePaths.enemy);
        this.load.image('background', config.spritePaths.background);

        this.load.once(Phaser.Loader.Events.COMPLETE, () => {
          this.statusText?.destroy();
          this.initializeScene();
        });

        this.load.start();
      })
      .catch((error) => {
        console.error(error);
        this.statusText?.setText('Failed to load configuration');
      });
  }

  initializeScene() {
    const { width, height } = this.scale;

    this.background = this.add.image(width / 2, height / 2, 'background');
    this.background.setDisplaySize(width, height);
    this.background.setDepth(-1);
    this.background.setScrollFactor(0);

    this.player = this.physics.add.sprite(width / 2, height - height * 0.2, 'player');
    this.player.setCollideWorldBounds(true);

    const enemyCount = Math.max(0, Math.floor(this.gameConfig.enemyCount ?? 0));
    this.enemies = this.physics.add.group();

    for (let i = 0; i < enemyCount; i += 1) {
      const enemy = this.physics.add.sprite(
        Phaser.Math.Between(50, width - 50),
        Phaser.Math.Between(50, height / 2),
        'enemy'
      );
      enemy.setVelocityX((i % 2 === 0 ? 1 : -1) * this.enemySpeed);
      enemy.setCollideWorldBounds(true);
      enemy.setBounce(1, 0);
      this.enemies.add(enemy);
    }

    this.cursors = this.input.keyboard.createCursorKeys();

    this.scale.on('resize', this.handleResize, this);
  }

  handleResize(gameSize) {
    const width = gameSize.width;
    const height = gameSize.height;

    if (this.background) {
      this.background.setPosition(width / 2, height / 2);
      this.background.setDisplaySize(width, height);
    }

    if (this.player) {
      this.player.setPosition(width / 2, height - height * 0.2);
    }

    if (this.gameConfig) {
      this.cameras.main.setBackgroundColor(this.gameConfig.backgroundColor || '#000000');
    }
  }

  update() {
    if (!this.player || !this.cursors) {
      return;
    }

    this.player.setVelocity(0);

    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-this.playerSpeed);
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(this.playerSpeed);
    }

    if (this.cursors.up.isDown) {
      this.player.setVelocityY(-this.playerSpeed);
    } else if (this.cursors.down.isDown) {
      this.player.setVelocityY(this.playerSpeed);
    }
  }
}

function startGame() {
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#000000',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { y: 0 },
      },
    },
    scene: ArcadeScene,
  });

  window.addEventListener('resize', () => {
    game.scale.resize(window.innerWidth, window.innerHeight);
  });
}

startGame();
