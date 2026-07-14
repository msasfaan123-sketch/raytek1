import { Suspense, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import NewRoboModel from "./NewRoboModel";
import StudioLighting from "../hero/StudioLighting";

export default function AboutRobotCanvas({ customizer }) {
  const mouse = useRef({ x: 0, y: 0, idle: true });
  const [fit, setFit] = useState({
    width: 2,
    height: 3.4,
    depth: 1,
    baseScale: 1,
  });

  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
        camera={{ fov: 28, position: [0, 0, 8] }}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          <StudioLighting customizer={customizer} />
          <NewRoboModel
            mouse={mouse}
            customizer={customizer}
            onFit={setFit}
            position={[0, -0.2, 0]}
            presentationY={0}
          />
        </Suspense>
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          maxPolarAngle={Math.PI / 2 + 0.3}
          minPolarAngle={Math.PI / 2 - 0.3}
          minDistance={3.5}
          maxDistance={12}
        />
      </Canvas>
    </div>
  );
}
