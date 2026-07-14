import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { AdaptiveDpr, PerformanceMonitor, OrbitControls, useProgress } from "@react-three/drei";
import * as THREE from "three";
import RobotModel, { ROBOT_HEIGHT } from "./RobotModel";
import StudioLighting from "./StudioLighting";
import ParticleField from "./ParticleField";

const FOV = 28; // vertical field of view, degrees
const PADDING = 2.45;

/**
 * Smoothly interpolates target position and camera positions based on selected HUD camera angle.
 * Supports manual OrbitControls fallback when user starts dragging.
 */
function CameraFrame({ fit, controlsRef, preset = "overview" }) {
  const { camera, size } = useThree();
  const currentTarget = useRef(new THREE.Vector3(0, ROBOT_HEIGHT * 0.5, 0));
  const currentPos = useRef(new THREE.Vector3(0, 0, 8));
  const [baseDistance, setBaseDistance] = useState(8);

  useEffect(() => {
    if (!fit) return;

    const aspect = size.width / size.height;
    const vFovRad = (FOV * Math.PI) / 180;

    // Distance required to fit the full height...
    const distForHeight = (ROBOT_HEIGHT * PADDING) / (2 * Math.tan(vFovRad / 2));

    // ...and distance required to fit the full width, given the viewport's
    // aspect ratio. On narrow/portrait screens this one usually wins.
    const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect);
    const distForWidth = (fit.width * PADDING) / (2 * Math.tan(hFovRad / 2));

    const distance = Math.max(distForHeight, distForWidth);
    setBaseDistance(distance);

    camera.near = 0.1;
    camera.far = distance * 5;
    camera.fov = FOV;
    camera.updateProjectionMatrix();
  }, [fit, size, camera]);

  useFrame((state, delta) => {
    // Determine active focus targets (centered relative to y = -0.85 shifted origin)
    const targetLookAt = new THREE.Vector3(0, -0.85, 0);
    const targetCameraPos = new THREE.Vector3(0, -0.85, baseDistance);

    if (preset === "head") {
      targetLookAt.set(0, 0.35, 0);
      targetCameraPos.set(0, 0.35, 1.55);
    } else if (preset === "core") {
      targetLookAt.set(0, -0.55, 0);
      targetCameraPos.set(0, -0.55, 1.85);
    }

    const ease = 1 - Math.pow(0.001, delta); // easing over time
    currentPos.current.lerp(targetCameraPos, ease);
    currentTarget.current.lerp(targetLookAt, ease);

    // Only force positions if the user is not actively dragging the model
    const isUserInteracting = controlsRef.current && controlsRef.current.state !== -1;
    
    if (!isUserInteracting) {
      camera.position.copy(currentPos.current);
      camera.lookAt(currentTarget.current);
    }

    if (controlsRef.current) {
      if (!isUserInteracting) {
        controlsRef.current.target.copy(currentTarget.current);
      }
      controlsRef.current.update();
    }
  });

  return null;
}


function CanvasFallback() {
  return null; // Suspense fallback lives inside the Canvas — kept invisible on purpose.
}

import { playTick } from "../../utils/AudioSynthesizer";

// Futuristic preloader log-boot overlay
function HUDPreloader({ customizer, setCustomizer }) {
  const { active, progress } = useProgress();
  const [fakeProgress, setFakeProgress] = useState(0);
  const [logs, setLogs] = useState([]);
  
  useEffect(() => {
    // Artificial progressive loading ramp
    const startTime = Date.now();
    const duration = 3800; // 3.8 seconds for dramatic boot up
    
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setFakeProgress(pct);
      if (pct >= 100) {
        clearInterval(timer);
      }
    }, 16);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const allLogs = [
      "MOUNTING COGNITIVE GEOMETRY...",
      "CALIBRATING SKELETAL RIG BONES...",
      "INITIALIZING ROS2 INTERFACE...",
      "SYNCING CORE TELEMETRY MATRIX...",
      "ESTABLISHING AUTONOMOUS PROTOCOLS...",
    ];
    
    if (fakeProgress < 100) {
      const linesCount = Math.min(allLogs.length, Math.floor((fakeProgress / 100) * (allLogs.length + 1)));
      setLogs(allLogs.slice(0, linesCount));
    } else {
      setLogs([...allLogs, "SYSTEM FULLY CALIBRATED. NEURAL INTERFACE ONLINE."]);
    }
  }, [fakeProgress]);

  // Keep preloader visible if either actual loading is active OR user hasn't clicked continue
  const isShow = active || fakeProgress < 100 || !customizer?.isBooted;
  if (!isShow) return null;

  return (
    <div className="absolute inset-0 bg-[#080808]/95 z-40 flex flex-col items-center justify-center font-mono pointer-events-auto">
      <div className="w-[300px] border border-white/10 p-6 bg-[#111111]/85 backdrop-blur-md rounded-[4px] relative space-y-4 shadow-[0_12px_40px_rgba(0,0,0,0.8)]">
        {/* Corner Brackets */}
        <div className="absolute top-0 left-0 border-t border-l border-[var(--accent-color)] w-3 h-3" />
        <div className="absolute top-0 right-0 border-t border-r border-[var(--accent-color)] w-3 h-3" />
        <div className="absolute bottom-0 left-0 border-b border-l border-[var(--accent-color)] w-3 h-3" />
        <div className="absolute bottom-0 right-0 border-b border-r border-[var(--accent-color)] w-3 h-3" />

        <div className="flex justify-between items-center text-[10px] text-[#8C8C8C] uppercase tracking-widest">
          <span>[ BOOTING SYSTEM CORE ]</span>
          <span className="text-[var(--accent-color)] animate-pulse">● SCANNING</span>
        </div>

        {/* Big percentage counter */}
        <div className="text-center py-2">
          <span className="text-4xl font-orbitron font-black tracking-wider text-white">
            {Math.round(fakeProgress)}%
          </span>
          <span className="text-[var(--accent-color)] text-[8px] font-bold block mt-1 tracking-widest">
            PACKET LOAD SEQUENCE
          </span>
        </div>

        {fakeProgress < 100 ? (
          /* Technical progress bar */
          <div className="h-2 w-full bg-[#252525] border border-white/5 p-[1px] rounded-[1px] flex">
            <div 
              className="h-full bg-[var(--accent-color)] transition-all duration-75 shadow-[0_0_8px_var(--accent-color)]"
              style={{ width: `${fakeProgress}%` }}
            />
          </div>
        ) : (
          /* Enter terminal link button */
          <div className="text-center pt-1 animate-pulse">
            <button
              onClick={() => {
                playTick(1200, 0.08, "sine");
                setTimeout(() => playTick(1600, 0.15, "sine"), 90);
                setCustomizer(prev => ({ ...prev, isBooted: true }));
              }}
              className="w-full py-3 border border-[var(--accent-color)] text-[9px] font-orbitron font-black uppercase tracking-[0.2em] rounded-[4px] bg-[var(--accent-color)] text-[#080808] hover:bg-transparent hover:text-[var(--accent-color)] transition-all duration-300 shadow-[0_0_20px_var(--accent-glow)] cursor-pointer"
            >
              [ ENTER TERMINAL ]
            </button>
          </div>
        )}

        {/* Boot Log list */}
        <div className="h-[65px] overflow-hidden text-[8px] text-[#A7A7A7] space-y-1.5 pt-2 border-t border-white/5">
          {logs.map((log, idx) => (
            <div key={idx} className="flex gap-2">
              <span className="text-[var(--accent-color)] font-bold">&gt;&gt;</span>
              <span>{log}</span>
            </div>
          ))}
          {fakeProgress < 100 && (
            <div className="flex gap-2 animate-pulse">
              <span className="text-[var(--accent-color)] font-bold">&gt;&gt;</span>
              <span className="bg-[var(--accent-color)] w-1 h-2" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function RobotCanvas({ mouse, eventSource, customizer, setCustomizer }) {
  const [fit, setFit] = useState({
    width: 2,
    height: 3.4,
    depth: 1,
    baseScale: 1,
  });

  const controlsRef = useRef();

  return (
    <div className="w-full h-full relative">
      <HUDPreloader customizer={customizer} setCustomizer={setCustomizer} />
      <Canvas
        eventSource={eventSource}
        eventPrefix="client"
        shadows
        dpr={[1, 2]}
        camera={{ fov: FOV, position: [0, 0, 8] }}
        gl={{ 
          antialias: false,
          powerPreference: "high-performance",
          alpha: true 
        }}
        className="w-full h-full pointer-events-none"
      >
        <PerformanceMonitor>
          <Suspense fallback={<CanvasFallback />}>
            <StudioLighting customizer={customizer} />
            <ParticleField />
            <RobotModel mouse={mouse} customizer={customizer} setCustomizer={setCustomizer} onFit={setFit} position={[0, -0.85, 0]} presentationY={0} />
          </Suspense>
          <AdaptiveDpr pixelated />
        </PerformanceMonitor>

        <OrbitControls 
          ref={controlsRef} 
          domElement={eventSource?.current}
          autoRotate={false}
          autoRotateSpeed={customizer?.autoRotateSpeed ? customizer.autoRotateSpeed * 2.0 : 0.6}
          enableZoom={false} 
          enablePan={false} 
          maxPolarAngle={Math.PI / 2 + 0.3} 
          minPolarAngle={Math.PI / 2 - 0.3} 
        />
        <CameraFrame fit={fit} controlsRef={controlsRef} preset={customizer?.cameraPreset || "overview"} />
      </Canvas>
    </div>
  );
}

