/**
 * glbUtils.js
 *
 * The RAYTEK humanoid.glb is a direct Blender rig export (Auto-Rig-Pro style).
 * Alongside the real robot geometry it also contains the *rig control widgets*
 * — small helper meshes (arrows, circles, cubes, spheres) that animators use
 * as on-screen handles inside Blender. They are never meant to be rendered.
 *
 * Convention found in this file (and common to this export style):
 *   - Control widgets: node/material names prefixed "cs_" (curve-shape),
 *     plus a handful of solid-color helper materials ("cs_solid_*", "cs_buttons").
 *   - Scene helpers: "FLOOR" and "ENV" (a reference ground plane + env sphere
 *     baked into the Blender scene) — we build our own studio floor/backdrop.
 *   - Real robot geometry uses the material set: BODY, PLASTIC, METAL, LOGO,
 *     EYE, GLOW.
 *
 * hideRigHelpers() walks the loaded scene graph once and switches all of the
 * above off, so only the actual robot renders.
 */

import * as THREE from "three";

const HELPER_NODE_NAMES = new Set(["FLOOR", "ENV"]);
const HELPER_NAME_PREFIXES = ["cs_"];
const HELPER_MATERIAL_PREFIXES = ["cs_solid", "cs_buttons"];
const HELPER_MATERIAL_NAMES = new Set(["FLOOR", "ENV"]);

function isHelperName(name = "") {
  if (HELPER_NODE_NAMES.has(name)) return true;
  return HELPER_NAME_PREFIXES.some((p) => name.startsWith(p));
}

function isHelperMaterial(material) {
  if (!material) return false;
  const name = material.name || "";
  if (HELPER_MATERIAL_NAMES.has(name)) return true;
  return HELPER_MATERIAL_PREFIXES.some((p) => name.startsWith(p));
}

/**
 * Hides every mesh in the scene that is a rig-control widget or a Blender
 * scene helper, leaving only the real robot shell visible. Also disables
 * raycasting on hidden meshes so they never intercept pointer events.
 */
export function hideRigHelpers(root) {
  root.traverse((obj) => {
    if (!obj.isMesh) return;
    const byName = isHelperName(obj.name);
    const byMaterial = isHelperMaterial(obj.material);
    if (byName || byMaterial) {
      obj.visible = false;
      obj.raycast = () => null;
    } else {
      // Real robot shell: tune shadow behaviour + ensure metal reads correctly.
      obj.castShadow = true;
      obj.receiveShadow = true;
      if (obj.material) {
        // Force the material to behave like highly polished metal
        obj.material.metalness = 0.8;
        obj.material.roughness = 0.2;
        
        // Force the material to heavily reflect the environment
        obj.material.envMapIntensity = 4.0;
        
        // Force base color to bright white/silver for the CYRON look!
        if (obj.material.color) {
           obj.material.color.setHex(0xffffff);
        }

        // If the model has glowing parts (emissive map), crank the glow up and make it Cyan/Blue!
        if (obj.material.emissiveMap || (obj.material.emissive && obj.material.emissive.getHex() !== 0x000000)) {
          obj.material.emissiveIntensity = 5.0;
          obj.material.emissive = new THREE.Color("#00aaff"); // Bright cyan/blue multiplier!
        }
        
        obj.material.needsUpdate = true;
      }
    }
  });
}

const HEAD_NAME_PATTERNS = [
  /^head(\.|_|$)/i,
  /^c_head(\.|_|$)/i,
  /^c_skull/i,
  /skull/i,
  /head_ctrl/i,
  /mixamorighead/i,
  /^b_head/i,
];
const NECK_NAME_PATTERNS = [/^neck(\.|_|$)/i, /^c_neck(\.|_|$)/i, /neck_ctrl/i, /mixamorigneck/i, /^b_neck/i];
const EYE_NAME_PATTERNS = [/^eye(\.|_|$)/i, /^c_eye/i, /pupil/i, /yeux/i];
const SHOULDER_NAME_PATTERNS = [/shoulder/i, /clavicle/i, /^c_arm_fk/i];
const SPINE_NAME_PATTERNS = [/^c_spine_01/i, /^spine_01/i, /spine/i, /chest/i];
const ROOT_NAME_PATTERNS = [/^c_root/i, /^root/i, /pelvis/i, /hips/i];

function findFirstBoneMatching(root, patterns) {
  let found = null;
  root.traverse((obj) => {
    if (found || !obj.isBone) return;
    const name = obj.name || "";
    if (name.startsWith("cs_") || /target/i.test(name) || /eye/i.test(name)) return;
    if (patterns.some((re) => re.test(name))) found = obj;
  });
  return found;
}

/**
 * Auto-detects the head bone (falling back to neck, then to the topmost bone
 * in the skeleton) so head-tracking works even if the rig's naming differs
 * slightly between exports.
 */
export function findHeadBone(root) {
  const head = findFirstBoneMatching(root, HEAD_NAME_PATTERNS);
  if (head) return head;

  const neck = findFirstBoneMatching(root, NECK_NAME_PATTERNS);
  if (neck) return neck;

  // Last resort: loosest possible match, still excluding controls/targets.
  let fallback = null;
  root.traverse((obj) => {
    if (fallback || !obj.isBone) return;
    const name = obj.name || "";
    if (name.startsWith("cs_") || /target/i.test(name) || /eye/i.test(name)) return;
    if (/head|neck/i.test(name)) fallback = obj;
  });
  return fallback;
}

export function findNeckBone(root) {
  return findFirstBoneMatching(root, NECK_NAME_PATTERNS);
}

export function findSpineBone(root) {
  return findFirstBoneMatching(root, SPINE_NAME_PATTERNS);
}

export function findRootBone(root) {
  return findFirstBoneMatching(root, ROOT_NAME_PATTERNS);
}

export function findEyeTargets(root) {
  const targets = [];
  root.traverse((obj) => {
    const name = obj.name || "";
    if (!EYE_NAME_PATTERNS.some((re) => re.test(name))) return;
    if (obj.isMesh || obj.isBone) targets.push(obj);
  });
  return targets;
}

export function findShoulderBones(root) {
  const shoulders = [];
  root.traverse((obj) => {
    if (!obj.isBone) return;
    const name = obj.name || "";
    if (name.startsWith("cs_") || /target/i.test(name)) return;
    if (SHOULDER_NAME_PATTERNS.some((re) => re.test(name))) shoulders.push(obj);
  });
  return shoulders.slice(0, 4);
}

/**
 * Measures the model's real bounding box (post rig-helper filtering) and
 * rescales + repositions it so:
 *   - its total height maps exactly to `targetHeight` world units,
 *   - it's centered on X and Z,
 *   - its feet sit exactly on y = 0.
 *
 * This makes framing predictable no matter what arbitrary scale/units the
 * source GLB was authored in (this export's rig, for instance, uses local
 * units in the tens, not meters) — the caller never has to hand-tune a
 * "magic number" scale/position again; it always fills the same box.
 *
 * Call once after hideRigHelpers() so helper geometry doesn't skew the box.
 * Mutates `model.scale` / `model.position` directly and returns the final
 * (post-scale) width/height/depth so a camera can be framed around it.
 */
export function fitModelToHeight(model, targetHeight = 3.4) {
  // Ensure the model world matrices are updated
  model.updateMatrixWorld(true);

  const box = new THREE.Box3();
  
  // Find bounds of all visible meshes
  model.traverse((obj) => {
    if (obj.isMesh && obj.visible) {
      if (box.isEmpty()) {
        box.setFromObject(obj);
      } else {
        box.expandByObject(obj);
      }
    }
  });

  // Fallback if no visible meshes are found
  if (box.isEmpty()) {
    box.setFromObject(model);
  }

  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const scaleFactor = size.y > 0 ? targetHeight / size.y : 1;

  // Scale the model
  model.scale.setScalar(scaleFactor);
  
  // Center it precisely on X, Y, and Z axes
  model.position.set(
    -center.x * scaleFactor,
    -center.y * scaleFactor,
    -center.z * scaleFactor
  );

  return {
    width: size.x * scaleFactor,
    height: size.y * scaleFactor,
    depth: size.z * scaleFactor,
    baseScale: scaleFactor,
  };
}
