import React, { useEffect, useState } from "react";

// Pencilwood – Ultra Premium Loading Screen (Dark Theme)
// High-end sci‑fi SaaS style loading screen
// Ready for Figma reference + production implementation
// Tailwind CSS required

export default function Loader() {
  const messages = [
    "Initializing Workspace…",
    "Syncing Tasks & Environment…",
    "Preparing Productivity Engine…",
    "Calibrating User Dashboard…",
    "Launching Pencilwood TaskVerse…",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-screen bg-[#0b0f15] overflow-hidden relative flex items-center justify-center text-gray-100">

      {/* Animated Fog Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f15] via-[#0f1620] to-[#0b0f15] opacity-40 animate-[fogMove_14s_linear_infinite]"></div>

      {/* Particles Layer */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {Array.from({ length: 60 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-[floatUp_6s_linear_infinite]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: Math.random() * 0.6,
            }}
          />
        ))}
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center gap-6">

        {/* Glowing Logo */}
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-[0_0_40px_#10b98155] flex items-center justify-center text-2xl font-extrabold animate-pulse">
          PW
        </div>

        {/* Morphing Loader Ring */}
        <div className="relative w-24 h-24">
          <div className="absolute inset-0 border-4 border-transparent rounded-full border-t-emerald-500 animate-spin"></div>
          <div className="absolute inset-2 border-4 border-transparent rounded-full border-b-cyan-400 animate-[spin_5s_linear_infinite_reverse]"></div>
        </div>

        {/* Cycling Text */}
        <div className="text-base text-gray-300 tracking-wide animate-fadeSmooth">
          {messages[index]}
        </div>
      </div>

      {/* Right side vertical pulse bars */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-40">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="w-1 rounded bg-gradient-to-b from-emerald-400 to-cyan-400 animate-[barPulse_2.4s_ease_infinite]"
            style={{ height: `${20 + i * 8}px`, animationDelay: `${i * 0.25}s` }}
          ></div>
        ))}
      </div>

      {/* Keyframe Animations */}
      <style>{`
        @keyframes fogMove {
          0% { transform: translateX(-10%); }
          100% { transform: translateX(10%); }
        }
        @keyframes floatUp {
          0% { transform: translateY(40px); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateY(-40px); opacity: 0; }
        }
        @keyframes barPulse {
          0%, 100% { transform: scaleY(0.4); }
          50% { transform: scaleY(1); }
        }
        @keyframes fadeSmooth {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}