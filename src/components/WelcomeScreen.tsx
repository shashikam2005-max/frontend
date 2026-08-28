import React from 'react';
import { Sparkles, ShoppingBag } from 'lucide-react';
import { LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { motion } from 'motion/react';

interface WelcomeScreenProps {
  onStartAiStylist: () => void;
  onStartBrowse: () => void;
  language: LanguageCode;
  onToggleLanguage: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onStartAiStylist,
  onStartBrowse,
  language,
  onToggleLanguage,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  return (
    <div className="relative min-h-[92vh] flex flex-col justify-between items-center px-6 py-8 md:py-12 z-20 text-center select-none">
      {/* Top right language switch pill */}
      <div className="w-full flex justify-end">
        <button
          id="btn-welcome-lang"
          onClick={onToggleLanguage}
          className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md text-sm font-medium tracking-wide text-white transition-all shadow-md cursor-pointer"
        >
          {language === 'en' ? 'EN / සිං / த' : language === 'si' ? 'සිං / EN / த' : 'த / EN / සිං'}
        </button>
      </div>

      {/* Main Hero Branding Center */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="flex flex-col items-center max-w-3xl mx-auto my-auto"
      >
        {/* StyleCue Custom Hanger Monogram */}
        <div className="relative mb-6">
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-3xl bg-white/5 border border-white/20 backdrop-blur-xl flex items-center justify-center p-4 shadow-2xl">
            <svg
              viewBox="0 0 120 100"
              className="w-full h-full text-white/95 filter drop-shadow-[0_4px_16px_rgba(255,255,255,0.3)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Hook */}
              <path d="M60 22 C 60 12, 70 8, 70 16 C 70 24, 60 28, 60 36" />
              {/* Triangular Hanger Frame */}
              <path d="M60 36 L15 72 C 15 76, 20 80, 26 80 L94 80 C 100 80, 105 76, 105 72 Z" />
              {/* Stylized 'SC' Monogram Intertwined */}
              <path
                d="M52 48 C 44 48, 40 52, 40 58 C 40 68, 56 62, 56 72 C 56 78, 50 82, 44 82"
                stroke="#FACC15"
                strokeWidth="4.5"
              />
              <path
                d="M78 52 C 70 48, 60 52, 60 62 C 60 74, 72 78, 78 74"
                stroke="#FFFFFF"
                strokeWidth="4"
              />
            </svg>
          </div>
        </div>

        {/* Brand Name */}
        <div className="flex flex-col items-center mb-6">
          <span className="text-xs font-bold tracking-[0.4em] text-amber-300 uppercase mb-2">
            Haute Couture • Precision Tailoring
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-[0.25em] font-heading text-white drop-shadow-md">
            STYLECUE
          </h1>
        </div>

        {/* Headline & Subtitle */}
        <div className="space-y-3 mb-10 max-w-xl">
          <p className="text-2xl md:text-3xl font-light font-editorial italic tracking-wide text-white drop-shadow-md">
            {t.welcome.findStyle}
          </p>
          <p className="text-sm md:text-base font-light text-slate-200/90 leading-relaxed">
            {t.welcome.aiTailored}
          </p>
        </div>

        {/* Two Grand Interactive Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-5 w-full max-w-xl justify-center">
          <button
            id="btn-start-ai-stylist"
            onClick={onStartAiStylist}
            className="w-full sm:w-64 py-4 px-6 rounded-full gold-action-btn text-slate-950 font-extrabold text-sm md:text-base tracking-wider flex items-center justify-center gap-3 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-slate-950" />
            <span>{t.welcome.aiStylist}</span>
          </button>

          <button
            id="btn-start-browse"
            onClick={onStartBrowse}
            className="w-full sm:w-64 py-4 px-6 rounded-full bg-slate-900/60 hover:bg-slate-900/80 border border-white/25 hover:border-amber-400 text-white font-bold text-sm md:text-base tracking-wider flex items-center justify-center gap-3 backdrop-blur-xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5 text-amber-300" />
            <span>{t.welcome.browseShop}</span>
          </button>
        </div>
      </motion.div>

      {/* Subtle footer */}
      <div className="text-xs text-white/60 tracking-wider">
        {t.welcome.kioskSubtitle}
      </div>
    </div>
  );
};
