import { motion } from "framer-motion";
import { ShieldCheck, Brain, Cog, Grid, Landmark, Headset } from "lucide-react";

export default function WhyChooseRaytekSection() {
  const points = [
    {
      icon: ShieldCheck,
      title: "Enterprise Grade Engineering",
      desc: "Rigorous thermal management, ingress protection testing, and finite element stress analysis ensure our physical systems withstand decades of industrial operation.",
      tag: "CORE_ENG",
      metric: "IP67 CERTIFIED"
    },
    {
      icon: Brain,
      title: "AI Expertise",
      desc: "Proprietary deep reinforcement models and machine vision networks designed, validated, and optimized by our in-house pioneers in physical autonomy.",
      tag: "CORE_AI",
      metric: "98 ZFLOPS COMPUTATION"
    },
    {
      icon: Cog,
      title: "Industrial Automation",
      desc: "Native compliance with global PLC buses, safe torque monitoring, fail-safe watchdogs, and ISO hardware machinery security safety standards.",
      tag: "CORE_IND",
      metric: "ISO 13849 COMPLIANT"
    },
    {
      icon: Grid,
      title: "Scalable Architecture",
      desc: "Decentralized, modular edge architectures built on standard API buses that support zero-downtime hot-swapping and rapid fleet expansions.",
      tag: "CORE_NET",
      metric: "ZERO DOWNTIME HOT-SWAP"
    },
    {
      icon: Landmark,
      title: "Research Driven",
      desc: "Continuous technological lineage backed by direct lab pipelines and research collaborations with elite global academic institutions.",
      tag: "CORE_RSD",
      metric: "50+ INDUSTRIAL PATENTS"
    },
    {
      icon: Headset,
      title: "Dedicated Support",
      desc: "Round-the-clock remote diagnostics, quick hardware deployment response times, and preventative maintenance updates to minimize downtime.",
      tag: "CORE_SUP",
      metric: "24/7 SLA RESPONSE"
    }
  ];

  return (
    <section id="talent" className="relative min-h-screen bg-[#0b0b0b] border-b border-white/5 py-24 px-4 md:px-8 overflow-hidden flex flex-col justify-center">
      {/* Background technical radar target circle */}
      <div className="absolute left-[10%] top-[30%] h-[500px] w-[500px] rounded-full border border-white/5 pointer-events-none select-none z-0">
        <div className="absolute inset-10 rounded-full border border-dashed border-white/5" />
        <div className="absolute inset-24 rounded-full border border-white/5" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <span className="inline-block px-2.5 py-0.5 border border-[#FF7A00]/40 bg-[#FF7A00]/10 rounded-[2px] text-[9px] font-orbitron font-bold uppercase tracking-widest text-[#FF7A00]">
            [ ADVANTAGE ANALYSIS // SEC_07 ]
          </span>
          <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight">
            Why Choose Raytek
          </h2>
          <p className="text-[#8C8C8C] font-mono text-[11px] uppercase tracking-widest max-w-xl mx-auto">
            SYSTEM CRITICAL RELIABILITY &amp; PHYSICAL AUTONOMY
          </p>
        </div>

        {/* 6 Grid points animating into view */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((point, idx) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: "easeOut" }}
                className="group relative bg-[#111111]/50 border border-white/10 rounded-[6px] p-6 backdrop-blur-md
                           shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-[#FF7A00]/30 hover:bg-[#111111]/80"
              >
                {/* HUD Top border glow line */}
                <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#FF7A00]/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                {/* Header Row */}
                <div className="flex justify-between items-center mb-6">
                  <div className="h-10 w-10 rounded-[4px] border border-white/10 bg-[#161616] flex items-center justify-center text-[#FF7A00] group-hover:bg-[#FF7A00]/10 group-hover:border-[#FF7A00]/25 transition-all duration-300">
                    <Icon size={18} strokeWidth={1.75} />
                  </div>
                  <span className="text-[9px] font-mono text-[#8C8C8C] bg-white/5 px-2 py-0.5 rounded-[2px]">
                    {point.tag}
                  </span>
                </div>

                {/* Text Details */}
                <h3 className="font-orbitron font-bold text-base text-white mb-3 tracking-wide">
                  {point.title}
                </h3>
                
                <p className="text-[#A7A7A7] text-[13px] font-space font-light leading-relaxed mb-6">
                  {point.desc}
                </p>

                {/* Dynamic Telemetry Status */}
                <div className="border-t border-white/5 pt-4 mt-auto flex justify-between items-center text-[8px] font-mono text-[#6c6c6c]">
                  <span>METRIC //</span>
                  <span className="text-[#FF7A00] font-semibold">{point.metric}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
