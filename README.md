# Purple Galaxy

An open-world **3D planet-to-space rocket exploration game** built for **Android** (native fullscreen APK with 100% offline 3D WebGL engine) and **Web** (GitHub Pages).

Explore a lush alien planet freely on foot with a **jetpack**, soar through **layered drifting clouds**, step onto **floating sky islands**, board your **Starship Rocket**, and blast straight out of the atmosphere into **outer space** — no loading screens!

## Features
- **Open World Planet (`Aurelia`)**: Rolling purple-teal hills, shimmering cosmic ocean, Starport Launchpad with control tower & radar, Luminous Crystal Grove, Coral Crater with glowing mushrooms, Ancient Ring Gate, and Twin Peaks Observatory.
- **Living Cloud Layers**: Multi-tiered 3D stylized cloud decks & mist wisps you can fly right through — plus **4 landable Floating Sky Islands** suspended inside the clouds!
- **Pilotable 3D Starship Rocket**:
  - Articulated landing legs that retract on liftoff and deploy for landings.
  - Dynamic plasma flame cone, side boosters, liftoff smoke rings, speed vignette, and **atmospheric re-entry plasma glow**.
  - Intuitive arcade dual-thumb flight with **Launch / Thrust**, **Hyper Boost**, **Retro Brake / Hover**, and **Exit**.
- **Seamless Outer Space (`Purple Galaxy`)**:
  - Procedural purple-magenta nebula skybox and 3,600 twinkling multi-color stars.
  - **Luna-V** (landable low-gravity cratered Moon with lunar flag & pad).
  - **Ember World** (landable volcanic basalt plateau).
  - **Amethyst Gas Giant** with giant translucent ice rings you can fly through.
  - **Nova Orbital Station** (rotating sci-fi boost ring — fly through for speed surge + full fuel!).
  - **Starlight Warp Gate**, tumbling **Asteroid Belt**, and orbiting **Comet**.
- **20 Star Relics** hidden across ground biomes, sky islands, and space destinations.
- **Procedural Web Audio** (100% offline adaptive planet wind, cloud whoosh, space synth pad, rocket roar, and pickup chimes).
- **Native Android Shell**: Immersive fullscreen landscape WebView with hardware acceleration, notch support, keep-screen-on, and haptic vibration feedback.

## Android Controls
- **Left Virtual Joystick**: Walk/run (on foot) or steer rocket yaw & pitch (in flight).
- **Drag Right Screen**: Orbit camera freely 360°.
- **On Foot**: Hold `JUMP / JET` to jump and activate jetpack • Tap `BOARD ROCKET` near the ship.
- **In Rocket**: Hold `LAUNCH / THRUST` to fly • Hold `BOOST` for hyper speed • Hold `BRAKE` to hover/land • Tap `EXIT` when landed or slow near a pad.
- **Top Rocket Icon**: Recall back to your rocket (or launchpad when flying).

## Desktop Controls
- `WASD` / `Arrow Keys`: Move or steer rocket
- Mouse drag: Orbit camera
- `Space`: Jump / Jetpack / Thrust
- `Shift`: Sprint / Hyper Boost
- `Q` or `C`: Retro Brake
- `E`: Board / Exit Rocket

## Download Android APK
Every push to `main` builds a ready-to-install APK via GitHub Actions (and releases include a direct APK download):
1. Open the **Actions** tab (or **Releases**) in this repository.
2. Select the latest **Build Android APK & Deploy Web** workflow run.
3. Download **`PurpleGalaxy-Android-APK`** and install `PurpleGalaxy.apk` on your Android phone.

## Play Online
Enable **Settings → Pages → GitHub Actions** to play directly in your browser at:
`https://anitoono45.github.io/purple-galaxy/`

## Build Locally
```bash
# 1. Bundle offline 3D game to docs/ and Android assets/www/
npm install
npm run build

# 2. Fast zero-dependency APK build (JDK 17+ & Android SDK build-tools)
./build-apk.sh
```
The signed APK will be generated at `build/outputs/PurpleGalaxy.apk`. You can also open the project directly in Android Studio (Gradle project included).
