# ANITO GALAXY

A mobile-first, offline 3D open-world sci-fi exploration game. The Android app is packaged as a native fullscreen APK with a bundled Three.js/WebGL game engine. The project is built through GitHub Actions; no GitHub Pages deployment is required.

## Current playable direction

The current development milestone introduces a floating megacity district above the planet:

- A large suspended city platform with a layered mechanical underside and illuminated perimeter.
- 28 procedural glass-and-metal towers with rooftop beacons and marked entrance doors.
- Solid tower collision volumes so the player cannot walk through building geometry.
- Aerial terminal with a visible hangar entrance.
- Walking citizens, uniformed service workers carrying cargo, and autonomous cargo drones.
- Flying air taxis following elevated traffic lanes and approaching the terminal.
- Mobile joystick, touch action controls, camera drag, and existing exploration/rocket systems.

The city is generated locally at runtime. It does not download external 3D assets.

## Important development note

This is an early playable prototype, not a finished AAA or Unreal Engine game. It uses Three.js/WebGL to keep the Android APK build practical and offline. Visual quality, city scale, NPC schedules, vehicle docking, interiors, and performance will be improved in later milestones. The current doorways are marked entrances; full enterable building interiors are not implemented yet.

## Android APK build

Every push to `main` runs the Android-only workflow:

1. Install Node dependencies and bundle the offline 3D game.
2. Build and sign the Android APK using the Android SDK.
3. Upload `AnitoGalaxy.apk` as the `ANITO-GALAXY-Android-APK` workflow artifact.

To download it, open the repository's **Actions** tab, select the latest successful **Build ANITO GALAXY Android APK** run, and download its artifact.

## Build locally

Requirements: Node.js 22, JDK 17+, and Android SDK build-tools.

```bash
npm install
npm run build
./build-apk.sh
```

The signed APK is generated at `build/outputs/AnitoGalaxy.apk`.
