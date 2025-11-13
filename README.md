# Phaser Arcade Template

This repository provides a minimal HTML5 arcade game scaffold built with [Phaser 3](https://phaser.io/). It is designed to be cloned by tools or scripts that only need to tweak gameplay variables and simple scene logic.

## Getting started

```bash
npm install
npm run dev
```

The development server is powered by [Vite](https://vitejs.dev/). Once running, open the printed URL in your browser to see the game canvas rendered full screen.

## Customising the template

Two files are intended for customisation:

- `public/game_config.json` &mdash; Update overall game settings such as the title, background colour, sprite URLs, player speed, and the number of enemies.
- `src/main.js` &mdash; Adjust the Phaser scene logic, including how the player and enemies behave or how assets are displayed.

No other files need to be modified for typical tweaks. The scene automatically loads the values from `game_config.json` at runtime by calling `loadGameConfig()` and applies them to the background colour, sprite assets, and enemy behaviour.
