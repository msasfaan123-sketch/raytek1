import { motion } from "framer-motion";

/**
 * Premium glass card used around the robot. `positionClass` places it via
 * Tailwind (kept out of this component so the Hero layout owns placement).
 * `delay` staggers the entrance and offsets the ambient float loop so cards
 * don't all bob in sync.
 */
export default function FloatingCard({ icon: Icon, label, positionClass, delay = 0 }) {
  return (
    <motion.div
      className={`absolute ${positionClass} pointer-events-none select-none`}
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-3 rounded-[6px] border border-white/10 bg-[#111111]/70
                   px-4 py-3 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.45)]
                   ring-1 ring-[#FF6A00]/10"
      >
        <div className="h-7 w-7 rounded-[4px] border border-white/5 bg-black/40 flex items-center justify-center text-[#FF7A00]">
          {Icon ? <Icon size={14} strokeWidth={1.75} /> : null}
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[12px] font-bold tracking-wide text-white whitespace-nowrap">
            {label}
          </span>
          <span className="text-[7.5px] font-mono text-white/35 uppercase tracking-widest flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-[#FF7A00] animate-pulse shadow-[0_0_4px_#FF7A00]" />
            ONLINE // SECURE
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
