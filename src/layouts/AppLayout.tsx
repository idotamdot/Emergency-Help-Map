import React from "react";

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black via-cosmic-mid to-cosmic-deep text-slate-100">
      {/* Aurora ambient glow */}
      <div className="pointer-events-none fixed inset-0 opacity-60 mix-blend-screen">
        <div className="absolute -top-40 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-aurora-blue blur-3xl" />
        <div className="absolute top-1/3 -left-24 h-64 w-64 rounded-full bg-aurora-pink blur-3xl" />
        <div className="absolute bottom-0 -right-24 h-72 w-72 rounded-full bg-aurora-gold blur-3xl" />
      </div>

      {/* Universal responsive content wrapper */}
      <main className="relative z-10 max-w-5xl mx-auto w-full px-4 py-6 sm:py-10">
        {children}
      </main>
    </div>
  );
};
