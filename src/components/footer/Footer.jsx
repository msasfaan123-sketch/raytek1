import { Github, Linkedin, Twitter, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#080808] text-[#D9D9D9] border-t border-white/5 py-12 px-4 md:px-8 overflow-hidden select-none">
      {/* Background technical accent coordinates */}
      <div className="absolute right-4 bottom-4 pointer-events-none select-none text-[8px] font-mono text-white/5 uppercase">
        GRID_COORD: 37.7749° N, 122.4194° W
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-10">
        
        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-white/5">
          
          {/* Logo Brand Panel */}
          <div className="space-y-4 col-span-1 md:col-span-1">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center border border-[#FF7A00]/50 bg-[#111111]/90 text-[12px] font-orbitron font-black tracking-tight text-[#FF7A00] shadow-[0_0_12px_rgba(255,122,0,0.2)] rounded-[3px]">
                R
              </span>
              <div>
                <p className="text-xs font-orbitron font-black uppercase tracking-[0.24em] text-white">RAYTEK</p>
                <p className="text-[7.5px] font-mono uppercase tracking-[0.22em] text-[#8C8C8C]">
                  Robotics &amp; AI
                </p>
              </div>
            </div>
            <p className="text-[12px] leading-relaxed text-[#A7A7A7] font-space font-light max-w-xs">
              Developing enterprise autonomous hardware grids and neural vision models for complex industrial applications.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-3 font-space text-[12px]">
            <h4 className="font-orbitron font-bold text-xs text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-[#A7A7A7] font-light">
              <li>
                <a href="#about" className="transition-colors hover:text-[#FF7A00]">About Us</a>
              </li>
              <li>
                <a href="#solutions" className="transition-colors hover:text-[#FF7A00]">Solutions Core</a>
              </li>
              <li>
                <a href="#systems" className="transition-colors hover:text-[#FF7A00]">Systems Stack</a>
              </li>
              <li>
                <a href="#demo" className="transition-colors hover:text-[#FF7A00]">Process Pipeline</a>
              </li>
            </ul>
          </div>

          {/* Solutions Column */}
          <div className="space-y-3 font-space text-[12px]">
            <h4 className="font-orbitron font-bold text-xs text-white uppercase tracking-wider">Solutions</h4>
            <ul className="space-y-2 text-[#A7A7A7] font-light">
              <li>
                <a href="#products" className="transition-colors hover:text-[#FF7A00]">Humanoid Robots</a>
              </li>
              <li>
                <a href="#solutions" className="transition-colors hover:text-[#FF7A00]">AI Automation</a>
              </li>
              <li>
                <a href="#solutions" className="transition-colors hover:text-[#FF7A00]">Machine Vision</a>
              </li>
              <li>
                <a href="#solutions" className="transition-colors hover:text-[#FF7A00]">Collaborative Arms</a>
              </li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="space-y-4">
            <div className="space-y-3 font-space text-[12px]">
              <h4 className="font-orbitron font-bold text-xs text-white uppercase tracking-wider">Connect</h4>
              <p className="text-[#A7A7A7] font-light">Direct Comms: deployments@raytek.ai</p>
            </div>
            
            {/* Social Icons row */}
            <div className="flex gap-3">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer"
                className="h-8 w-8 rounded-[4px] border border-white/10 bg-[#111] flex items-center justify-center text-[#8C8C8C] hover:text-[#FF7A00] hover:border-[#FF7A00]/40 transition-colors"
                aria-label="GitHub"
              >
                <Github size={14} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="h-8 w-8 rounded-[4px] border border-white/10 bg-[#11] flex items-center justify-center text-[#8C8C8C] hover:text-[#FF7A00] hover:border-[#FF7A00]/40 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={14} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer"
                className="h-8 w-8 rounded-[4px] border border-white/10 bg-[#111] flex items-center justify-center text-[#8C8C8C] hover:text-[#FF7A00] hover:border-[#FF7A00]/40 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={14} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright & system metrics bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[9px] font-mono text-[#8C8C8C] uppercase tracking-wider gap-4 sm:gap-0">
          <div>
            <span>© 2026 RAYTEK INC. ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex items-center gap-6">
            <span>VERSION: v2.1.8</span>
            <span>PING: 8ms // OK</span>
            <button 
              onClick={scrollToTop}
              className="h-7 w-7 rounded-[4px] border border-white/10 bg-[#111] flex items-center justify-center text-[#8C8C8C] hover:text-[#FF7A00] hover:border-[#FF7A00]/40 transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp size={12} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
