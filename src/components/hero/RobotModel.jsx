import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations, Center } from "@react-three/drei";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import * as THREE from "three";
import {
  findEyeTargets,
  findHeadBone,
  findNeckBone,
  findShoulderBones,
  findSpineBone,
  findRootBone,
  fitModelToHeight,
  hideRigHelpers,
} from "../../utils/glbUtils";

const GLB_PATH = "/models/robot1/scene.gltf";
const DRACO_PATH = "/draco/";

export const ROBOT_HEIGHT = 3.4;

const MAX_YAW = THREE.MathUtils.degToRad(35);
const MAX_PITCH = THREE.MathUtils.degToRad(18);
const MAX_NECK_YAW = THREE.MathUtils.degToRad(12);
const MAX_NECK_PITCH = THREE.MathUtils.degToRad(8);
const MAX_EYE_YAW = THREE.MathUtils.degToRad(12);
const MAX_EYE_PITCH = THREE.MathUtils.degToRad(6);

export default function RobotModel({ mouse, onFit, customizer, setCustomizer, presentationY = 0, ...props }) {
  const floatGroup = useRef();
  const headBone = useRef(null);
  const neckBone = useRef(null);
  const spineBone = useRef(null);
  const rootBone = useRef(null);
  const eyeTargets = useRef([]);
  const shoulderBones = useRef([]);
  const headRestQuat = useRef(new THREE.Quaternion());
  const neckRestQuat = useRef(new THREE.Quaternion());
  const spineRestQuat = useRef(new THREE.Quaternion());
  const rootRestQuat = useRef(new THREE.Quaternion());
  const eyeRestQuats = useRef([]);
  const shoulderRestQuats = useRef([]);
  const baseScale = useRef(1);
  const floatPhase = useRef(Math.random() * Math.PI * 2);
  const breathePhase = useRef(Math.random() * Math.PI * 2);
  const currentYaw = useRef(0);
  const currentPitch = useRef(0);

  // Arm bones for procedural gestures (Wave & Salute)
  const rightUpperArm = useRef(null);
  const rightForearm = useRef(null);
  const rightHand = useRef(null);

  const rightUpperArmRestQuat = useRef(new THREE.Quaternion());
  const rightForearmRestQuat = useRef(new THREE.Quaternion());
  const rightHandRestQuat = useRef(new THREE.Quaternion());

  const activeActionRef = useRef(null);
  const actionTimeRef = useRef(0);

  const modelRef = useRef();
  const { scene, animations } = useGLTF(GLB_PATH, DRACO_PATH);
  const model = useMemo(() => clone(scene), [scene]);
  
  // Setup built-in animations directly on the model
  const { actions } = useAnimations(animations, modelRef);

  useEffect(() => {
    if (!actions || Object.keys(actions).length === 0) return;
    
    const actionNames = Object.keys(actions);
    if (actionNames.length === 0) return;

    const mixer = actions[actionNames[0]].getMixer();

    // If an action is active, fade out baked animations so manual bone rotations take full control
    if (customizer?.activeAction) {
      actionNames.forEach(name => {
        actions[name]?.fadeOut(0.25);
      });
      return;
    }

    let currentIndex = 0;
    
    const playNext = () => {
      const name = actionNames[currentIndex];
      const action = actions[name];
      if (action) {
        action.reset();
        // Force the animation to play once and hold the last frame
        action.setLoop(THREE.LoopOnce, 1);
        action.clampWhenFinished = true;
        action.fadeIn(0.5).play();
      }
    };
    
    const onFinished = (e) => {
      const currentAction = actions[actionNames[currentIndex]];
      if (e.action === currentAction) {
        // Crossfade to the next animation
        currentAction.fadeOut(0.5);
        currentIndex = (currentIndex + 1) % actionNames.length;
        playNext();
      }
    };
    
    mixer.addEventListener('finished', onFinished);
    playNext();
    
    return () => {
      mixer.removeEventListener('finished', onFinished);
    };
  }, [actions, customizer?.activeAction]);

  useEffect(() => {
    hideRigHelpers(model);

    const fit = fitModelToHeight(model, ROBOT_HEIGHT);
    baseScale.current = fit.baseScale;
    onFit?.(fit);

    const head = findHeadBone(model);
    const neck = findNeckBone(model);
    const spine = findSpineBone(model);
    const root = findRootBone(model);
    const eyes = findEyeTargets(model);
    const shoulders = findShoulderBones(model);

    if (head) headBone.current = head;
    if (neck) neckBone.current = neck;
    if (spine) spineBone.current = spine;
    if (root) rootBone.current = root;
    eyeTargets.current = eyes;
    shoulderBones.current = shoulders;

    if (head) headRestQuat.current.copy(head.quaternion);
    if (neck) neckRestQuat.current.copy(neck.quaternion);
    if (spine) spineRestQuat.current.copy(spine.quaternion);
    if (root) rootRestQuat.current.copy(root.quaternion);
    eyeRestQuats.current = eyes.map((eye) => eye.quaternion.clone());
    shoulderRestQuats.current = shoulders.map((bone) => bone.quaternion.clone());

    // Auto-detect right arm bones
    let upperArm = null;
    let foreArm = null;
    let hand = null;

    model.traverse((obj) => {
      if (!obj.isBone) return;
      const name = (obj.name || "").toLowerCase();
      const isRight = name.includes("right") || name.endsWith(".r") || name.endsWith("_r") || name.endsWith("-r") || name.includes("fk.r");
      if (!isRight) return;

      if ((name.includes("upperarm") || name.includes("arm") || name.includes("shoulder")) && !name.includes("fore") && !name.includes("clavicle")) {
        upperArm = obj;
      }
      if (name.includes("forearm") || name.includes("fore_arm")) {
        foreArm = obj;
      }
      if (name.includes("hand") && !name.includes("target")) {
        hand = obj;
      }
    });

    rightUpperArm.current = upperArm;
    rightForearm.current = foreArm;
    rightHand.current = hand;

    if (upperArm) rightUpperArmRestQuat.current.copy(upperArm.quaternion);
    if (foreArm) rightForearmRestQuat.current.copy(foreArm.quaternion);
    if (hand) rightHandRestQuat.current.copy(hand.quaternion);
  }, [model, onFit]);

  // Dynamic Customizer material & glow color updates
  useEffect(() => {
    if (!model) return;

    const matSetting = customizer?.material || "titanium";
    const ledColorStr = customizer?.ledColor || "#FF7A00";
    const ledColor = new THREE.Color(ledColorStr);

    model.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;

      // Skip rig helper control widgets that are hidden
      if (!obj.visible) return;

      const matName = (obj.material.name || "").toUpperCase();

      // Check if it's an LED glow/eye mesh or material
      const isLED = matName.includes("GLOW") || 
                    matName.includes("EYE") || 
                    obj.material.emissiveMap || 
                    (obj.material.emissive && obj.material.emissive.getHex() !== 0);

      if (isLED) {
        // Clone shared material once
        if (!obj.material._customCloned) {
          obj.material = obj.material.clone();
          obj.material._customCloned = true;
        }
        obj.material.emissiveIntensity = 8.0;
        obj.material.emissive.copy(ledColor);
        obj.material.color.copy(ledColor).multiplyScalar(0.2); // Base ambient color matches LED color faintly
      } else {
        // Clone shared material once
        if (!obj.material._customCloned) {
          obj.material = obj.material.clone();
          obj.material._customCloned = true;
        }
        
        // Ensure environment map reflections read clearly
        obj.material.envMapIntensity = 4.0;
        
        if (matSetting === "carbon") {
          obj.material.color.setHex(0x181818);
          obj.material.metalness = 0.22;
          obj.material.roughness = 0.55;
        } else if (matSetting === "chrome-orange") {
          obj.material.color.setHex(0xff5500);
          obj.material.metalness = 0.95;
          obj.material.roughness = 0.12;
        } else if (matSetting === "ceramic") {
          obj.material.color.setHex(0xfafafa);
          obj.material.metalness = 0.05;
          obj.material.roughness = 0.08;
        } else { // titanium
          obj.material.color.setHex(0xeaeaea);
          obj.material.metalness = 0.95;
          obj.material.roughness = 0.16;
        }
      }
      obj.material.needsUpdate = true;
    });
  }, [model, customizer?.material, customizer?.ledColor]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const speedMult = customizer?.floatSpeed !== undefined ? customizer.floatSpeed : 1.0;
    const isAutoMove = customizer?.autoMovement !== false;

    // Subtle ambient float of the model (applies even if baked animations are running)
    if (floatGroup.current) {
      const floatAmt = isAutoMove ? Math.sin(t * 0.45 * speedMult + floatPhase.current) * 0.025 * speedMult : 0;
      floatGroup.current.position.y = presentationY + floatAmt;
      
      const manualRot = customizer?.manualRotation !== undefined ? customizer.manualRotation : 0;
      const rotSpeed = customizer?.autoRotateSpeed !== undefined ? customizer.autoRotateSpeed : 0.3;
      const autoRot = (customizer?.autoRotate && isAutoMove) ? t * 0.15 * rotSpeed : 0;
      const totalYaw = manualRot + autoRot;
      
      floatGroup.current.rotation.y = Math.PI - totalYaw;
      
      // Dispatch the current yaw to the DOM compass dial high-performance
      window.dispatchEvent(new CustomEvent("robot-yaw", { detail: totalYaw }));
    }


    // Always apply breathing scale to keep the model feeling alive
    if (model) {
      const breathe = isAutoMove ? 1 + Math.sin(t * 0.85 + breathePhase.current) * 0.006 : 1;
      const s = baseScale.current;
      model.scale.set(s * (1 + (breathe - 1) * 0.3), s * breathe, s * (1 + (breathe - 1) * 0.3));
    }

    // Procedural bone animations (only apply if the bone was successfully matched)
    if (spineBone.current && spineRestQuat.current) {
      const breatheAngle = isAutoMove ? Math.sin(t * 0.85 + breathePhase.current) * 0.007 : 0;
      const offset = new THREE.Quaternion().setFromEuler(new THREE.Euler(breatheAngle, 0, 0));
      spineBone.current.quaternion.copy(spineRestQuat.current).multiply(offset);
    }

    if (rootBone.current && rootRestQuat.current) {
      const shiftRoll = isAutoMove ? Math.sin(t * 0.22) * 0.016 : 0; 
      const shiftYaw = isAutoMove ? Math.cos(t * 0.18) * 0.008 : 0; 
      const offset = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, shiftYaw, shiftRoll, "YXZ"));
      rootBone.current.quaternion.copy(rootRestQuat.current).multiply(offset);
    }

    // Slow head scanning (idle rotation)
    const idleYaw = isAutoMove ? Math.sin(t * 0.35) * THREE.MathUtils.degToRad(16) : 0;
    const idlePitch = isAutoMove ? Math.sin(t * 0.22 + 0.8) * THREE.MathUtils.degToRad(5) : 0;
    
    // INVERTED MOUSE for 180 rotated model
    const targetYaw = mouse.current.idle ? idleYaw : mouse.current.x * MAX_YAW;
    const targetPitch = mouse.current.idle ? idlePitch : -mouse.current.y * MAX_PITCH;
    
    const ease = 1 - Math.pow(0.0005, delta);
    currentYaw.current = THREE.MathUtils.lerp(currentYaw.current, targetYaw, ease);
    currentPitch.current = THREE.MathUtils.lerp(currentPitch.current, targetPitch, ease);

    if (neckBone.current) {
      const offset = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(
          THREE.MathUtils.clamp(currentPitch.current * 0.35, -MAX_NECK_PITCH, MAX_NECK_PITCH),
          THREE.MathUtils.clamp(currentYaw.current * 0.35, -MAX_NECK_YAW, MAX_NECK_YAW),
          0,
          "YXZ"
        )
      );
      neckBone.current.quaternion.copy(neckRestQuat.current).multiply(offset);
    }

    if (headBone.current) {
      const offset = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(currentPitch.current, currentYaw.current, 0, "YXZ")
      );
      headBone.current.quaternion.copy(headRestQuat.current).multiply(offset);
    }

    eyeTargets.current.forEach((eye, index) => {
      const rest = eyeRestQuats.current[index];
      if (!rest) return;
      const offset = new THREE.Quaternion().setFromEuler(
        new THREE.Euler(
          THREE.MathUtils.clamp(currentPitch.current * 0.55, -MAX_EYE_PITCH, MAX_EYE_PITCH),
          THREE.MathUtils.clamp(currentYaw.current * 0.55, -MAX_EYE_YAW, MAX_EYE_YAW),
          0,
          "YXZ"
        )
      );
      eye.quaternion.copy(rest).multiply(offset);
    });

    shoulderBones.current.forEach((bone, index) => {
      const rest = shoulderRestQuats.current[index];
      if (!rest) return;
      const side = index % 2 === 0 ? 1 : -1;
      const roll = isAutoMove ? Math.sin(t * 0.72 + index * 0.65) * THREE.MathUtils.degToRad(1.0) * side : 0;
      const lift = isAutoMove ? Math.sin(t * 0.86 + index * 0.4) * THREE.MathUtils.degToRad(0.65) : 0;
      const offset = new THREE.Quaternion().setFromEuler(new THREE.Euler(lift, 0, roll, "YXZ"));
      bone.quaternion.copy(rest).multiply(offset);
    });

    // Waving (Say Hi) & Saluting gesture state machine
    if (customizer?.activeAction) {
      if (activeActionRef.current !== customizer.activeAction) {
        activeActionRef.current = customizer.activeAction;
        actionTimeRef.current = 0;
      } else {
        actionTimeRef.current += delta;
      }

      const tAct = actionTimeRef.current;

      if (customizer.activeAction === "hi") {
        const duration = 1.6;
        if (tAct < duration) {
          const wavePhase = Math.sin(tAct * 16);
          let influence = 0;
          if (tAct < 0.3) {
            influence = tAct / 0.3;
          } else if (tAct > 1.3) {
            influence = (1.6 - tAct) / 0.3;
          } else {
            influence = 1.0;
          }

          if (rightUpperArm.current && rightUpperArmRestQuat.current) {
            const targetQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.3 * influence, -0.2 * influence, 1.35 * influence));
            rightUpperArm.current.quaternion.copy(rightUpperArmRestQuat.current).multiply(targetQuat);
          }
          if (rightForearm.current && rightForearmRestQuat.current) {
            const targetQuat = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, (0.8 + wavePhase * 0.55) * influence, 0));
            rightForearm.current.quaternion.copy(rightForearmRestQuat.current).multiply(targetQuat);
          }
        } else {
          activeActionRef.current = null;
          setCustomizer((prev) => ({ ...prev, activeAction: null }));
        }
      } else {
        activeActionRef.current = null;
      }
    } else {
      activeActionRef.current = null;
    }
  });

  return (
    <group ref={floatGroup} {...props} dispose={null} rotation={[0, Math.PI, 0]}>
      <primitive ref={modelRef} object={model} />
    </group>
  );
}

useGLTF.preload(GLB_PATH, DRACO_PATH);
