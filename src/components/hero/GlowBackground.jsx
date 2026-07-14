export default function GlowBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Base background color */}
      <div className="absolute inset-0 bg-[#080808]" />

      {/* Main radial glow in the center behind the robot */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 55% at 50% 50%, var(--accent-glow) 0%, rgba(17,17,17,0.7) 45%, rgba(8,8,8,0) 80%)",
        }}
      />



      {/* Fine grid texture */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 22%, rgba(217,217,217,0.3) 0 1px, transparent 1.2px), radial-gradient(circle at 75% 18%, var(--accent-glow) 0 1px, transparent 1.2px), radial-gradient(circle at 62% 72%, rgba(217,217,217,0.2) 0 1px, transparent 1.2px), radial-gradient(circle at 35% 80%, var(--accent-glow) 0 1px, transparent 1.2px)",
          backgroundSize: "180px 180px, 260px 260px, 220px 220px, 320px 320px",
        }}
      />

      {/* HUD line graphics */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.14]" preserveAspectRatio="none">
        <defs>
          <linearGradient id="raytekLineFade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent-color)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--accent-color)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--accent-color)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="0%" y1="20%" x2="100%" y2="20%" stroke="url(#raytekLineFade)" strokeWidth="0.75" />
        <line x1="0%" y1="80%" x2="100%" y2="80%" stroke="url(#raytekLineFade)" strokeWidth="0.75" />
        <line x1="15%" y1="0%" x2="15%" y2="100%" stroke="url(#raytekLineFade)" strokeWidth="0.75" />
        <line x1="85%" y1="0%" x2="85%" y2="100%" stroke="url(#raytekLineFade)" strokeWidth="0.75" />
      </svg>

      {/* Horizontal ambient lighting vignettes */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 75%, rgba(0,0,0,0.65) 100%)",
        }}
      />
    </div>
  );
}
