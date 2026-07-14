import { useEffect, useRef } from "react";
import { useFBX } from "@react-three/drei";
import * as THREE from "three";
import { fitModelToHeight } from "../../utils/glbUtils";

export default function NewRoboModel({ customizer, ...props }) {
  // Load the new FBX robot model from public/robo/robo.fbx
  const fbx = useFBX("/robo/robo.fbx");
  const modelRef = useRef();
  const floatGroup = useRef();

  // Scale and center the FBX model
  useEffect(() => {
    if (fbx) {
      // Traverse the model to configure shadows and calculate normals defensively
      fbx.traverse((obj) => {
        if (obj.isMesh) {
          obj.castShadow = true;
          obj.receiveShadow = true;
          if (obj.geometry) {
            obj.geometry.computeVertexNormals();
          }
        }
      });
      // Fit to height 3.4
      fitModelToHeight(fbx, 3.4);
    }
  }, [fbx]);

  // Helper to convert Phong/Basic materials to Standard PBR material and apply customizer overrides
  const applyMaterialSettings = (mat, matSetting, ledColor) => {
    if (!mat) return mat;

    let targetMat = mat;

    // Convert basic materials to Standard so they react to Environment reflections and standard lighting
    if (!mat._customCloned || mat.type !== "MeshStandardMaterial") {
      const prevColor = mat.color ? mat.color.clone() : new THREE.Color(0xcccccc);
      targetMat = new THREE.MeshStandardMaterial({
        color: prevColor,
        roughness: mat.roughness ?? 0.4,
        metalness: mat.metalness ?? 0.5,
        name: mat.name,
      });
      targetMat._customCloned = true;
    }

    const matName = (targetMat.name || "").toUpperCase();

    // Check if it's an LED glow/eye mesh or material
    const isLED = matName.includes("GLOW") || 
                  matName.includes("EYE") || 
                  matName.includes("LED") ||
                  targetMat.emissiveMap || 
                  (targetMat.emissive && targetMat.emissive.getHex() !== 0);

    if (isLED) {
      targetMat.emissiveIntensity = 8.0;
      targetMat.emissive = ledColor;
      targetMat.color = ledColor.clone().multiplyScalar(0.2);
    } else {
      // Ensure environment map reflections read clearly
      targetMat.envMapIntensity = 4.0;
      
      if (matSetting === "carbon") {
        targetMat.color.setHex(0x181818);
        targetMat.metalness = 0.22;
        targetMat.roughness = 0.55;
      } else if (matSetting === "chrome-orange") {
        targetMat.color.setHex(0xff5500);
        targetMat.metalness = 0.95;
        targetMat.roughness = 0.12;
      } else if (matSetting === "ceramic") {
        targetMat.color.setHex(0xfafafa);
        targetMat.metalness = 0.05;
        targetMat.roughness = 0.08;
      } else { // titanium
        targetMat.color.setHex(0xeaeaea);
        targetMat.metalness = 0.95;
        targetMat.roughness = 0.16;
      }
    }

    targetMat.needsUpdate = true;
    return targetMat;
  };

  // Synchronize customizer materials & glow colors on the new FBX model
  useEffect(() => {
    if (!fbx) return;

    const matSetting = customizer?.material || "titanium";
    const ledColorStr = customizer?.ledColor || "#FF7A00";
    const ledColor = new THREE.Color(ledColorStr);

    fbx.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;

      if (Array.isArray(obj.material)) {
        obj.material = obj.material.map((mat) => applyMaterialSettings(mat, matSetting, ledColor));
      } else {
        obj.material = applyMaterialSettings(obj.material, matSetting, ledColor);
      }
    });
  }, [fbx, customizer?.material, customizer?.ledColor]);

  return (
    <group ref={floatGroup} {...props} dispose={null} rotation={[0, Math.PI, 0]}>
      <primitive ref={modelRef} object={fbx} />
    </group>
  );
}
