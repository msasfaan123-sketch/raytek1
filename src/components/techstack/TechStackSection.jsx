import { motion } from "framer-motion";
import { Cpu, Network, Eye, MessagesSquare, ToyBrick, Terminal, Cable, Cloud, FileCode2, Code, FileText, Database } from "lucide-react";

export default function TechStackSection() {
  const techs = [
    { name: "Artificial Intelligence", category: "COGNITION", icon: Cpu, label: "NEURAL_NET", stat: "99.2% Acc" },
    { name: "Machine Learning", category: "ALGORITHMS", icon: Network, label: "REINFORCE_RL", stat: "12M Parameters" },
    { name: "Computer Vision", category: "PERCEPTION", icon: Eye, label: "SLAM_3D", stat: "3.2ms Latency" },
    { name: "Large Language Models", category: "NLP", icon: MessagesSquare, label: "TRANSFORMER", stat: "GPT_NEO_X" },
    { name: "ROS", category: "MIDDLEWARE", icon: ToyBrick, label: "ROS2_HUMBLE", stat: "DDS // RTPS" },
    { name: "Embedded Systems", category: "HARDWARE", icon: Terminal, label: "ARM_CORTEX", stat: "RTOS // BARE" },
    { name: "IoT", category: "MESH", icon: Cable, label: "MQTT_PROT", stat: "Edge Nodes" },
    { name: "Cloud Computing", category: "INFRASTRUCTURE", icon: Cloud, label: "AWS_HYBRID", stat: "Terraform" },
    { name: "Python", category: "LOGIC", icon: FileCode2, label: "PY_311", stat: "C-Bindings" },
    { name: "C++", category: "PERFORMANCE", icon: Code, label: "CPP_20", stat: "-O3 Optimized" },
    { name: "TensorFlow", category: "TRAINING", icon: FileText, label: "TF_CORE", stat: "CUDA v12.1" },
    { name: "OpenCV", category: "PROCESSING", icon: Database, label: "CV_MATRIX", stat: "GPU-Accelerated" }
  ];

  return (
    <section id="systems" className="relative min-h-screen bg-[#080808] border-b border-white/5 py-24 px-4 md:px-8 overflow-hidden flex flex-col justify-center">
      {/* Background grid texture overlay */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 122, 0, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 122, 0, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
      
      {/* Large radial lighting behind header */}
      <div 
        className="absolute left-1/2 top-[20%] -translate-x-1/2 h-[350px] w-[350px] rounded-full blur-[100px] pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(255, 122, 0, 0.3) 0%, transparent 70%)"
        }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <span className="inline-block px-2.5 py-0.5 border border-[#FF7A00]/40 bg-[#FF7A00]/10 rounded-[2px] text-[9px] font-orbitron font-bold uppercase tracking-widest text-[#FF7A00]">
            [ STACK ARCHITECTURE // SEC_06 ]
          </span>
          <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight">
            Technology Stack
          </h2>
          <p className="text-[#8C8C8C] font-mono text-[11px] uppercase tracking-widest max-w-xl mx-auto">
            ROBOTIC OPERATING MATRIX &amp; NEURAL INFRASTRUCTURE
          </p>
        </div>

        {/* 12 Glow Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {techs.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: idx * 0.04, ease: "easeOut" }}
                whileHover={{ scale: 1.02 }}
                className="group relative rounded-[4px] border border-white/5 bg-[#111111]/45 p-5 backdrop-blur-sm 
                           shadow-[0_4px_24px_rgba(0,0,0,0.55)] ring-1 ring-white/5 overflow-hidden transition-all duration-300
                           hover:border-[#FF7A00]/30 hover:bg-[#111111]/70"
              >
                {/* Custom Glowing backdrop on hover */}
                <div className="absolute inset-0 bg-radial-glow opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                     style={{
                       background: "radial-gradient(circle at 50% 50%, rgba(255,122,0,0.06) 0%, transparent 60%)"
                     }}
                />

                {/* Card Top: Categories & Metric */}
                <div className="flex justify-between items-start text-[8px] font-mono text-[#6c6c6c] mb-4">
                  <span className="uppercase tracking-wider">{tech.category}</span>
                  <span className="text-[#FF7A00] font-semibold">{tech.stat}</span>
                </div>

                {/* Card Content: Icon & Name */}
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="h-9 w-9 rounded-[3px] border border-white/5 bg-[#1a1a1a] flex items-center justify-center text-[#A7A7A7] group-hover:text-[#FF7A00] group-hover:border-[#FF7A00]/20 transition-all duration-300">
                    <Icon size={16} strokeWidth={1.5} />
                  </div>
                  <h3 className="font-orbitron font-bold text-sm text-white group-hover:text-white transition-colors duration-300">
                    {tech.name}
                  </h3>
                </div>

                {/* Card Bottom: System label */}
                <div className="border-t border-white/5 pt-3 flex justify-between items-center text-[8px] font-mono text-[#6c6c6c]">
                  <span>LABEL: {tech.label}</span>
                  <span className="text-white/20 group-hover:text-[#FF7A00]/40 transition-colors">●</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
