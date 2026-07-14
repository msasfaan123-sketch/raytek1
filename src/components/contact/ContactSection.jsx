import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MapPin, Phone, Mail, Globe, CheckCircle } from "lucide-react";

// Custom vector grid/radar map representing Raytek's global nodes
function FuturisticHUDMap() {
  const nodes = [
    { name: "SF_NODE // HQ", x: "25%", y: "40%", labelPos: "bottom" },
    { name: "MUNICH // NODE_02", x: "50%", y: "30%", labelPos: "top" },
    { name: "TOKYO // NODE_03", x: "80%", y: "38%", labelPos: "bottom" },
  ];

  return (
    <div className="relative w-full h-[280px] md:h-[340px] bg-black/60 border border-white/5 rounded-[6px] overflow-hidden p-4 shadow-inner">
      {/* Background HUD coordinate system */}
      <div className="absolute top-2 left-2 text-[8px] font-mono text-white/20 uppercase tracking-widest">[ GLOBAL NODE TELEMETRY ]</div>
      <div className="absolute bottom-2 right-2 text-[8px] font-mono text-[#FF7A00] animate-pulse">● SYSTEMS SYNCED</div>

      {/* Grid lines */}
      <svg className="absolute inset-0 h-full w-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="mapGrid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mapGrid)" />
      </svg>

      {/* Vector world-map representation (abstract dots/nodes) */}
      <svg className="absolute inset-0 h-full w-full z-10" viewBox="0 0 600 300" preserveAspectRatio="none">
        {/* Draw connection lines between nodes */}
        <motion.path 
          d="M 150 120 L 300 90 L 480 114" 
          fill="none" 
          stroke="rgba(255, 122, 0, 0.3)" 
          strokeWidth="1.5" 
          strokeDasharray="4 4"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />

        {/* Nodes circles */}
        {nodes.map((node) => (
          <g key={node.name}>
            <circle cx={node.x} cy={node.y} r="16" fill="rgba(255, 122, 0, 0.05)" className="animate-ping" style={{ transformOrigin: `${node.x} ${node.y}`, animationDuration: "3s" }} />
            <circle cx={node.x} cy={node.y} r="6" fill="#FF7A00" className="shadow-[0_0_12px_#FF7A00]" />
            <circle cx={node.x} cy={node.y} r="2" fill="white" />
          </g>
        ))}
      </svg>

      {/* Node Labels in Absolute Layout */}
      {nodes.map((node) => (
        <div
          key={node.name}
          className="absolute z-20 text-[9px] font-mono bg-black/80 border border-white/10 px-2 py-0.5 rounded-[2px]"
          style={{
            left: node.x,
            top: node.y,
            transform: node.labelPos === "top" ? "translate(-50%, -150%)" : "translate(-50%, 50%)"
          }}
        >
          <span className="text-white font-bold">{node.name}</span>
        </div>
      ))}
    </div>
  );
}

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", org: "", solution: "industrial", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", org: "", solution: "industrial", message: "" });
    }, 4000);
  };

  return (
    <section id="contact" className="relative min-h-screen bg-[#080808] border-b border-white/5 py-24 px-4 md:px-8 overflow-hidden flex flex-col justify-center">
      {/* Background glow matrix */}
      <div 
        className="absolute left-[80%] top-[70%] h-[400px] w-[400px] rounded-full blur-[100px] pointer-events-none opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(255, 122, 0, 0.3) 0%, transparent 70%)"
        }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Contact Information & Radar Grid Map */}
        <div className="space-y-8">
          <div className="space-y-3">
            <span className="inline-block px-2.5 py-0.5 border border-[#FF7A00]/40 bg-[#FF7A00]/10 rounded-[2px] text-[9px] font-orbitron font-bold uppercase tracking-widest text-[#FF7A00]">
              [ ESTABLISH LINK // SEC_11 ]
            </span>
            <h2 className="font-orbitron font-black text-3xl md:text-5xl text-white uppercase tracking-tight">
              Get in Touch
            </h2>
            <p className="text-[#8C8C8C] font-mono text-[11px] uppercase tracking-widest">
              DEPLOYMENT AND PARTNERSHIP INQUIRIES
            </p>
          </div>

          <p className="text-[#A7A7A7] font-space text-[15px] font-light leading-relaxed">
            Ready to integrate advanced autonomy into your workflows? Contact our engineering deployments desk to consult on kinematics, fleet coordination, and customized hardware loads.
          </p>

          {/* Contact Cards info list */}
          <div className="space-y-4 font-mono text-xs text-[#E5E5E5]/90">
            <div className="flex items-center gap-4 bg-[#111111]/40 border border-white/5 p-4 rounded-[4px]">
              <div className="h-9 w-9 rounded-[3px] border border-white/10 bg-[#161616] flex items-center justify-center text-[#FF7A00]"><MapPin size={16} /></div>
              <div>
                <p className="text-[8px] text-[#6c6c6c] uppercase">HEADQUARTERS</p>
                <p>540 Autonomy Pkwy, San Francisco, CA</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-[#111111]/40 border border-white/5 p-4 rounded-[4px]">
              <div className="h-9 w-9 rounded-[3px] border border-white/10 bg-[#161616] flex items-center justify-center text-[#FF7A00]"><Phone size={16} /></div>
              <div>
                <p className="text-[8px] text-[#6c6c6c] uppercase">DEPLOYMENT TELEPHONE</p>
                <p>+1 (800) 555-ROBO</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-[#111111]/40 border border-white/5 p-4 rounded-[4px]">
              <div className="h-9 w-9 rounded-[3px] border border-white/10 bg-[#161616] flex items-center justify-center text-[#FF7A00]"><Mail size={16} /></div>
              <div>
                <p className="text-[8px] text-[#6c6c6c] uppercase">DIRECT COMMS EMAIL</p>
                <p>deployments@raytek.ai</p>
              </div>
            </div>
          </div>

          {/* Abstract HUD Map */}
          <FuturisticHUDMap />
        </div>

        {/* Right Side: Contact Form Card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#111111]/75 border border-white/10 p-8 rounded-[6px] backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.55)] ring-1 ring-white/5 relative overflow-hidden"
        >
          {submitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="min-h-[400px] flex flex-col items-center justify-center text-center space-y-4"
            >
              <CheckCircle className="text-[#FF7A00] h-16 w-16 animate-bounce" strokeWidth={1.5} />
              <h3 className="font-orbitron font-black text-xl text-white uppercase">[ COMMS STACK SYNCED ]</h3>
              <p className="text-[#A7A7A7] font-space text-sm font-light max-w-xs">
                Your deployment inquiry packet was compiled and dispatched. Our engineers will check the diagnostics and reply within 12 hours.
              </p>
              <div className="text-[9px] font-mono text-[#6c6c6c] mt-8">
                TX_ID: {Math.random().toString(36).substr(2, 9).toUpperCase()} // STATUS: 200_OK
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-orbitron font-black text-lg text-white uppercase">
                  Request Collaboration
                </h3>
                <p className="text-[9px] font-mono text-[#FF7A00] tracking-widest uppercase">
                  LINE CONNECT DIRECT PROTOCOL
                </p>
              </div>

              {/* Form Input fields */}
              <div className="space-y-4 font-space text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-[#8C8C8C] uppercase tracking-wider">FULL NAME</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Marcus Vance"
                      className="w-full bg-black/60 border border-white/10 rounded-[4px] px-4 py-2.5 text-white placeholder-white/20 focus:outline-none focus:border-[#FF7A00]/50 focus:ring-1 focus:ring-[#FF7A00]/20 transition-all font-light"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-[#8C8C8C] uppercase tracking-wider">EMAIL ADDRESS</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. marcus@apexmfg.com"
                      className="w-full bg-black/60 border border-white/10 rounded-[4px] px-4 py-2.5 text-white placeholder-white/20 focus:outline-none focus:border-[#FF7A00]/50 focus:ring-1 focus:ring-[#FF7A00]/20 transition-all font-light"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-[#8C8C8C] uppercase tracking-wider">ORGANIZATION</label>
                  <input
                    type="text"
                    required
                    value={formData.org}
                    onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                    placeholder="e.g. Apex Manufacturing Inc."
                    className="w-full bg-black/60 border border-white/10 rounded-[4px] px-4 py-2.5 text-white placeholder-white/20 focus:outline-none focus:border-[#FF7A00]/50 focus:ring-1 focus:ring-[#FF7A00]/20 transition-all font-light"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-[#8C8C8C] uppercase tracking-wider">CHOOSE SOLUTION AREA</label>
                  <select
                    value={formData.solution}
                    onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                    className="w-full bg-black/60 border border-white/10 rounded-[4px] px-4 py-2.5 text-white focus:outline-none focus:border-[#FF7A00]/50 focus:ring-1 focus:ring-[#FF7A00]/20 transition-all font-light"
                  >
                    <option value="industrial">Industrial Robotics (HR_02 / CR_08)</option>
                    <option value="software">AI Software &amp; Vision Systems</option>
                    <option value="education">Education Labs &amp; Training</option>
                    <option value="custom">Custom Robotic Design Integration</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-[#8C8C8C] uppercase tracking-wider">MESSAGE PACKET</label>
                  <textarea
                    required
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe deployment parameters, payload specifications, and required timelines..."
                    className="w-full bg-black/60 border border-white/10 rounded-[4px] px-4 py-2.5 text-white placeholder-white/20 focus:outline-none focus:border-[#FF7A00]/50 focus:ring-1 focus:ring-[#FF7A00]/20 transition-all font-light resize-none"
                  />
                </div>
              </div>

              {/* Submit CTA button */}
              <button
                type="submit"
                className="group w-full flex min-h-12 items-center justify-center gap-2 bg-[#FF7A00] text-[#080808] font-orbitron text-xs font-black tracking-widest uppercase transition duration-300 hover:bg-[#ff8b26] hover:shadow-[0_0_24px_rgba(255,122,0,0.45)] rounded-[4px]"
              >
                <span>Let's Build Intelligent Robotics Together</span>
                <Send size={12} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          )}
        </motion.div>

      </div>
    </section>
  );
}
