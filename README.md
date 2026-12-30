# Anito Galaxy

A 3D space-exploration game built from scratch with **Three.js + JavaScript**. No Unity or game-engine installation is needed.

## Play
After GitHub Pages is enabled, open the published site on a phone or computer. Use the left joystick to move and JUMP to jump. On desktop, use WASD or the arrow keys. Collect all 12 glowing crystals.

## Enable GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **GitHub Actions**.
3. The workflow in `.github/workflows/pages.yml` will publish the game after a push to `main`.
4. Your game URL will be `https://anitoono45.github.io/purple-galaxy/`.

Three.js is loaded from jsDelivr, so an internet connection is required.

## Controls
- Desktop: W/A/S/D or arrow keys to move.
- Mobile: drag the on-screen joystick; tap JUMP.
- Pause: tap the pause button or press Escape.

## Files
- `index.html` — game interface
- `style.css` — responsive HUD and mobile controls
- `game.js` — 3D world, astronaut, movement, camera, and crystal mission
- `.github/workflows/pages.yml` — automatic GitHub Pages deployment
