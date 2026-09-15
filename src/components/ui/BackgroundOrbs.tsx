"use client";

export function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Primary orb - top left */}
      <div
        className="absolute blob"
        style={{
          width: "600px",
          height: "600px",
          top: "-200px",
          left: "-200px",
          background:
            "radial-gradient(circle, hsl(195 100% 60% / 0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      {/* Secondary orb - right */}
      <div
        className="absolute blob"
        style={{
          width: "500px",
          height: "500px",
          top: "30%",
          right: "-150px",
          background:
            "radial-gradient(circle, hsl(260 60% 65% / 0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
          animationDelay: "-3s",
        }}
      />
      {/* Accent orb - bottom center */}
      <div
        className="absolute blob"
        style={{
          width: "400px",
          height: "400px",
          bottom: "10%",
          left: "30%",
          background:
            "radial-gradient(circle, hsl(162 75% 55% / 0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
          animationDelay: "-6s",
        }}
      />
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
