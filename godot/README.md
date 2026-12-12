# ZV Football — Godot 4.3 source

The Android build of ZV Football. Every model, texture, animation, sound and UI
element in this project is generated in code: there are no imported models,
asset packs or downloaded audio. The only external files are the two OFL
licensed Arabic fonts in `fonts/`.

## Open and run

1. Install Godot 4.3 (standard, not .NET).
2. Import `godot/project.godot` and press play. The project is 1920x864, landscape.

## Controls

- Left thumb stick: move the active player.
- تسديد (shoot) / تمرير (pass) / عرقلة (tackle) buttons on the right.
- On desktop: the same buttons are clickable; Escape returns to the home screen.

## Build the APK

Needs JDK 17, Android SDK 34 (build-tools 34.0.0, platform 34) and the Godot 4.3
export templates. Point Godot's editor settings at the SDK and the JDK
(`export/android/android_sdk_path`, `export/android/java_sdk_path`), then:

    godot --headless --path godot --export-debug "Android" ZVFootball.apk

`export_presets.cfg` is configured for arm64-v8a, minSdk 21, target 34, and no
internet permission. The APK is signed with the standard Android debug key.

## Layout

- `scripts/Main.gd` — app shell, screen switching, match lifecycle.
- `scripts/UI.gd` — home, store with pack reveal, squad, tactics, full-time panel. Arabic RTL.
- `scripts/Hud.gd` — in-match HUD: score, clock, radar, joystick, action buttons.
- `scripts/Match.gd` — 11v11 simulation, AI, shooting/saving, camera.
- `scripts/Rig.gd` — the player model and all code-driven animation.
- `scripts/Stadium.gd` — pitch shader, stands, crowd, floodlights, goals, boards.
- `scripts/Geo.gd`, `scripts/Data.gd` — mesh/material/font helpers, clubs, kits, formations.
- `scripts/Sfx.gd` — synthesised audio (crowd, kicks, whistle, horn, music).
- `test/` — offscreen render drivers used to capture frames for review.
