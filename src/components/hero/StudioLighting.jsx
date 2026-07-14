import { Environment, ContactShadows } from "@react-three/drei";

/**
 * Premium studio lighting: a soft white key + fill for the metallic body,
 * a low orange rim light for brand-accent edge glow, and a dim HDR
 * environment so the metal reflects something believable instead of flat
 * color. Everything is intentionally low-intensity — the brief asks for
 * "subtle glowing accents," not a stage show.
 *
 * Positions assume the robot is fitted via fitModelToHeight(): feet at
 * y = 0, standing roughly ROBOT_HEIGHT (3.4) tall, centered at x/z = 0.
 */
export default function StudioLighting({ customizer }) {
  const rimColor = customizer?.ledColor || "#FF6A00";
  const stage = customizer?.ambientLight || "studio";

  if (stage === "cyber") {
    return (
      <>
        <Environment preset="city" environmentIntensity={0.6} />
        <ambientLight intensity={1.0} color="#001122" />
        {/* Hot pink key */}
        <directionalLight position={[3, 5, 4]} intensity={6.0} color="#FF007F" />
        {/* Electric cyan fill */}
        <directionalLight position={[-4, 3, 3]} intensity={5.0} color="#00FFFF" />
        {/* Strong brand rim from behind */}
        <pointLight position={[-2.2, 2.6, -3]} intensity={25} color={rimColor} distance={10} decay={1.5} />
        <pointLight position={[2.4, 1.4, -3.2]} intensity={18} color={rimColor} distance={9} decay={1.5} />
        <ContactShadows position={[0, 0.01, 0]} opacity={0.8} scale={6} blur={2.4} far={2.2} color="#000000" />
      </>
    );
  }

  if (stage === "eclipse") {
    return (
      <>
        <Environment preset="sunset" environmentIntensity={0.3} />
        <ambientLight intensity={0.4} color="#110500" />
        {/* Very dim key */}
        <directionalLight position={[3, 6, 5]} intensity={1.5} color="#554433" />
        {/* Warm amber backlights */}
        <pointLight position={[-2, 3, -4]} intensity={45} color="#FF3C00" distance={12} decay={1.5} />
        <pointLight position={[2, 2, -4]} intensity={35} color="#FF7A00" distance={12} decay={1.5} />
        {/* Led accent rim */}
        <pointLight position={[0, 1.5, -3]} intensity={25} color={rimColor} distance={10} decay={1.5} />
        <ContactShadows position={[0, 0.01, 0]} opacity={0.9} scale={6} blur={2.4} far={2.2} color="#000000" />
      </>
    );
  }

  if (stage === "void") {
    return (
      <>
        <Environment preset="night" environmentIntensity={0.1} />
        <ambientLight intensity={0.5} color="#050505" />
        {/* Low monochrome side key */}
        <directionalLight position={[-3, 4, 3]} intensity={2.0} color="#444444" />
        <directionalLight position={[3, 2, 4]} intensity={1.5} color="#222222" />
        {/* Accent light solely from ledColor */}
        <pointLight position={[0, 2.5, -2.5]} intensity={30} color={rimColor} distance={10} decay={1.8} />
        <ContactShadows position={[0, 0.01, 0]} opacity={0.6} scale={6} blur={3.0} far={2.2} color="#000000" />
      </>
    );
  }

  // Standard "studio" lighting
  return (
    <>
      {/* City HDR for bright metallic reflections. Great for robot materials. */}
      <Environment preset="city" environmentIntensity={1.5} />
 
      {/* Key light — soft white, brightened significantly */}
      <directionalLight
        position={[3, 6.5, 5]}
        intensity={5.0}
        color="#F5F5F5"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
      >
        <orthographicCamera attach="shadow-camera" args={[-3, 3, 5, -1, 0.1, 20]} />
      </directionalLight>
 
      {/* Fill light — bright cool-neutral, softens shadow side */}
      <directionalLight position={[-4, 3, 3]} intensity={2.0} color="#D9D9D9" />
      <directionalLight position={[0, 2.2, 6]} intensity={3.5} color="#FFFFFF" />
 
      {/* Brand rim light — premium dynamic accent color, from behind */}
      <pointLight position={[-2.2, 2.6, -3]} intensity={18} color={rimColor} distance={10} decay={2} />
      <pointLight position={[2.4, 1.4, -3.2]} intensity={12} color={rimColor} distance={9} decay={2} />


      {/* Soft top-down highlight to catch shoulder/head plating */}
      <spotLight
        position={[0, 6.5, 1]}
        angle={0.5}
        penumbra={1}
        intensity={3.0}
        color="#FFFFFF"
        distance={11}
      />

      {/* MASSIVE FRONT HEADLIGHT to guarantee the model is bright! */}
      <directionalLight position={[0, 0, 5]} intensity={5.0} color="#FFFFFF" />

      <ambientLight intensity={1.5} color="#FFFFFF" />

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.8}
        scale={6}
        blur={2.4}
        far={2.2}
        color="#000000"
      />
    </>
  );
}
