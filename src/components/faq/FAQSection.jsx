import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "What software platforms are supported on Raytek robots?",
      a: "Our hardware features native compatibility with ROS2 (Robot Operating System) Humble/Iron, standard C++, and Python APIs. We also provide pre-packaged middleware wrappers for industrial PLCs via EtherCAT, Modbus, and PROFINET protocol buses.",
      tag: "API_COMPLIANCE"
    },
    {
      q: "Can we integrate proprietary AI models with Raytek hardware?",
      a: "Yes. The embedded computer modules on our robots (NVIDIA Jetson / custom edge computing units) feature direct support for TensorFlow, PyTorch, and TensorRT. You can load custom machine vision or neural network weights directly over our API pipelines.",
      tag: "AI_ORCHESTRATION"
    },
    {
      q: "What is your standard hardware warranty and SLA support model?",
      a: "We offer enterprise SLAs with 24/7 remote diagnostic diagnostics, OTA system firmware updates, and local technicians available for quick physical response windows. Standard contracts include preventative audits to guarantee 99.9% uptime metrics.",
      tag: "FLEET_SLA"
    },
    {
      q: "What safety certificates do your collaborative systems maintain?",
      a: "All collaborative arms and mobile platforms conform to ISO 13849-1 safety standards (up to PLd category 3 compliance). They feature redundant safe-torque monitoring, instant collision avoidance sensors, and soft skins.",
      tag: "SAFETY_AUDITS"
    },
    {
      q: "Are the robot platforms customizable for custom payloads?",
      a: "Yes. Our structural links and end-effectors are modular. We provide developer CAD models, mechanical adapter templates, and custom bus configurations (CANopen, USB-C) to let you mount custom sensor arrays or tools.",
      tag: "PHYSICAL_MODS"
    }
  ];

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="relative min-h-[80vh] bg-[#080808] border-b border-white/5 py-24 px-4 md:px-8 overflow-hidden flex flex-col justify-center">
      {/* Background technical line grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, #FF7A00, #FF7A00 1px, transparent 1px, transparent 20px)"
        }}
      />

      <div className="max-w-3xl mx-auto w-full relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <span className="inline-block px-2.5 py-0.5 border border-[#FF7A00]/40 bg-[#FF7A00]/10 rounded-[2px] text-[9px] font-orbitron font-bold uppercase tracking-widest text-[#FF7A00]">
            [ REGULATORY &amp; COMPLIANCE // SEC_10 ]
          </span>
          <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-[#8C8C8C] font-mono text-[11px] uppercase tracking-widest">
            TECHNICAL DOCUMENTATION AUDITS
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={faq.q}
                className="rounded-[6px] border border-white/10 bg-[#111111]/50 overflow-hidden backdrop-blur-sm transition-all duration-300 hover:border-[#FF7A00]/30"
              >
                {/* Header click bar */}
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <div className="space-y-2 pr-6">
                    <span className="text-[8px] font-mono text-[#FF7A00] tracking-widest uppercase">
                      [{faq.tag}]
                    </span>
                    <h3 className="font-orbitron font-bold text-sm md:text-base text-white tracking-wide">
                      {faq.q}
                    </h3>
                  </div>
                  <div className="flex-shrink-0 h-8 w-8 rounded-[4px] border border-white/5 bg-[#161616] flex items-center justify-center text-white/60 hover:text-white transition-colors">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>

                {/* Animated accordion panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-white/5 text-[#A7A7A7] font-space text-xs md:text-sm font-light leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
