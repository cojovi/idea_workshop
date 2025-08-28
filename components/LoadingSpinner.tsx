import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-6 text-center p-8">
      <div className="relative w-32 h-32">
        {/* Outer gear */}
        <svg className="absolute w-full h-full text-workbench-wood animate-spin-slow" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 10V0L45 5H55L50 0V10ZM50 90V100L55 95H45L50 100V90ZM90 50H100L95 45V55L100 50H90ZM10 50H0L5 55V45L0 50H10ZM78.28 21.72L85.35 14.65L81.82 11.11L74.75 18.18L78.28 21.72ZM21.72 78.28L14.65 85.35L11.11 81.82L18.18 74.75L21.72 78.28ZM78.28 78.28L85.35 85.35L81.82 88.89L74.75 81.82L78.28 78.28ZM21.72 21.72L14.65 14.65L11.11 18.18L18.18 24.24L21.72 21.72Z" fill="currentColor"/>
            <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="6"/>
        </svg>
        {/* Inner glowing rings */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border-4 border-dashed rounded-full border-accent-lime shadow-glow-lime animate-spin"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-sunset-pink/50 shadow-glow-pink animate-pulse-bright"></div>
      </div>
      <p className="text-2xl text-lamp-glow font-bold drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]" style={{ fontFamily: "'Kalam', cursive" }}>
        Tinkering with the AI...
      </p>
      <p className="text-slate-200">Firing up the idea-synthesizer and aligning the logic circuits!</p>
    </div>
  );
};

export default LoadingSpinner;