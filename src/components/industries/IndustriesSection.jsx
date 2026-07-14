import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, Factory, HeartPulse, GraduationCap, ShieldAlert, Landmark, Beaker, Car, Zap } from "lucide-react";

export default function IndustriesSection() {
  const scrollContainerRef = useRef(null);

  const industries = [
    {
      title: "Manufacturing",
      code: "IND_01 // MANUF",
      icon: Factory,
      metric: "Efficiency: +34%",
      desc: "Autonomous assembly pipelines, real-time pick-and-place robots, and smart inventory loaders operating 24/7."
    },
    {
      title: "Healthcare",
      code: "IND_02 // MED",
      icon: HeartPulse,
      metric: "Surgical Accuracy: 99%",
      desc: "Sanitized assistive surgical cobots, robotic transport grids, and remote diagnostics nodes in sterile rooms."
    },
    {
      title: "Education",
      code: "IND_03 // ACAD",
      icon: GraduationCap,
      metric: "Active Labs: 150+",
      desc: "Providing universities with modular kinematics rigs and ROS-based platforms for training next-gen AI developers."
    },
    {
      title: "Defense",
      code: "IND_04 // DEF",
      icon: ShieldAlert,
      metric: "Fail-Safe: MIL-STD",
      desc: "High-integrity facility inspection rovers, automated heavy cargo transporters, and secure network infrastructure."
    },
    {
      title: "Government",
      code: "IND_05 // GOV",
      icon: Landmark,
      metric: "Uptime: 99.99%",
      desc: "Smart facility administration support, high-availability hardware grids, and autonomous monitoring systems."
    },
    {
      title: "Research",
      code: "IND_06 // R&D",
      icon: Beaker,
      metric: "Compute: 15 PFLOPS",
      desc: "Open-source ROS integration rigs, cognitive software development environments, and modular robotic sensors."
    },
    {
      title: "Automotive",
      code: "IND_07 // AUTO",
      icon: Car,
      metric: "Tact Time: 12.8s",
      desc: "Heavy pallet positioning AMR fleets, high-tolerance welding arms, and intelligent paint vision audits."
    },
    {
      title: "Energy",
      code: "IND_08 // PWR",
      icon: Zap,
      metric: "Risk Index: -75%",
      desc: "Offshore platform autonomous monitoring, grid line inspection systems, and high-voltage safety auditing rovers."
    }
  ];

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  return (
    <section id="industries" className="relative min-h-screen bg-[#080808] border-b border-white/5 py-24 px-4 md:px-8 overflow-hidden flex flex-col justify-center">
      {/* Background HUD Matrix logo overlay */}
      <div className="absolute right-0 bottom-0 pointer-events-none select-none z-0 opacity-[0.02] text-[18vw] font-orbitron font-black leading-none tracking-widest text-[#FF7A00]">
        GRID_IND
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-block px-2.5 py-0.5 border border-[#FF7A00]/40 bg-[#FF7A00]/10 rounded-[2px] text-[9px] font-orbitron font-bold uppercase tracking-widest text-[#FF7A00]">
              [ ENTERPRISE DEPLOYMENTS // SEC_04 ]
            </span>
            <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight">
              Industries We Serve
            </h2>
            <p className="text-[#8C8C8C] font-mono text-[11px] uppercase tracking-widest">
              DEPLOYED PHYSICAL AGENTS ACROSS MULTIPLE GLOBAL MARKETS
            </p>
          </div>

          {/* Slider controls */}
          <div className="flex gap-2">
            <button 
              onClick={scrollLeft}
              className="h-10 w-10 rounded-[4px] border border-white/10 bg-[#111111]/80 flex items-center justify-center text-white transition-all duration-300 hover:border-[#FF7A00]/50 hover:bg-[#FF7A00]/10"
              aria-label="Scroll left"
            >
              <ArrowLeft size={16} />
            </button>
            <button 
              onClick={scrollRight}
              className="h-10 w-10 rounded-[4px] border border-white/10 bg-[#111111]/80 flex items-center justify-center text-white transition-all duration-300 hover:border-[#FF7A00]/50 hover:bg-[#FF7A00]/10"
              aria-label="Scroll right"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Scroll Container */}
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-6 pb-8 pt-4 no-scrollbar snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="flex-shrink-0 w-[290px] md:w-[340px] snap-start relative rounded-[6px] border border-white/10 
                           bg-[#111111]/60 p-6 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.45)] ring-1 ring-white/5 
                           flex flex-col justify-between group overflow-hidden transition-all duration-300 hover:border-[#FF7A00]/30 hover:bg-[#111111]/80"
              >
                {/* HUD background scanning lines */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 bg-repeat bg-center"
                     style={{
                       backgroundImage: "repeating-linear-gradient(0deg, #FF7A00, #FF7A00 1px, transparent 1px, transparent 4px)"
                     }}
                />

                <div className="space-y-6">
                  {/* Top Bar info */}
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="text-[#8c8c8c]">{ind.code}</span>
                    <span className="text-[#FF7A00] font-bold bg-[#FF7A00]/10 px-2 py-0.5 rounded-[2px]">{ind.metric}</span>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-[4px] border border-white/10 bg-[#161616] flex items-center justify-center text-[#E5E5E5] group-hover:text-[#FF7A00] group-hover:border-[#FF7A00]/30 transition-all duration-300">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                    <h3 className="font-orbitron font-bold text-lg text-white">
                      {ind.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-[#A7A7A7] text-[13px] font-space font-light leading-relaxed">
                    {ind.desc}
                  </p>
                </div>

                {/* Technical HUD accent layout border */}
                <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-[8px] font-mono text-[#6c6c6c]">
                  <span>SYSTEM_STATUS: INTEGRATED</span>
                  <span>NODE_0{idx + 1}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
