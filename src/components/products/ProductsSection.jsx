import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import frontFacingRobo from "../../../images/frontFacingRobo.png";
import rightFacingRobo from "../../../images/rightFacingRobo.png";
import leftFacingRobo from "../../../images/leftFacingRobo.png";
import faceOffRobo from "../../../images/faceOff_Robo.png";
import miniRobo from "../../../images/mini robo.png";
import { ArrowUpRight, Cpu, Battery, Eye, ShieldCheck, Activity, Compass, Zap, Crosshair } from "lucide-react";

// Robust WebM video component fixing React's muted bug and autoplay policy
function ProductVideo({ src, index }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      // Force play state programmatically to bypass browser autoplay blocks
      video.play().catch((err) => {
        console.warn("Autoplay blocked or failed:", err);
      });
    }
  }, [src]);

  return (
    <motion.video
      ref={videoRef}
      src={src}
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-full object-contain filter drop-shadow-[0_16px_48px_rgba(0,0,0,0.75)]"
      animate={{ y: [-15, 15, -15] }}
      transition={{
        duration: 6 + index,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  );
}

// Subtle floating particle component for the cinematic look
function BackgroundParticles() {
  const particles = [
    { x: "15%", y: "20%", delay: 0 },
    { x: "85%", y: "25%", delay: 1.5 },
    { x: "30%", y: "75%", delay: 0.8 },
    { x: "70%", y: "80%", delay: 2.2 },
    { x: "50%", y: "15%", delay: 3 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      {particles.map((p, idx) => (
        <motion.div
          key={idx}
          className="absolute h-1 w-1 rounded-full bg-[#FF7A00]/30 shadow-[0_0_6px_#FF7A00]"
          style={{ left: p.x, top: p.y }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.1, 0.7, 0.1],
          }}
          transition={{
            duration: 8 + idx * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

export default function ProductsSection() {
  const containerRef = useRef(null);

  // Parallax Scroll calculations for background graphics
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const gridRotate = useTransform(scrollYProgress, [0, 1], [-2, 2]);

  const products = [
    {
      id: "product-2",
      title: "AI Assistant Robot",
      model: "MODEL // AS_01",
      image: rightFacingRobo,
      desc: "An intelligent service companion optimized for high-interaction environments, enterprise lobbies, and corporate labs. Equipped with active cognitive matrices, speech recognition, and spatial awareness.",
      features: [
        "Natural language voice command system",
        "Facial and biometric identity tracking",
        "Adaptive collision mapping algorithms",
        "Auto-charging dock return sequence",
      ],
      specs: [
        { label: "ACCURACY", value: "±0.05 MM", sub: "POSITION LOCK", icon: Crosshair },
        { label: "VISION", value: "3D MULTI-CAM", sub: "SPATIAL RESOLVE", icon: Eye },
        { label: "SAFETY RATING", value: "PLd CAT.3", sub: "ISO COMPLIANT", icon: ShieldCheck },
        { label: "NAVIGATION", value: "SLAM 3D", sub: "REAL-TIME PATH", icon: Compass },
      ],
      cta: "Inquire AS_01 Leasing",
      // Slide reveal mask from right
      maskInitial: { clipPath: "inset(0% 0% 0% 100%)", opacity: 0, scale: 0.9, x: 60, filter: "blur(12px)" },
      maskAnimate: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1, x: 0, filter: "blur(0px)" },
      maskTransition: { type: "spring", stiffness: 45, damping: 15, delay: 0.1 }
    },
    {
      id: "product-3",
      title: "Industrial Inspection Robot",
      model: "MODEL // IP_05",
      image: leftFacingRobo,
      desc: "Built to execute automated thermal inspections, gas auditing, and detailed facility monitoring. The IP-05 operates inside hazardous zones, climbing stairs and reporting real-time structural audits.",
      features: [
        "LiDAR 3D spatial reconstruction mapping",
        "Infrared multi-spectral thermal inspection camera",
        "Remote operations via high-integrity mesh network",
        "Stair-climbing tread-chassis alignment",
      ],
      specs: [
        { label: "PAYLOAD", value: "15 KG", sub: "MAX CAPACITY", icon: Zap },
        { label: "REACH", value: "1.20 M", sub: "ARM EXTENSION", icon: Compass },
        { label: "BATTERY", value: "10 HOURS", sub: "ENDURANCE", icon: Battery },
        { label: "SAFETY RATING", value: "IP67 RATED", sub: "INGRESS SHIELD", icon: ShieldCheck },
      ],
      cta: "Schedule IP_05 Audit",
      // Slide reveal mask from bottom
      maskInitial: { clipPath: "inset(100% 0% 0% 0%)", opacity: 0, scale: 0.88, y: 80, filter: "blur(12px)" },
      maskAnimate: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, scale: 1, y: 0, filter: "blur(0px)" },
      maskTransition: { type: "spring", stiffness: 45, damping: 15, delay: 0.1 }
    }
  ];

  return (
    <div ref={containerRef} id="products" className="relative bg-[#080808] overflow-hidden">
      
      {/* Background Parallax Grid Overlay */}
      <motion.div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, #FF7A00, #FF7A00 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #FF7A00, #FF7A00 1px, transparent 1px, transparent 40px)",
          y: bgY,
          rotate: gridRotate
        }}
      />

      {/* Floating Particles in Background */}
      <BackgroundParticles />

      {/* Alternating Viewport Sections */}
      {products.map((p, index) => {
        const isEven = index % 2 === 0;

        return (
          <section
            key={p.id}
            className="relative min-h-screen py-24 px-4 md:px-8 flex items-center border-b border-white/5"
          >
            {/* Ambient moving glow behind robot */}
            <motion.div
              className={`absolute h-[500px] w-[500px] md:h-[700px] md:w-[700px] rounded-full blur-[140px] pointer-events-none opacity-25 z-0 ${
                isEven ? "right-[5%] lg:right-[10%]" : "left-[5%] lg:left-[10%]"
              }`}
              style={{
                background: "radial-gradient(circle, rgba(255,122,0,0.35) 0%, transparent 70%)",
                y: glowY
              }}
            />

            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
              
              {/* Product Visual Area - Alternating columns */}
              <div className={`flex justify-center items-center ${!isEven ? "lg:order-2" : ""}`}>
                <div className="relative w-full max-w-[550px] aspect-square flex justify-center items-center">
                  
                  {/* Concentric Technical HUD Rings behind robot */}
                  <div className="absolute inset-0 rounded-full border border-white/5 pointer-events-none" />
                  <div className="absolute inset-8 rounded-full border border-[#FF7A00]/10 border-dashed pointer-events-none animate-[spin_24s_linear_infinite]" />
                  <div className="absolute inset-16 rounded-full border border-white/5 pointer-events-none" />
                  
                  {/* Outer circle layout dots */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#FF7A00] shadow-[0_0_8px_#FF7A00]" />
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#FF7A00] shadow-[0_0_8px_#FF7A00]" />

                  {/* Cinematic Fade-In-Slide Robot */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ type: "spring", stiffness: 50, damping: 15 }}
                    className="relative w-full h-full flex items-center justify-center"
                  >
                    {p.isVideo ? (
                      <ProductVideo src={p.video} index={index} />
                    ) : (
                      <motion.img
                        src={p.image}
                        alt={p.title}
                        className="max-h-[85%] max-w-[85%] object-contain filter drop-shadow-[0_16px_48px_rgba(0,0,0,0.75)]"
                        animate={{ y: [-15, 15, -15] }}
                        transition={{
                          duration: 6 + index,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    )}
                  </motion.div>
                </div>
              </div>

              {/* Product Info Block */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8"
              >
                <div className="space-y-3">
                  <span className="inline-block px-2.5 py-0.5 border border-[#FF7A00]/40 bg-[#FF7A00]/10 rounded-[2px] text-[9px] font-orbitron font-bold uppercase tracking-widest text-[#FF7A00]">
                    {p.model}
                  </span>
                  <h3 className="font-orbitron font-black text-3xl md:text-5xl lg:text-6xl text-white uppercase tracking-tight leading-[1.05]">
                    {p.title}
                  </h3>
                </div>

                <p className="text-[#A7A7A7] font-space text-[15px] md:text-base font-light leading-relaxed">
                  {p.desc}
                </p>

                {/* Bullet list of key features */}
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {p.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-[13px] text-[#E5E5E5] font-space font-light">
                      <span className="text-[#FF7A00] font-mono mt-1">●</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Specs grids with glow on hover */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-white/5 pt-6">
                  {p.specs.map((spec) => {
                    const Icon = spec.icon;
                    return (
                      <motion.div 
                        key={spec.label} 
                        whileHover={{ y: -3 }}
                        className="bg-[#111111]/40 border border-white/5 p-4 rounded-[4px] backdrop-blur-sm transition-all duration-300 hover:border-[#FF7A00]/30 hover:shadow-[0_0_15px_rgba(255,122,0,0.15)]"
                      >
                        <div className="text-[#FF7A00] mb-2">
                          <Icon size={16} strokeWidth={1.5} />
                        </div>
                        <span className="text-[8px] font-mono text-[#6c6c6c] uppercase block tracking-wider mb-1">
                          {spec.label}
                        </span>
                        <span className="text-xs font-orbitron font-bold text-white tracking-wide block">
                          {spec.value}
                        </span>
                        <span className="text-[8px] font-mono text-[#8c8c8c] block mt-0.5">
                          {spec.sub}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Interactive CTA */}
                <div className="pt-2">
                  <a
                    href="#contact"
                    className="group relative inline-flex min-h-12 items-center justify-center gap-2 border border-[#FF7A00]/50 bg-[#FF7A00]/10 px-8 text-white font-orbitron text-xs font-black tracking-widest uppercase transition duration-300 hover:bg-[#FF7A00] hover:text-black hover:shadow-[0_0_28px_rgba(255,122,0,0.45)] rounded-[4px] overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      {p.cta}
                      <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </div>
              </motion.div>

            </div>
          </section>
        );
      })}

      {/* CLIMAX: SPECIAL FACE-OFF SECTION */}
      <section className="relative min-h-screen py-24 px-4 md:px-8 flex items-center justify-center border-b border-white/5">
        
        {/* Soft vignette vignette background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808] z-10 pointer-events-none" />

        {/* Large Glowing Orange Ring behind both robots */}
        <div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[450px] md:h-[650px] md:w-[650px] rounded-full blur-[10px] pointer-events-none opacity-30 z-0"
          style={{
            border: "1.5px solid #FF7A00",
            boxShadow: "0 0 60px rgba(255,122,0,0.3), inset 0 0 60px rgba(255,122,0,0.3)"
          }}
        />

        <div className="max-w-7xl mx-auto w-full relative z-20 flex flex-col items-center">
          
          {/* Movie Poster Grid layout */}
          {/* Columns are structured: LEFT ROBOT (Empty space on mobile) | CENTER TEXT | RIGHT ROBOT (Empty space on mobile) */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_450px_1fr] gap-8 items-center w-full min-h-[80vh]">
            
            {/* Left Robot Spacer / Left side of layout */}
            <div className="hidden lg:block h-full relative" />

            {/* Center Content Column */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8 text-center bg-[#080808]/85 border border-white/10 p-8 rounded-[6px] backdrop-blur-md shadow-[0_16px_48px_rgba(0,0,0,0.7)] ring-1 ring-white/5 relative z-35 max-w-[460px] mx-auto"
            >
              <div className="space-y-3">
                <span className="inline-block px-2.5 py-0.5 border border-[#FF7A00]/40 bg-[#FF7A00]/10 rounded-[2px] text-[9px] font-orbitron font-bold uppercase tracking-widest text-[#FF7A00]">
                  MODEL // CR_08
                </span>
                <h3 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight leading-none">
                  Collaborative
                  <br />
                  <span className="text-[#FF7A00] drop-shadow-[0_0_12px_rgba(255,122,0,0.3)]">Robotics Platform</span>
                </h3>
              </div>

              <p className="text-[#A7A7A7] font-space text-xs md:text-sm font-light leading-relaxed">
                Built for seamless human-robot collaboration. The CR-08 combines advanced perception, real-time trajectory planning, and ISO-grade safety to work safely alongside factory operators.
              </p>

              {/* Specs checklist */}
              <div className="grid grid-cols-2 gap-2 text-left border-y border-white/5 py-4 font-mono text-[9px]">
                <div className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#FF7A00]" />
                  <span>PAYLOAD: 20 KG</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#FF7A00]" />
                  <span>SAFETY: PLd CAT.3</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#FF7A00]" />
                  <span>ACTUATION: ZERO-G</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#FF7A00]" />
                  <span>INTERFACE: ROS2</span>
                </div>
              </div>

              {/* Interactive CTA */}
              <div className="pt-2">
                <a
                  href="#contact"
                  className="group relative w-full inline-flex min-h-12 items-center justify-center gap-2 bg-[#FF7A00] text-[#080808] font-orbitron text-xs font-black tracking-widest uppercase transition duration-300 hover:bg-[#ff8b26] hover:shadow-[0_0_24px_rgba(255,122,0,0.45)] rounded-[4px] overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Request CR_08 Pilot
                    <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </div>
            </motion.div>

            {/* Right Robot Spacer / Right side of layout */}
            <div className="hidden lg:block h-full relative" />

          </div>
        </div>

        {/* Absolute Centered Double-Robot Image Layer representing the faceOff_Robo png render */}
        {/* We place it centered behind/inside the layout, scaled to 80% viewport height and floating slowly */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, filter: "circle(0% at 50% 50%)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "circle(100% at 50% 50%)" }}
          viewport={{ once: true, margin: "-150px" }}
          transition={{ type: "spring", stiffness: 35, damping: 14, delay: 0.1 }}
          className="absolute inset-x-0 bottom-0 top-0 z-15 flex justify-center items-center pointer-events-none"
        >
          <motion.img
            src={faceOffRobo}
            alt="Collaborative Robotics Platform Face Off View"
            className="h-[80vh] max-h-[85vh] w-auto object-contain filter drop-shadow-[0_16px_48px_rgba(0,0,0,0.8)]"
            animate={{ y: [-10, 10, -10] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

      </section>

    </div>
  );
}
