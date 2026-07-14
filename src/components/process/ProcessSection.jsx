import { motion } from "framer-motion";
import { Search, PenTool, Brackets, ShieldAlert, Rocket, HeartHandshake } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      phase: "01",
      title: "Discovery & Feasibility",
      icon: Search,
      timeframe: "WEEKS 1 - 2",
      desc: "Deep analysis of operational environments, payload parameters, workspace constraints, and protocol alignment for robotic deployment.",
      milestone: "FEASIBILITY REPORT APPROVED"
    },
    {
      phase: "02",
      title: "Design & Kinematic Simulation",
      icon: PenTool,
      timeframe: "WEEKS 3 - 6",
      desc: "Full CAD drafting, finite element analysis structural modeling, and virtual environment simulation tests of joint trajectories and actuators.",
      milestone: "SIMULATION COMPILATION SHIPPED"
    },
    {
      phase: "03",
      title: "Hardware & Software Build",
      icon: Brackets,
      timeframe: "WEEKS 7 - 12",
      desc: "Precision manufacturing of alloy structures, wiring of high-torque actuators, sensor calibration, and integration of the ROS2 core system.",
      milestone: "PHYSICAL ASSEMBLE COMPLETED"
    },
    {
      phase: "04",
      title: "Testing & Quality Assurance",
      icon: ShieldAlert,
      timeframe: "WEEKS 13 - 15",
      desc: "Environmental stress chamber analysis, ingress testing, safety system watchdog checks, and collision detection auditing in real-world scenarios.",
      milestone: "ISO SAFETY COMPLIANCE CONFIRMED"
    },
    {
      phase: "05",
      title: "Site Deployment & Integration",
      icon: Rocket,
      timeframe: "WEEK 16",
      desc: "On-site installation, local fleet integration, PLC master configuration, operator training, and autonomous validation sequences.",
      milestone: "SYSTEM LIVE SCAN ACTIVE"
    },
    {
      phase: "06",
      title: "Ongoing Support & SLAs",
      icon: HeartHandshake,
      timeframe: "ONGOING",
      desc: "Over-the-air firmware upgrades, proactive diagnostic telemetry tracking, and guaranteed hardware response windows to maintain absolute uptime.",
      milestone: "99.9% UPTIME METRIC ACHIEVED"
    }
  ];

  return (
    <section id="demo" className="relative min-h-screen bg-[#080808] border-b border-white/5 py-24 px-4 md:px-8 overflow-hidden flex flex-col justify-center">
      {/* Background glowing gradients */}
      <div 
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] rounded-full blur-[160px] pointer-events-none opacity-10"
        style={{
          background: "radial-gradient(circle, rgba(255, 122, 0, 0.25) 0%, transparent 70%)"
        }}
      />

      <div className="max-w-5xl mx-auto w-full relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <span className="inline-block px-2.5 py-0.5 border border-[#FF7A00]/40 bg-[#FF7A00]/10 rounded-[2px] text-[9px] font-orbitron font-bold uppercase tracking-widest text-[#FF7A00]">
            [ PIPELINE PROTOCOL // SEC_08 ]
          </span>
          <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight">
            Development Process
          </h2>
          <p className="text-[#8C8C8C] font-mono text-[11px] uppercase tracking-widest max-w-xl mx-auto">
            SYSTEM ARCHITECTURE LIFECYCLE PIPELINE
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Timeline Center line (Orange glowing connection line) */}
          <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-white/5 pointer-events-none">
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full bg-gradient-to-b from-[#FF7A00] to-[#FF7A00]/20 shadow-[0_0_8px_#FF7A00]"
            />
          </div>

          {/* Timeline Steps */}
          <div className="space-y-12">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 0;

              return (
                <div key={step.phase} className="relative flex flex-col md:flex-row items-start md:justify-between">
                  {/* Timeline bullet indicator */}
                  <div className="absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-4 z-20 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="h-[20px] w-[20px] rounded-full bg-[#080808] border-2 border-[#FF7A00] flex items-center justify-center shadow-[0_0_10px_rgba(255,122,0,0.5)]"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-[#FF7A00]" />
                    </motion.div>
                  </div>

                  {/* Left spacer for desktop grid spacing */}
                  <div className={`hidden md:block w-[45%] ${isEven ? "order-1" : "order-3"}`} />

                  {/* Step Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full md:w-[45%] bg-[#111111]/70 border border-white/10 rounded-[6px] p-6 backdrop-blur-md 
                               shadow-[0_8px_32px_rgba(0,0,0,0.45)] ring-1 ring-white/5 relative z-10 
                               flex-col justify-between group overflow-hidden transition-all duration-300
                               hover:border-[#FF7A00]/30 ${isEven ? "order-3" : "order-1"} pl-12 md:pl-6`}
                  >
                    {/* Background Phase Number */}
                    <div className="absolute top-2 right-4 text-[42px] font-orbitron font-black text-white/[0.02] group-hover:text-[#FF7A00]/[0.03] transition-colors pointer-events-none select-none">
                      PH_{step.phase}
                    </div>

                    {/* Top row */}
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-[4px] border border-white/10 bg-[#161616] flex items-center justify-center text-[#FF7A00] group-hover:bg-[#FF7A00]/10 transition-colors duration-300">
                          <Icon size={16} strokeWidth={1.75} />
                        </div>
                        <h3 className="font-orbitron font-bold text-base text-white">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    {/* Timeframe HUD element */}
                    <div className="text-[9px] font-mono text-[#FF7A00] tracking-widest mb-3 uppercase">
                      TIMEFRAME: {step.timeframe}
                    </div>

                    <p className="text-[#A7A7A7] text-[13px] font-space font-light leading-relaxed mb-4">
                      {step.desc}
                    </p>

                    {/* Milestone validation footer */}
                    <div className="border-t border-white/5 pt-3 mt-4 flex justify-between items-center text-[8px] font-mono text-[#6c6c6c]">
                      <span>MILESTONE //</span>
                      <span className="text-[#E5E5E5] font-semibold">{step.milestone}</span>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
