import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Mic,
  Volume2,
  VolumeX,
  Terminal as TerminalIcon,
  Camera,
  Zap
} from "lucide-react";
import RobotCanvas from "./RobotCanvas";
import GlowBackground from "./GlowBackground";
import FloatingCard from "./FloatingCard";
import { useMousePosition } from "../../hooks/useMousePosition";
import { playTick, playSweep, toggleAudioContext } from "../../utils/AudioSynthesizer";


// Live-updating telemetry wave chart component
function Waveform() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let anim;
    const run = () => {
      setPhase((p) => (p + 0.06) % (Math.PI * 2));
      anim = requestAnimationFrame(run);
    };
    run();
    return () => cancelAnimationFrame(anim);
  }, []);

  const points = [];
  const secondaryPoints = [];
  for (let i = 0; i <= 60; i++) {
    const x = (i / 60) * 320;
    const y =
      28 +
      Math.sin(i * 0.16 + phase) * 14 +
      Math.cos(i * 0.32 - phase * 1.6) * 5;
    const y2 =
      28 +
      Math.cos(i * 0.12 + phase * 0.8) * 10 +
      Math.sin(i * 0.24 - phase * 1.2) * 4;
    points.push(`${x},${y}`);
    secondaryPoints.push(`${x},${y2}`);
  }
  const d = `M ${points.join(" L ")}`;
  const d2 = `M ${secondaryPoints.join(" L ")}`;

  return (
    <div className="w-full bg-black/60 border border-white/5 p-3 rounded-[4px] mt-4 shadow-inner pointer-events-none relative overflow-hidden">
      {/* Background coordinate grid */}
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-3 opacity-[0.03] z-0">
        {Array.from({ length: 18 }).map((_, idx) => (
          <div key={idx} className="border border-white/40" />
        ))}
      </div>
      <div className="flex justify-between items-center text-[9px] font-mono text-[#8C8C8C] mb-2 uppercase tracking-widest relative z-10">
        <span>[ Telemetry Waveform ]</span>
        <span className="text-[var(--accent-color)] animate-pulse flex items-center gap-1 font-bold">
          <span className="h-1 w-1 rounded-full bg-[var(--accent-color)]" />
          ● LIVE DUAL-SCAN
        </span>
      </div>
      <svg className="w-full h-14 relative z-10" viewBox="0 0 320 56" preserveAspectRatio="none">
        <path d={d2} fill="none" stroke="var(--accent-color)" strokeWidth="1" opacity="0.15" />
        <path d={d} fill="none" stroke="var(--accent-color)" strokeWidth="2.5" opacity="0.2" />
        <path d={d} fill="none" stroke="var(--accent-color)" strokeWidth="1.25" />
        <line x1="0" y1="28" x2="320" y2="28" stroke="var(--accent-glow)" strokeWidth="0.5" strokeDasharray="3 3" />
      </svg>
      <div className="flex justify-between items-center text-[9px] font-mono text-[#6C6C6C] mt-2 uppercase relative z-10">
        <span>Freq: 60Hz // GAIN: 1.15x</span>
        <span>Signal Stability: 99.84%</span>
      </div>
    </div>
  );
}

// Glowing spinning cognitive core widget
function GlowingCore() {
  return (
    <div className="bg-black/60 border border-white/5 p-4 rounded-[4px] shadow-inner mb-4 flex flex-col items-center pointer-events-none relative overflow-hidden">
      <div className="w-full text-left text-[9px] font-mono text-[#8C8C8C] mb-3 uppercase tracking-widest flex justify-between relative z-10">
        <span>[ Core Matrix ]</span>
        <span className="text-[var(--accent-color)]/70 font-bold">TEMP: 32°C // 1.25V</span>
      </div>
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* Triple concentric HUD rings */}
        <div className="absolute inset-0 border border-[var(--accent-color)]/25 rounded-full animate-[spin_12s_linear_infinite]" />
        <div className="absolute inset-2 border border-[var(--accent-color)]/15 border-dashed rounded-full animate-[spin_8s_linear_reverse_infinite]" />
        <div className="absolute -inset-1.5 border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />
        
        {/* Core HUD brackets */}
        <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-[var(--accent-color)]/40" />
        <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-[var(--accent-color)]/40" />
        <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-[var(--accent-color)]/40" />
        <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-[var(--accent-color)]/40" />

        <div className="w-10 h-10 rounded-full bg-[var(--accent-color)]/70 animate-pulse blur-[3px] shadow-[0_0_24px_var(--accent-glow)]" />
        <div className="absolute w-7 h-7 rounded-full border border-white/20 bg-black/80 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-[var(--accent-color)] shadow-[0_0_8px_var(--accent-color)]" />
        </div>
      </div>
      <div className="text-center mt-3 relative z-10">
        <p className="font-orbitron font-black text-lg tracking-wider text-white">+98 ZFLOPS</p>
        <p className="text-[9px] font-mono uppercase tracking-widest text-[var(--accent-color)] font-bold">Cognitive Bandwidth</p>
      </div>
    </div>
  );
}

// Live-updating metrics sliders
function SystemMetrics() {
  const [stats, setStats] = useState([
    { name: "Industrial Auto", val: 82, target: 82, code: "IND_01" },
    { name: "Talent Labs", val: 91, target: 91, code: "EDU_03" },
    { name: "Healthcare AI", val: 78, target: 78, code: "MED_02" },
    { name: "Smart Cities", val: 86, target: 86, code: "CTY_08" },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setStats((prev) =>
        prev.map((s) => ({
          ...s,
          val: Math.max(10, Math.min(100, s.target + (Math.random() - 0.5) * 1.5)),
        }))
      );
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-black/60 border border-white/5 p-4 rounded-[4px] shadow-inner space-y-4 pointer-events-none">
      <div className="w-full text-left text-[9px] font-mono text-[#8C8C8C] uppercase tracking-widest flex justify-between">
        <span>[ Systems Telemetry ]</span>
        <span className="text-[var(--accent-color)]/60 font-bold">LOCK_STABLE</span>
      </div>
      <div className="space-y-3">
        {stats.map((s) => (
          <div key={s.name} className="text-xs">
            <div className="flex justify-between text-[10px] font-mono text-[#A1A1A1] mb-1.5">
              <span className="uppercase tracking-widest flex items-center gap-1.5">
                <span>{s.name}</span>
                <span className="text-white/20 text-[8px] font-bold">({s.code})</span>
              </span>
              <span className="text-[var(--accent-color)] font-bold">{s.val.toFixed(1)}%</span>
            </div>
            <div className="h-2.5 w-full bg-[#111]/90 border border-white/5 p-[1px] flex gap-[2px] rounded-[1px]">
              {Array.from({ length: 10 }).map((_, idx) => {
                const active = idx * 10 < s.val;
                return (
                  <div
                    key={idx}
                    className={`h-full flex-1 transition-colors duration-500 rounded-[1px] ${
                      active ? "bg-[var(--accent-color)]" : "bg-[#252525]"
                    }`}
                    style={{
                      boxShadow: active ? "0 0 5px var(--accent-glow)" : "none",
                    }}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


// Performant mouse coordinates HUD telemetry component
function LiveMouseTelemetry({ mouse }) {
  const textRef = useRef(null);

  useEffect(() => {
    let animId;
    const update = () => {
      if (textRef.current) {
        if (mouse.current.idle) {
          textRef.current.textContent = "COGNITIVE_LOOK: IDLE // SCAN_OK";
        } else {
          // Convert normalized mouse coordinates to degrees
          const yaw = (mouse.current.x * 35).toFixed(1);
          const pitch = (-mouse.current.y * 18).toFixed(1);
          textRef.current.textContent = `YAW: ${yaw > 0 ? "+" : ""}${yaw}° // PITCH: ${pitch > 0 ? "+" : ""}${pitch}° // ACTIVE`;
        }
      }
      animId = requestAnimationFrame(update);
    };
    update();
    return () => cancelAnimationFrame(animId);
  }, [mouse]);

  return (
    <span ref={textRef} className="font-mono text-[8px] text-[var(--accent-color)] tracking-widest">
      COGNITIVE_LOOK: IDLE // SCAN_OK
    </span>
  );
}

// Futuristic Robot customization panel component
function RobotCustomizer({ customizer, setCustomizer }) {
  const materials = [
    { id: "titanium", name: "Titanium" },
    { id: "carbon", name: "Carbon" },
    { id: "chrome-orange", name: "Chrome" },
    { id: "ceramic", name: "Ceramic" },
  ];

  const ledColors = [
    { value: "#FF7A00", name: "Orange" },
    { value: "#00aaff", name: "Cyan" },
    { value: "#ff0077", name: "Pink" },
    { value: "#00ff66", name: "Green" },
  ];

  return (
    <div className="bg-black/60 border border-white/5 p-4 rounded-[4px] shadow-inner space-y-4">
      <div className="w-full text-left text-[9px] font-mono text-[#8C8C8C] uppercase tracking-widest flex justify-between">
        <span>[ Configuration Panel ]</span>
        <span className="text-[var(--accent-color)] animate-pulse">● MANUAL_OVERRIDE</span>
      </div>



      {/* LED Colors */}
      <div className="space-y-2">
        <label className="text-[8px] font-mono text-[#8C8C8C] uppercase tracking-wider block">LED GLOW COLOR</label>
        <div className="flex gap-4">
          {ledColors.map((color) => {
            const active = customizer.ledColor === color.value;
            return (
              <button
                key={color.value}
                type="button"
                onClick={() => {
                  playTick(1300, 0.02);
                  setCustomizer((prev) => ({ ...prev, ledColor: color.value }));
                }}
                className="h-6 w-6 rounded-full border transition-all duration-300 relative flex items-center justify-center cursor-pointer"
                style={{ 
                  backgroundColor: color.value,
                  borderColor: active ? "white" : "transparent",
                  boxShadow: active ? `0 0 14px ${color.value}` : `0 0 4px ${color.value}80`
                }}
                aria-label={`Set LED color to ${color.name}`}
              >
                {active && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sliders */}
      <div className="space-y-3 pt-2 border-t border-white/5">
        {/* Auto Motion Toggle */}
        <div className="flex justify-between items-center py-1 border-b border-white/5 pb-2">
          <label className="text-[8px] font-mono text-[#8C8C8C] uppercase tracking-wider block">IDLE AUTO MOTION</label>
          <button
            type="button"
            onClick={() => {
              playTick(1400, 0.02);
              setCustomizer((prev) => ({ ...prev, autoMovement: !prev.autoMovement }));
            }}
            className={`px-2 py-0.5 border text-[8px] font-mono uppercase tracking-wider rounded-[2px] transition-all duration-300 ${
              customizer.autoMovement !== false
                ? "bg-[var(--accent-color)] border-[var(--accent-color)] text-[#080808] font-bold shadow-[0_0_8px_var(--accent-glow)]"
                : "bg-transparent border-white/10 text-[#A7A7A7] hover:border-white/20 hover:text-white"
            }`}
          >
            {customizer.autoMovement !== false ? "ON // ACTIVE" : "OFF // STANDBY"}
          </button>
        </div>

        {/* Float Intensity */}
        <div className="space-y-1">
          <div className="flex justify-between text-[8px] font-mono text-[#8C8C8C]">
            <span className="uppercase tracking-wider">FLOAT SPEED</span>
            <span className="text-white font-bold">{customizer.floatSpeed.toFixed(1)}x</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="2.5"
            step="0.1"
            value={customizer.floatSpeed}
            onChange={(e) => setCustomizer((prev) => ({ ...prev, floatSpeed: parseFloat(e.target.value) }))}
            className="w-full h-1 bg-[#252525] rounded appearance-none cursor-pointer accent-[var(--accent-color)] outline-none"
          />
        </div>

        {/* Turn Table Rotation Speed */}
        <div className="space-y-1">
          <div className="flex justify-between text-[8px] font-mono text-[#8C8C8C]">
            <span className="uppercase tracking-wider">AUTO ROTATE</span>
            <span className="text-white font-bold">{customizer.autoRotateSpeed.toFixed(1)}x</span>
          </div>
          <input
            type="range"
            min="0.0"
            max="2.0"
            step="0.1"
            value={customizer.autoRotateSpeed}
            onChange={(e) => {
              const val = parseFloat(e.target.value);
              setCustomizer((prev) => ({ 
                ...prev, 
                autoRotateSpeed: val,
                autoRotate: val > 0
              }));
            }}
            className="w-full h-1 bg-[#252525] rounded appearance-none cursor-pointer accent-[var(--accent-color)] outline-none"
          />
        </div>
      </div>
    </div>
  );
}

// Expandable HUD CLI Command Console with Speech Voice Commands
function HUDTerminal({ customizer, setCustomizer, onScan, onReboot }) {
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState([
    { text: "RAYTEK COGNITIVE SHELL v2.2.0 INITIALIZED.", type: "system" },
    { text: "WEB SPEECH AUDIO RECOGNITION: READY.", type: "system" },
    { text: "TYPE COMMAND OR TOGGLE SPEECH MIC ICON.", type: "info" }
  ]);
  const [isListening, setIsListening] = useState(false);
  const logEndRef = useRef(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  useEffect(() => {
    try {
      const SpeechClass = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechClass) return;
      const recognition = new SpeechClass();
      recognition.continuous = false;
      recognition.lang = "en-US";
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
        playTick(750, 0.08);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onresult = (e) => {
        const command = e.results[0][0].transcript.toLowerCase();
        addLog(`VOICE: "${command}"`, "user");
        executeCommand(command);
      };

      window._speechRecog = recognition;
    } catch (e) {
      console.warn("Failed to initialize speech recognition:", e);
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      window._speechRecog?.stop();
    } else {
      try {
        window._speechRecog?.start();
      } catch (e) {
        console.warn(e);
      }
    }
  };

  const addLog = (text, type = "info") => {
    setHistory((prev) => [...prev, { text: `[${new Date().toLocaleTimeString()}] ${text}`, type }]);
  };

  const executeCommand = (cmd) => {
    const cleanCmd = cmd.trim().toLowerCase();
    
    if (cleanCmd === "help") {
      addLog("COMMAND INTERFACE INSTRUCTIONS:", "system");
      addLog(" - scan : run scanner sweep", "info");
      addLog(" - reboot : boot system sequence with glitches", "info");
      addLog(" - led [orange/cyan/pink/green] : change glow color", "info");
      addLog(" - material [titanium/carbon/chrome/ceramic] : update shell", "info");
      addLog(" - float [0.2-2.5] : set float frequency multiplier", "info");
      addLog(" - clear : wipe console logs", "info");
    } else if (cleanCmd === "clear") {
      setHistory([]);
    } else if (cleanCmd === "scan") {
      addLog("DEPLOYING STRUCTURAL SCANNING SHIELD...", "system");
      onScan();
    } else if (cleanCmd === "reboot") {
      addLog("REBOOT EVENT TRANSMITTED.", "system");
      onReboot();
    } else if (cleanCmd.startsWith("led ")) {
      const colName = cleanCmd.replace("led ", "").trim();
      const colorMap = {
        orange: "#FF7A00",
        cyan: "#00aaff",
        pink: "#ff0077",
        green: "#00ff66"
      };
      if (colorMap[colName]) {
        setCustomizer((prev) => ({ ...prev, ledColor: colorMap[colName] }));
        addLog(`GLOW COLOR MATCHED TO ${colName.toUpperCase()}`, "system");
      } else {
        addLog(`unknown color parameter: "${colName}"`, "error");
      }
    } else if (cleanCmd.startsWith("material ")) {
      const mat = cleanCmd.replace("material ", "").trim();
      const matIdMap = {
        titanium: "titanium",
        carbon: "carbon",
        chrome: "chrome-orange",
        ceramic: "ceramic"
      };
      if (matIdMap[mat]) {
        setCustomizer((prev) => ({ ...prev, material: matIdMap[mat] }));
        addLog(`CHASSIS COMPOSITION SHIFTED TO ${mat.toUpperCase()}`, "system");
      } else {
        addLog(`unknown material structure: "${mat}"`, "error");
      }
    } else if (cleanCmd.startsWith("float ")) {
      const speedStr = cleanCmd.replace("float ", "").trim();
      const speed = parseFloat(speedStr);
      if (!isNaN(speed) && speed >= 0.2 && speed <= 2.5) {
        setCustomizer((prev) => ({ ...prev, floatSpeed: speed }));
        addLog(`FLOAT SPEED COEFFICIENT SET TO ${speed.toFixed(1)}x`, "system");
      } else {
        addLog(`coefficient out of bounds [0.2 - 2.5]`, "error");
      }
    } else {
      addLog(`command execution failed: "${cleanCmd}". Type "help".`, "error");
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    playTick(1000, 0.035);
    addLog(inputVal, "user");
    executeCommand(inputVal);
    setInputVal("");
  };

  return (
    <div className="bg-black/60 border border-white/5 rounded-[4px] p-3 flex flex-col font-mono text-[9px] h-[160px] relative overflow-hidden shadow-inner mt-4">
      {/* HUD Header */}
      <div className="flex justify-between items-center text-[8px] text-[#8C8C8C] mb-1.5 uppercase tracking-wider pb-1.5 border-b border-white/5">
        <span className="flex items-center gap-1.5">
          <TerminalIcon size={10} className="text-[var(--accent-color)]" />
          [ Comms Console CLI ]
        </span>
        <span className="text-[var(--accent-color)]/70 font-bold uppercase tracking-widest flex items-center gap-1">
          {isListening && <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />}
          OS_ONLINE_SYS
        </span>
      </div>

      {/* Screen History logs */}
      <div className="flex-1 overflow-y-auto space-y-1 pr-1 scrollbar-thin select-text">
        {history.map((log, idx) => {
          let colorClass = "text-[#A7A7A7]";
          if (log.type === "system") colorClass = "text-[var(--accent-color)] font-bold";
          if (log.type === "user") colorClass = "text-white";
          if (log.type === "error") colorClass = "text-red-500 font-bold";
          
          return (
            <div key={idx} className={`leading-relaxed ${colorClass}`}>
              {log.text}
            </div>
          );
        })}
        <div ref={logEndRef} />
      </div>

      {/* Terminal Input Form */}
      <form onSubmit={handleSend} className="flex gap-2 items-center border-t border-white/5 pt-2 mt-2">
        <span className="text-[var(--accent-color)] font-bold font-mono">&gt;</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder='Type command (e.g. "help", "scan")...'
          className="flex-1 bg-transparent text-white border-none outline-none focus:ring-0 p-0 text-[9px] font-mono placeholder-white/20 select-text"
        />
        
        {/* Voice Speech Icon */}
        {window.SpeechRecognition || window.webkitSpeechRecognition ? (
          <button
            type="button"
            onClick={toggleListening}
            className={`h-5 w-5 rounded-[2px] flex items-center justify-center border transition-all duration-300 ${
              isListening 
                ? "bg-red-500/25 border-red-500 text-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.45)]" 
                : "bg-white/5 border-white/10 text-white/50 hover:text-white hover:border-white/20"
            }`}
            title="Speech Comms Input"
          >
            <Mic size={10} />
          </button>
        ) : null}
      </form>
    </div>
  );
}

const CARDS = [
  { icon: Bot, label: "AI Robotics", positionClass: "left-[32%] top-[22%]", delay: 0.6 },
  { icon: GraduationCap, label: "Education", positionClass: "right-[32%] top-[34%]", delay: 0.8 },
  { icon: Factory, label: "Industrial Automation", positionClass: "left-[28%] top-[48%]", delay: 1.0 },
  { icon: HeartPulse, label: "Healthcare", positionClass: "right-[30%] top-[60%]", delay: 1.2 },
  { icon: Building2, label: "Smart Cities", positionClass: "left-[32%] top-[72%]", delay: 1.4 },
  { icon: Sparkles, label: "Guardian Robot", positionClass: "right-[32%] top-[14%]", delay: 1.6 },
];

function CompassDial({ customizer, setCustomizer }) {
  const dialRef = useRef(null);
  const needleRef = useRef(null);
  const textRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const angle = customizer.manualRotation || 0;
  const angleDeg = (((angle * 180) / Math.PI + 360) % 360).toFixed(1);

  const handleStart = (e) => {
    setIsDragging(true);
    updateAngle(e);
  };

  const updateAngle = (e) => {
    if (!dialRef.current) return;
    const clientX = e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0].clientX);
    const clientY = e.clientY !== undefined ? e.clientY : (e.touches && e.touches[0].clientY);
    if (clientX === undefined || clientY === undefined) return;

    const rect = dialRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    
    let rad = Math.atan2(clientY - cy, clientX - cx) + Math.PI / 2;
    setCustomizer(prev => ({ ...prev, manualRotation: rad }));
  };

  useEffect(() => {
    if (!isDragging) return;
    
    const handleMove = (e) => updateAngle(e);
    const handleEnd = () => setIsDragging(false);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleEnd);
    window.addEventListener("touchmove", handleMove, { passive: false });
    window.addEventListener("touchend", handleEnd);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleEnd);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("touchend", handleEnd);
    };
  }, [isDragging]);

  // High performance: update DOM rotation and text readout dynamically from the 3D model frame event
  useEffect(() => {
    const handleYaw = (e) => {
      const currentAngle = e.detail;
      const deg = (((currentAngle * 180) / Math.PI + 360) % 360).toFixed(1);
      
      if (needleRef.current) {
        needleRef.current.style.transform = `rotate(${deg}deg)`;
      }
      if (textRef.current) {
        textRef.current.innerText = `${deg}°`;
      }
    };
    window.addEventListener("robot-yaw", handleYaw);
    return () => window.removeEventListener("robot-yaw", handleYaw);
  }, []);

  return (
    <div className="w-full flex flex-col items-center select-none">
      <div className="w-full text-left text-[9px] font-mono text-[#8C8C8C] mb-3 uppercase tracking-widest flex justify-between">
        <span>[ Telemetry Bearing ]</span>
        <span className="text-[var(--accent-color)] animate-pulse">● SECURE_LINK</span>
      </div>

      {/* Interactive Compass Wrapper */}
      <div 
        ref={dialRef}
        onMouseDown={handleStart}
        onTouchStart={handleStart}
        className="relative w-40 h-40 rounded-full border border-white/5 bg-black/60 shadow-inner flex items-center justify-center cursor-pointer group"
      >
        {/* Decorative Compass Tick Marks SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 160 160">
          {/* Ticks at 30 deg intervals */}
          {Array.from({ length: 12 }).map((_, idx) => {
            const rot = idx * 30;
            return (
              <line
                key={idx}
                x1="80"
                y1="4"
                x2="80"
                y2="10"
                stroke="var(--accent-color)"
                strokeOpacity={idx % 3 === 0 ? "0.6" : "0.2"}
                strokeWidth={idx % 3 === 0 ? "1.5" : "1"}
                transform={`rotate(${rot} 80 80)`}
              />
            );
          })}
          
          {/* Technical scale numbers */}
          <text x="80" y="20" fill="white" fillOpacity="0.25" fontSize="7" fontFamily="monospace" textAnchor="middle">N</text>
          <text x="142" y="83" fill="white" fillOpacity="0.25" fontSize="7" fontFamily="monospace" textAnchor="middle">E</text>
          <text x="80" y="146" fill="white" fillOpacity="0.25" fontSize="7" fontFamily="monospace" textAnchor="middle">S</text>
          <text x="18" y="83" fill="white" fillOpacity="0.25" fontSize="7" fontFamily="monospace" textAnchor="middle">W</text>
        </svg>

        {/* Outer glowing ring */}
        <div 
          className="absolute inset-3 rounded-full border border-[var(--accent-color)]/20 transition-all duration-300 group-hover:border-[var(--accent-color)]/40"
          style={{ boxShadow: isDragging ? "0 0 20px var(--accent-glow)" : "none" }}
        />

        {/* Rotating Dial Core */}
        <div 
          ref={needleRef}
          className="absolute w-24 h-24 rounded-full border border-white/10 bg-[#121212]/90 flex items-center justify-center"
          style={{ transform: `rotate(${angleDeg}deg)` }}
        >
          {/* Dial Pointer Line */}
          <div className="absolute top-0 bottom-1/2 w-[2px] bg-[var(--accent-color)] shadow-[0_0_8px_var(--accent-color)]" />
          {/* Center glowing node */}
          <div className="w-2.5 h-2.5 rounded-full bg-[var(--accent-color)] shadow-[0_0_8px_var(--accent-color)] z-10" />
        </div>
      </div>

      {/* Bearing status readouts */}
      <div className="text-center mt-3 w-full">
        <p ref={textRef} className="font-orbitron font-black text-lg tracking-wider text-white">
          {angleDeg}°
        </p>
        <p className="text-[8px] font-mono uppercase tracking-widest text-[var(--accent-color)] font-bold mt-0.5">
          CHASSIS AZIMUTH YAW
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-white/5 pt-2.5 text-[8px] font-mono text-[#8C8C8C] uppercase text-left">
          <div>
            <span>LINK: </span>
            <span className="text-white font-bold">ACTIVE</span>
          </div>
          <div>
            <span>MODE: </span>
            <span className="text-white font-bold">{isDragging ? "DRAG" : "SYNC"}</span>
          </div>
        </div>
        <p className="text-[7px] font-mono text-[#6C6C6C] mt-2 uppercase tracking-wide">
          [ Drag compass dial to yaw robot ]
        </p>
      </div>
    </div>
  );
}

export default function HeroSection({ customizer, setCustomizer }) {
  const mouse = useMousePosition();
  const containerRef = useRef();
  const [time, setTime] = useState("");
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [scanActive, setScanActive] = useState(false);
  const [glitchActive, setGlitchActive] = useState(false);
  const [rebootKey, setRebootKey] = useState(0);

  useEffect(() => {
    const update = () => {
      const d = new Date();
      const pad = (n) => String(n).padStart(2, "0");
      setTime(`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleScan = () => {
    if (scanActive) return;
    playSweep();
    setScanActive(true);
    setTimeout(() => {
      setScanActive(false);
    }, 2000);
  };

  const triggerGlitch = () => {
    setGlitchActive(true);
    setTimeout(() => {
      setGlitchActive(false);
    }, 450);
  };

  const handleReboot = () => {
    triggerGlitch();
    playTick(450, 0.3, "sawtooth");
    setTimeout(() => {
      playTick(750, 0.4, "sine");
    }, 250);
    setRebootKey((prev) => prev + 1);
  };

  return (
    <main ref={containerRef} className="bg-[#080808] text-[#D9D9D9] font-space select-none w-full h-[100svh] overflow-hidden p-3 md:p-5 relative flex flex-col justify-between">
      {/* Glitch Overlay scanline distortion */}
      {glitchActive && (
        <div 
          className="absolute inset-0 bg-[var(--accent-color)]/5 z-[99] pointer-events-none glitch-active" 
          style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 3px)" }}
        />
      )}

      {/* Laser Scanning Line Sweep */}
      {scanActive && (
        <div className="absolute inset-x-0 h-1 bg-[var(--accent-color)] shadow-[0_0_15px_var(--accent-color),0_0_6px_var(--accent-color)] z-35 animate-scan-sweep pointer-events-none" />
      )}

      {/* Glow effect behind the robot */}
      <GlowBackground />

      {/* Massive Background Logo behind the centered Robot */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0">
        <h2
          className="text-[12vw] font-black tracking-[0.24em] text-transparent text-center leading-none uppercase font-orbitron select-none opacity-[0.14]"
          style={{ WebkitTextStroke: "1px var(--accent-glow)" }}
        >
          RAYTEK
        </h2>
      </div>

      {/* HUD Frame Viewer Brackets */}
      <div className="pointer-events-none absolute inset-3 md:inset-5 border border-white/5 rounded-[6px] z-20">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#111111]/80 border-t border-x border-white/10 rounded-t-md text-[8px] font-mono text-[#8C8C8C] tracking-widest uppercase flex items-center gap-2">
          <span>SCAN RATIO: 60FPS</span>
          <span className="text-white/20">|</span>
          <LiveMouseTelemetry mouse={mouse} />
        </div>
        
        {/* Corner Brackets */}
        <div className="absolute top-0 left-0 border-t-2 border-l-2 border-[var(--accent-color)] w-6 h-6 rounded-tl-[3px] shadow-[0_0_4px_var(--accent-glow)]" />
        <div className="absolute top-0 right-0 border-t-2 border-r-2 border-[var(--accent-color)] w-6 h-6 rounded-tr-[3px] shadow-[0_0_4px_var(--accent-glow)]" />
        <div className="absolute bottom-0 left-0 border-b-2 border-l-2 border-[var(--accent-color)] w-6 h-6 rounded-bl-[3px] shadow-[0_0_4px_var(--accent-glow)]" />
        <div className="absolute bottom-0 right-0 border-b-2 border-r-2 border-[var(--accent-color)] w-6 h-6 rounded-br-[3px] shadow-[0_0_4px_var(--accent-glow)]" />
      </div>





      {/* HUD Top Bar Header */}
      <header className="pointer-events-none relative z-50 flex items-center justify-between w-full border-b border-white/5 pb-3">
        <div className="pointer-events-auto flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center border border-[var(--accent-color)] bg-[#111111]/90 text-[14px] font-orbitron font-black tracking-tight text-[var(--accent-color)] shadow-[0_0_15px_var(--accent-glow)] rounded-[4px]">
            R
          </span>
          <div>
            <p className="text-sm font-orbitron font-black uppercase tracking-[0.24em] text-white">RAYTEK</p>
            <p className="text-[9px] font-mono uppercase tracking-[0.22em] text-[#8C8C8C]">
              Robotics &amp; AI Technologies
            </p>
          </div>
        </div>

        {/* Console Nav (Desktop Only) with hover slide lines */}
        <nav className="pointer-events-auto hidden md:flex items-center gap-6 lg:gap-10 text-[10px] font-orbitron tracking-[0.24em] text-[#A1A1A1] uppercase">
          {[
            { name: "Solutions", href: "#solutions" },
            { name: "Talent Core", href: "#talent" },
            { name: "Systems", href: "#systems" },
            { name: "Contact", href: "#contact" }
          ].map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative py-1.5 transition duration-300 hover:text-white group"
            >
              <span>{link.name}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[var(--accent-color)] transition-all duration-300 group-hover:w-full shadow-[0_0_8px_var(--accent-color)]" />
            </a>
          ))}
        </nav>


        {/* Header Telemetry Status / Audio Switch */}
        <div className="flex items-center gap-4 text-[10px] font-mono text-[#A1A1A1] pointer-events-auto pr-3 md:pr-4 pt-1">
          {/* Audio Synthesizer Hum toggle button */}
          <button
            onClick={() => {
              const status = !audioEnabled;
              setAudioEnabled(status);
              toggleAudioContext(status);
              playTick(status ? 1400 : 700, 0.05);
            }}
            className={`h-7 w-7 rounded-[4px] border flex items-center justify-center transition-all duration-300 cursor-pointer ${
              audioEnabled 
                ? "bg-[var(--accent-color)] border-[var(--accent-color)] text-[#080808] shadow-[0_0_12px_var(--accent-glow)]" 
                : "bg-[#111] border-white/10 text-white/50 hover:text-white hover:border-white/20"
            }`}
            title="Toggle Carrier Hum Audio Output"
          >
            {audioEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}
          </button>
        </div>
      </header>

      {/* HUD Main Console Split Columns */}
      <div className="pointer-events-none grid grid-cols-1 lg:grid-cols-[320px_1fr_360px] gap-6 items-center flex-1 py-4 overflow-hidden z-20">
        {/* Left Console Panel (Bearing Compass Dial) */}
        <div className="pointer-events-auto self-center bg-[#111111]/75 border border-white/10 p-5 md:p-6 rounded-[6px] backdrop-blur-md w-full max-w-[320px] shadow-[0_8px_32px_rgba(0,0,0,0.55)] ring-1 ring-white/5 flex flex-col items-center gap-4 mx-auto lg:mx-0 hidden md:flex">
          <CompassDial customizer={customizer} setCustomizer={setCustomizer} />
          
          {/* Action Trigger Buttons */}
          <div className="w-full mt-2 border-t border-white/5 pt-4">
            <button
              onClick={() => {
                playTick(1200, 0.08, "sine");
                setTimeout(() => playTick(1600, 0.12, "sine"), 80);
                setCustomizer(prev => ({ ...prev, activeAction: "hi" }));
              }}
              className="w-full py-2 text-[9px] font-orbitron font-bold uppercase tracking-widest border border-white/10 rounded-[2px] bg-[#171717]/85 text-[#D9D9D9] transition-all duration-300 hover:border-[var(--accent-color)] hover:text-white cursor-pointer hover:shadow-[0_0_10px_var(--accent-glow)]"
            >
              👋 SAY HI
            </button>
          </div>
        </div>

        {/* Middle Area (Empty grid block, Robot Canvas renders underneath) */}
        <div className="h-full hidden lg:block" />

        {/* Right Console Panel (Glowing Core Matrix & Telemetry) */}
        <div className="pointer-events-auto self-center bg-[#111111]/75 border border-white/10 p-4 md:p-6 rounded-[6px] backdrop-blur-md w-full max-w-[360px] lg:max-w-none shadow-[0_8px_32px_rgba(0,0,0,0.55)] ring-1 ring-white/5 flex flex-col gap-3 lg:gap-4 mx-auto lg:mx-0 max-h-[calc(100svh-140px)] overflow-y-auto">
          <RobotCustomizer customizer={customizer} setCustomizer={setCustomizer} />
          <div className="hidden lg:block">
            <GlowingCore />
          </div>
          <div className="hidden lg:block">
            <SystemMetrics />
          </div>
        </div>
      </div>

      {/* Centered Robot Canvas Layer (z-30 puts it IN FRONT of the console panels!) */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        <RobotCanvas key={rebootKey} mouse={mouse} eventSource={containerRef} customizer={customizer} setCustomizer={setCustomizer} />
      </div>

      {/* HUD Bottom Bar Footer */}
      <footer className="pointer-events-none relative z-50 w-full border-t border-white/5 pt-3" />
    </main>
  );
}
