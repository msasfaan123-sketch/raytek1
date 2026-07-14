# RAYTEK — Hero Section

Home (Hero) section only, per spec. No About / Services / Contact / Footer.

## Setup

```bash
npm install
npx tailwindcss init -p   # already generated, skip if postcss/tailwind configs are present
npm run dev
```

The GLB is already placed at `public/models/humanoid.glb` (copied from your
uploaded `HUMANOID.glb`). Vite serves everything in `public/` from the site
root, so `RobotModel.jsx` loads it from `/models/humanoid.glb` — no path
changes needed.

## v1.1 — framing fix + 360° view

The first version hardcoded a guessed `scale`/`position` for the robot group,
which happened to zoom into the ankles because this GLB's native Blender
units are much larger than assumed (not meters — tens of units). Fixed by
measuring the model instead of guessing:

- **`fitModelToHeight()`** (`glbUtils.js`) computes the model's real
  bounding box *after* rig-helper filtering, then rescales + repositions it
  so it's always exactly `ROBOT_HEIGHT` (3.4 world units) tall, centered on
  X/Z, feet at `y = 0` — regardless of the source file's native scale.
- **`CameraFrame`** (`RobotCanvas.jsx`) reads that measured size and solves
  for the camera distance needed to fit both the model's height *and*
  width at the current viewport aspect ratio, recomputing on every resize.
  No more manual tuning per screen size.
- **360° view**: `OrbitControls` (zoom/pan disabled, vertical angle
  clamped) lets visitors drag to rotate fully around the robot, with a slow
  idle auto-rotate so the turntable effect is visible even without input.
  Head-tracking is untouched and still driven purely by cursor position —
  drag-to-orbit and hover-to-look-at-cursor don't conflict since one needs
  a mouse-down drag and the other doesn't.

## Important note about `humanoid.glb`

This file is a direct **Blender rig export** (Auto-Rig-Pro style), not a
game-ready asset. Opened as-is, it contains two things beyond the robot:

1. **~90 rig control widgets** — small arrow/circle/cube/sphere meshes
   (named `cs_*`, materials `cs_solid_*` / `cs_buttons`) that animators use
   as on-screen handles inside Blender. If rendered, they show up as stray
   floating shapes around the robot.
2. **Two Blender scene helpers** — `FLOOR` (a reference ground plane) and
   `ENV` (a reference environment sphere), both scaled hundreds of units
   across and both wrong for this scene.

`src/utils/glbUtils.js` → `hideRigHelpers()` walks the loaded scene once and
sets `visible = false` (and disables raycasting) on anything matching those
names/materials, so only the real robot shell renders — the meshes on the
`BODY`, `PLASTIC`, `METAL`, `LOGO`, `EYE`, and `GLOW` materials.

**Also disabled by design:** the file ships one baked animation clip
(`rigAction`). Per the brief, it's intentionally never played — all motion
(float, breathing, head-tracking) is written by hand in `RobotModel.jsx`
using `useFrame`.

### Head tracking

`findHeadBone()` in the same file searches the loaded skeleton for a bone
named `head.x` / `c_head.x` / `head`, falling back to `neck` naming, so
tracking keeps working even if a future GLB export uses slightly different
bone names. Rotation is clamped to ±25° yaw / ±12° pitch and eased back to
the rest pose when the pointer goes idle (~1.4s of no movement), exactly as
specced. Rotation is applied as an offset from the bone's original rest
quaternion, so it composes correctly with however the rig authored the head
bone's base orientation.

If your model doesn't drive geometry from a bone literally named "head" —
check the browser console; `findHeadBone` returns `null` silently rather
than throwing, and head-tracking is simply skipped.

## File map

```
src/
  components/hero/
    HeroSection.jsx     — layout, copy, CTAs, floating card placement
    RobotCanvas.jsx      — <Canvas>, camera, parallax rig, Suspense boundary
    RobotModel.jsx        — GLB load + all procedural animation
    StudioLighting.jsx    — HDR env, key/fill, orange rim lights, contact shadow
    ParticleField.jsx     — ambient drifting points
    GlowBackground.jsx    — CSS/SVG backdrop (vignette, orange glow, hairlines)
    FloatingCard.jsx      — glassmorphism card, used 5x around the robot
  hooks/
    useMousePosition.js  — ref-based pointer tracker w/ idle detection
  utils/
    glbUtils.js          — rig-helper filtering + head-bone auto-detection
```

## Performance

- GLB is lazy-loaded via `useGLTF` + `Suspense` (React Three Fiber's
  built-in loader cache); `useGLTF.preload()` is called once so the request
  starts immediately rather than waiting for first render.
- `dpr={[1, 1.75]}` caps device-pixel-ratio upscaling on high-DPI screens.
- `PerformanceMonitor` (drei) is wired in as a hook point if you want to
  drop shadow quality / particle count under sustained frame drops later.
- Hidden rig-helper meshes also get `raycast = () => null` so they can't
  eat pointer events even while invisible.

## Content source

Headline, tagline ("Connecting Metals and Minds"), mission language, and the
five floating-card labels are pulled directly from the uploaded RAYTEK
business model sheet and concept-direction deck (Direction A / "Authority"
voice — declarative, restrained, enterprise-facing).
