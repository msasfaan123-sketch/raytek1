import { motion } from "framer-motion";
import AboutRobotCanvas from "./AboutRobotCanvas";

export default function AboutSection({ customizer }) {
  const stats = [
    { value: "10+", label: "Years Experience", tag: "EST_2016" },
    { value: "100+", label: "Projects", tag: "SHIPPED" },
    { value: "25+", label: "Enterprise Clients", tag: "GLOBAL_PARTNERS" },
    { value: "99.9%", label: "System Reliability", tag: "SLA_OK" },
  ];

  return (
    <section id="about" className="relative min-h-screen bg-[#080808] border-b border-white/5 py-24 px-4 md:px-8 overflow-hidden flex items-center">
      {/* Technical Grid Background */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, var(--accent-glow) 0px, transparent 1px),
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "120px 120px, 40px 40px, 40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left Column: Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8"
        >
          <div className="space-y-3">
            <span className="inline-block px-2.5 py-0.5 border border-[var(--accent-color)]/40 bg-[var(--accent-color)]/10 rounded-[2px] text-[9px] font-orbitron font-bold uppercase tracking-widest text-[var(--accent-color)]">
              [ OVERVIEW // SEC_02 ]
            </span>
            <h2 className="font-orbitron font-black text-3xl md:text-5xl lg:text-6xl text-white uppercase leading-[1.1] tracking-tight">
              Engineering Tomorrow's
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E5E5E5] to-[var(--accent-color)]">
                Intelligent Machines
              </span>
            </h2>
          </div>

          <div className="space-y-4 text-[#A7A7A7] font-space text-[15px] md:text-base leading-relaxed font-light">
            <p>
              Raytek Robotics & AI Technologies develops enterprise-grade robotics, automation systems, and artificial intelligence solutions that solve real-world industrial challenges.
            </p>
            <p>
              We specialize in intelligent robotics, AI software, machine vision, embedded systems, automation engineering, and educational robotics platforms. Our mission is to bridge the gap between physical machinery and cognitive capability.
            </p>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-2 gap-4 pt-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
                className="group relative bg-[#111111]/40 border border-white/5 p-5 rounded-[4px] backdrop-blur-sm
                           hover:border-[var(--accent-color)]/30 hover:bg-[#111111]/70 transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
              >
                <div className="absolute top-2 right-2 text-[8px] font-mono text-white/20 group-hover:text-[var(--accent-color)]/40 transition-colors">
                  {stat.tag}
                </div>
                <div className="font-orbitron font-black text-2xl md:text-3xl text-white group-hover:text-[var(--accent-color)] transition-colors duration-300">
                  {stat.value}
                </div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#8C8C8C] mt-1.5">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Robot Render with radial glow */}
        <div className="relative flex justify-center items-center">
          {/* Radial Dynamic Glow behind robot */}
          <div 
            className="absolute h-[320px] w-[320px] md:h-[450px] md:w-[450px] rounded-full blur-[80px] pointer-events-none opacity-40"
            style={{
              background: "radial-gradient(circle, var(--accent-glow) 0%, rgba(var(--accent-color-rgb), 0.05) 50%, transparent 70%)"
            }}
          />
          
          {/* Circular HUD lines */}
          <div className="absolute h-[280px] w-[280px] md:h-[400px] md:w-[400px] rounded-full border border-white/5 border-dashed animate-[spin_40s_linear_infinite] pointer-events-none" />
          <div className="absolute h-[320px] w-[320px] md:h-[460px] md:w-[460px] rounded-full border border-[var(--accent-color)]/10 pointer-events-none" />

          {/* Robot 3D Canvas Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-[280px] sm:w-[350px] md:w-[420px] lg:w-[480px] aspect-square flex items-center justify-center select-none"
          >
            {/* Real interactive 3D robot model canvas */}
            <AboutRobotCanvas customizer={customizer} />
          </motion.div>
        </div>

      </div>
    </section>
  );
}

