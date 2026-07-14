import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  const testimonials = [
    {
      name: "Dr. Elena Rostova",
      role: "VP of Operations",
      company: "BioGrid Healthcare",
      logo: "[ BIO // GRID ]",
      quote: "Integrating Raytek's sterile robot arm platforms into our labs cut processing latency by 45%. The ISO cleanliness class compliance and precision path control are unparalleled in medical robotics.",
      telemetry: "STABILITY Index: 99.98% // DEPLOYED: S1_COBOTS"
    },
    {
      name: "Marcus Vance",
      role: "CTO",
      company: "Apex Manufacturing",
      logo: "[ APEX // MFG ]",
      quote: "Raytek's humanoid platforms have integrated seamlessly with our existing EtherCAT/ROS2 buses. They handle repetitive hazardous sorting task blocks safely, protecting our assembly crew.",
      telemetry: "AUTONOMY: LEVEL_5 // FLEET: 12 HR_02 UNITS"
    },
    {
      name: "Prof. Alan Chen",
      role: "Director of Lab Engineering",
      company: "Academic R&D Labs",
      logo: "[ ACAD // R&D ]",
      quote: "The education labs from Raytek are the benchmark for robotics education. Our researchers compile and test complex RL vision models directly on hardware without core driver friction.",
      telemetry: "COMPUTE NODES: ACTIVE // ROS2 INTEGRATED"
    },
    {
      name: "Sarah Jenkins",
      role: "Infrastructure Lead",
      company: "NeoCity Group",
      logo: "[ NEO // CITY ]",
      quote: "Our campus mesh patrol networks, backed by Raytek's environment inspection rovers, have run autonomously for a year without single-point failures. Excellent mechanical support.",
      telemetry: "SIGNAL STABILITY: 99.99% // NODES: SECURE"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="relative min-h-[80vh] bg-[#0b0b0b] border-b border-white/5 py-24 px-4 md:px-8 overflow-hidden flex flex-col justify-center">
      {/* Background technical layout circles */}
      <div className="absolute right-[5%] top-[10%] h-[350px] w-[350px] rounded-full border border-white/5 pointer-events-none select-none z-0" />
      <div className="absolute left-[5%] bottom-[10%] h-[300px] w-[300px] rounded-full border border-[#FF7A00]/5 pointer-events-none select-none z-0" />

      <div className="max-w-4xl mx-auto w-full relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <span className="inline-block px-2.5 py-0.5 border border-[#FF7A00]/40 bg-[#FF7A00]/10 rounded-[2px] text-[9px] font-orbitron font-bold uppercase tracking-widest text-[#FF7A00]">
            [ CLIENT VERBAL AUDITS // SEC_09 ]
          </span>
          <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight">
            Testimonials
          </h2>
          <p className="text-[#8C8C8C] font-mono text-[11px] uppercase tracking-widest">
            VALUATION FROM ENTERPRISE DEPLOYMENTS
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full bg-[#111111]/70 border border-white/10 rounded-[6px] p-8 md:p-12 backdrop-blur-md 
                         shadow-[0_12px_40px_rgba(0,0,0,0.5)] ring-1 ring-white/5 relative flex flex-col justify-between"
            >
              {/* Quote icon accent */}
              <Quote className="absolute top-6 right-6 text-white/5 h-16 w-16 pointer-events-none" strokeWidth={1.5} />

              <div className="space-y-6">
                {/* Quote Text */}
                <p className="text-white text-base md:text-lg lg:text-xl font-space font-light italic leading-relaxed">
                  "{testimonials[index].quote}"
                </p>

                {/* Divider */}
                <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Client Info */}
                  <div className="space-y-1">
                    <div className="font-orbitron font-bold text-white text-sm">
                      {testimonials[index].name}
                    </div>
                    <div className="text-[11px] font-mono text-[#8C8C8C] uppercase tracking-wider">
                      {testimonials[index].role} — <span className="text-[#FF7A00]">{testimonials[index].company}</span>
                    </div>
                  </div>

                  {/* Logo Placeholder */}
                  <div className="font-orbitron font-black text-xs md:text-sm text-white/40 tracking-[0.2em] bg-white/5 px-4 py-2 rounded-[2px] border border-white/5 max-w-max select-none">
                    {testimonials[index].logo}
                  </div>
                </div>
              </div>

              {/* Lower Technical Telemetry info bar */}
              <div className="border-t border-white/5 pt-4 mt-6 flex justify-between items-center text-[8px] font-mono text-[#6c6c6c]">
                <span>TELEMETRY SCAN ACTIVE</span>
                <span>{testimonials[index].telemetry}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel indicators */}
        <div className="flex justify-center gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === idx 
                  ? "w-8 bg-[#FF7A00] shadow-[0_0_8px_#FF7A00]" 
                  : "w-2 bg-white/10 hover:bg-white/30"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
