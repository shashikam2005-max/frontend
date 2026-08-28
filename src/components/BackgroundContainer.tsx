import React from 'react';
import { BackgroundTheme } from '../types';

interface BackgroundContainerProps {
  theme: BackgroundTheme;
  children: React.ReactNode;
}

export const BackgroundContainer: React.FC<BackgroundContainerProps> = ({
  theme,
  children,
}) => {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden transition-colors duration-700">
      {/* Background Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {theme === 'clouds' && (
          <div className="absolute inset-0 bg-[#154c8a]">
            {/* Aerial Blue Sky & Cloud layer */}
            <img
              src="https://images.unsplash.com/photo-1513002749550-c59d786b8e6c?auto=format&fit=crop&w=2000&q=80"
              alt="Sky backdrop"
              className="w-full h-full object-cover object-center opacity-60 filter saturate-125"
            />
            {/* Gradient Vignette overlay for UI contrast */}
            <div className="absolute inset-0 bg-gradient-to-b from-blue-950/40 via-blue-900/20 to-blue-950/60 backdrop-blur-[2px]" />
          </div>
        )}

        {theme === 'purple_gradient' && (
          <div className="absolute inset-0 bg-gradient-to-br from-[#7B4B94] via-[#5C3D75] to-[#2E1A47]">
            {/* Subtle atmospheric glow orbs */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-purple-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl" />
            <div className="absolute inset-0 bg-radial from-transparent via-black/10 to-black/40" />
          </div>
        )}

        {theme === 'winter_lake' && (
          <div className="absolute inset-0 bg-[#0B2545]">
            {/* Snowy trees reflecting on blue frozen lake */}
            <img
              src="https://images.unsplash.com/photo-1491555103944-7c647fd857e6?auto=format&fit=crop&w=2000&q=80"
              alt="Winter Lake reflection"
              className="w-full h-full object-cover object-center opacity-45 filter contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0F3057]/70 via-[#0B2545]/50 to-[#051923]/85 backdrop-blur-[1px]" />
          </div>
        )}
      </div>

      {/* Main Foreground Interactive Content */}
      <div className="relative z-10 w-full flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
};
