import { motion } from "framer-motion";
import { Factory, Cpu, Eye, GraduationCap, HeartPulse, Building2, ArrowUpRight } from "lucide-react";

export default function SolutionsSection() {
  const solutions = [
    {
      icon: Factory,
      title: "Industrial Robotics",
      desc: "Heavy-duty autonomous arms, mobile platforms, and end-effectors engineered for high-precision manufacturing, assembly, and harsh environment operations.",
      model: "RT-IND // V4.2",
      bus: "EtherCAT / ROS2",
      payload: "UP TO 250KG"
    },
    {
      icon: Cpu,
      title: "AI Automation",
      desc: "Edge-intelligent orchestration software driving predictive scheduling, multi-agent fleet coordination, and self-learning trajectory optimizations.",
      model: "RT-CORE // AI_V2",
      bus: "ZeroMQ / Python",
      payload: "NATIVE CLOUD"
    },
    {
      icon: Eye,
      title: "Machine Vision",
      desc: "Sub-millimeter multi-spectral spatial detection networks utilizing structured light and neural inference for sorting, defect auditing, and absolute safety zoning.",
      model: "RT-VISION // L4",
      bus: "GigE / OpenCV",
      payload: "120 FPS SCAN"
    },
    {
      icon: GraduationCap,
      title: "Education Labs",
      desc: "Advanced miniature humanoid rigs, kinematic sandboxes, and curriculum frameworks designed for elite collegiate labs and engineering R&D.",
      model: "RT-EDU // LITE",
      bus: "USB-C / ROS2",
      payload: "DESKTOP SCALE"
    },
    {
      icon: HeartPulse,
      title: "Healthcare Robotics",
      desc: "Sanitized assistive cobots, telemedicine hubs, and intelligent micro-manipulators designed under stringent medical-grade reliability standards.",
      model: "RT-MED // S1",
      bus: "CANopen / RTOS",
      payload: "ISO CLASS 5"
    },
    {
      icon: Building2,
      title: "Smart City Systems",
      desc: "Autonomous campus shuttles, facility patrol units, and environment inspection rovers integrating real-time mesh networks and active sensor arrays.",
      model: "RT-CITY // GRID",
      bus: "5G / MQTT",
      payload: "IP67 RATED"
    }
  ];

  return (
    <section id="solutions" className="relative min-h-screen bg-[#0b0b0b] border-b border-white/5 py-24 px-4 md:px-8 overflow-hidden flex flex-col justify-center">
      {/* Background radial highlight */}
      <div 
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full blur-[140px] pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(255, 122, 0, 0.3) 0%, transparent 70%)"
        }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <span className="inline-block px-2.5 py-0.5 border border-[#FF7A00]/40 bg-[#FF7A00]/10 rounded-[2px] text-[9px] font-orbitron font-bold uppercase tracking-widest text-[#FF7A00]">
            [ SYSTEMS &amp; SERVICES // SEC_03 ]
          </span>
          <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight">
            Our Solutions
          </h2>
          <p className="text-[#8C8C8C] font-mono text-[11px] uppercase tracking-widest max-w-xl mx-auto">
            DEPLOYABLE COGNITIVE HARDWARE PLATFORMS
          </p>
        </div>

        {/* Grid of 6 Premium Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8 }}
                className="group relative rounded-[6px] border border-white/10 bg-[#111111]/70 p-6 backdrop-blur-md 
                           shadow-[0_8px_32px_rgba(0,0,0,0.45)] ring-1 ring-white/5 overflow-hidden transition-all duration-300
                           hover:border-[#FF7A00]/40 hover:shadow-[0_0_30px_rgba(255,122,0,0.18)]"
              >
                {/* Diagonal glass reflection hover effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none" />

                {/* Top Telemetry Header */}
                <div className="flex justify-between items-start mb-6 border-b border-white/5 pb-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-[#FF7A00] tracking-wider uppercase block">
                      {item.model}
                    </span>
                    <h3 className="font-orbitron font-bold text-lg text-white group-hover:text-white transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>
                  <div className="h-10 w-10 rounded-[4px] border border-white/10 bg-[#1a1a1a] flex items-center justify-center text-[#FF7A00] group-hover:border-[#FF7A00]/40 group-hover:bg-[#FF7A00]/5 transition-all duration-300">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Description */}
                <p className="text-[#A7A7A7] text-[13px] leading-relaxed font-space font-light mb-8 min-h-[60px]">
                  {item.desc}
                </p>

                {/* Bottom Specifications HUD bar */}
                <div className="grid grid-cols-2 gap-2 border-t border-white/5 pt-4 mt-auto">
                  <div className="bg-black/40 border border-white/5 px-3 py-2 rounded-[2px] font-mono">
                    <span className="text-[8px] text-[#6c6c6c] uppercase block tracking-wider">PROTOCOL</span>
                    <span className="text-[10px] text-[#E5E5E5] font-semibold">{item.bus}</span>
                  </div>
                  <div className="bg-black/40 border border-white/5 px-3 py-2 rounded-[2px] font-mono">
                    <span className="text-[8px] text-[#6c6c6c] uppercase block tracking-wider">SPECIFICATION</span>
                    <span className="text-[10px] text-[#E5E5E5] font-semibold">{item.payload}</span>
                  </div>
                </div>

                {/* Subtle bottom arrow accent */}
                <div className="absolute bottom-2 right-2 text-white/10 group-hover:text-[#FF7A00]/60 transition-colors pointer-events-none">
                  <ArrowUpRight size={14} />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
