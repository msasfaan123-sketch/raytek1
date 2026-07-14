import { useEffect, useState } from "react";
import HeroSection from "./components/hero/HeroSection";
import AboutSection from "./components/about/AboutSection";
import SolutionsSection from "./components/solutions/SolutionsSection";
import IndustriesSection from "./components/industries/IndustriesSection";
import ProductsSection from "./components/products/ProductsSection";
import TechStackSection from "./components/techstack/TechStackSection";
import WhyChooseRaytekSection from "./components/whychoose/WhyChooseRaytekSection";
import ProcessSection from "./components/process/ProcessSection";
import TestimonialsSection from "./components/testimonials/TestimonialsSection";
import FAQSection from "./components/faq/FAQSection";
import ContactSection from "./components/contact/ContactSection";
import Footer from "./components/footer/Footer";

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[3px] bg-white/5 z-[9999] pointer-events-none">
      <div 
        className="h-full bg-gradient-to-r from-[var(--accent-color)]/75 via-[var(--accent-color)] to-[var(--accent-color)]/75 shadow-[0_0_8px_var(--accent-color),0_0_3px_var(--accent-color)] transition-all duration-75 ease-out" 
        style={{ width: `${progress}%` }}
      />
      {progress > 0 && (
        <div 
          className="absolute top-0 h-full w-4 bg-white/80 blur-[2px] shadow-[0_0_6px_#FFF] transition-all duration-75 ease-out"
          style={{ left: `calc(${progress}% - 12px)` }}
        />
      )}
    </div>
  );
}

export default function App() {
  const [customizer, setCustomizer] = useState({
    material: "titanium",
    ledColor: "#FF7A00",
    ledMode: "solid",      // 'solid' | 'pulse' | 'strobe' | 'heartbeat'
    shaderMode: "standard", // 'standard' | 'wireframe' | 'glow_matrix'
    ambientLight: "studio", // 'studio' | 'cyber' | 'eclipse' | 'void'
    floatSpeed: 1.0,
    autoRotate: true,
    autoRotateSpeed: 0.3,
    autoMovement: true,
    activeAction: null,
    isBooted: false,       // Boot lock screen state
    // Joint Overrides
    headYaw: 0,
    headPitch: 0,
    clawClamp: 0,
    // Audio Synthesizer parameters
    synthFreq: 80,
    synthLfo: 3,
    synthVoice: false, // Text-To-Speech robotic updates
  });

  const getRGBStr = (hex) => {
    let cleanHex = hex.replace("#", "");
    if (cleanHex.length === 3) {
      cleanHex = cleanHex.split("").map((c) => c + c).join("");
    }
    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);
    return `${r}, ${g}, ${b}`;
  };

  const rgb = getRGBStr(customizer.ledColor);

  return (
    <div 
      style={{
        "--accent-color": customizer.ledColor,
        "--accent-color-rgb": rgb,
        "--accent-glow": `rgba(${rgb}, 0.45)`
      }}
      className={`w-full bg-[#080808] text-[#D9D9D9] font-space overflow-x-hidden selection:bg-[var(--accent-color)]/30 selection:text-white ${
        !customizer.isBooted ? "h-screen overflow-hidden" : ""
      }`}
    >
      <ScrollProgress />
      <HeroSection customizer={customizer} setCustomizer={setCustomizer} />

      <AboutSection customizer={customizer} />
      <SolutionsSection />
      <IndustriesSection />
      <ProductsSection />
      <TechStackSection />
      <WhyChooseRaytekSection />
      <ProcessSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

