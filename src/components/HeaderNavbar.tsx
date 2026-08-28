import React from 'react';
import { AppView, BackgroundTheme, LanguageCode } from '../types';
import { ShoppingBag, Sparkles, Globe, Sun, Moon, Image as ImageIcon } from 'lucide-react';

interface HeaderNavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
  cartCount: number;
  bgTheme: BackgroundTheme;
  onThemeChange: (theme: BackgroundTheme) => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  currentView,
  onNavigate,
  cartCount,
  bgTheme,
  onThemeChange,
  language,
  onLanguageChange,
}) => {
  // Don't render top step progress bar on welcome screen
  if (currentView === 'welcome') {
    return null;
  }

  // Calculate step number and percentage for AI Stylist & Cart paths
  let stepTitle = 'AI STYLIST ASSISTANT PATH';
  let stepText = 'STEP 1 OF 6 (16%)';
  let progressPercent = 16;

  if (currentView === 'ai_gender') {
    stepTitle = 'AI STYLIST ASSISTANT PATH';
    stepText = 'STEP 1 OF 6 (16%)';
    progressPercent = 16.6;
  } else if (currentView === 'ai_category') {
    stepTitle = 'AI STYLIST ASSISTANT PATH';
    stepText = 'STEP 2 OF 6 (33%)';
    progressPercent = 33.3;
  } else if (currentView === 'ai_occasion') {
    stepTitle = 'AI STYLIST ASSISTANT PATH';
    stepText = 'STEP 3 OF 6 (50%)';
    progressPercent = 50;
  } else if (currentView === 'ai_skintone') {
    stepTitle = 'AI STYLIST ASSISTANT PATH';
    stepText = 'STEP 4 OF 6 (66%)';
    progressPercent = 66.6;
  } else if (currentView === 'ai_fit') {
    stepTitle = 'AI STYLIST ASSISTANT PATH';
    stepText = 'STEP 5 OF 6 (83%)';
    progressPercent = 83.3;
  } else if (currentView === 'ai_bodytype') {
    stepTitle = 'AI STYLIST ASSISTANT PATH';
    stepText = 'STEP 6 OF 6 (100%)';
    progressPercent = 100;
  } else if (currentView === 'ai_match_results') {
    stepTitle = 'YOUR CURATED AI MATCH';
    stepText = 'STEP 5 OF 6 (83%)';
    progressPercent = 83.3;
  } else if (currentView === 'browse_categories') {
    stepTitle = 'EXPLORE COLLECTION';
    stepText = 'BROWSE MODE';
    progressPercent = 40;
  } else if (currentView === 'browse_catalog' || currentView === 'browse_product_detail') {
    stepTitle = 'STYLECUE BOUTIQUE';
    stepText = 'CATALOG VIEW';
    progressPercent = 70;
  } else if (currentView === 'cart_review') {
    stepTitle = 'ORDER REVIEW & CHECKOUT';
    stepText = 'STEP 6 OF 6 (100%)';
    progressPercent = 100;
  } else if (currentView === 'order_confirmed') {
    stepTitle = 'FITTING CABIN DISPATCH';
    stepText = 'SESSION CONFIRMED';
    progressPercent = 100;
  }

  return (
    <header className="w-full pt-4 px-6 md:px-12 z-30 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        {/* Logo & Brand */}
        <button
          id="btn-nav-home"
          onClick={() => onNavigate('welcome')}
          className="flex items-center gap-3 group text-left cursor-pointer transition-transform hover:scale-[1.02]"
        >
          {/* Stylized Coat Hanger Icon */}
          <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-md group-hover:border-amber-400/60 transition-colors">
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-amber-300 fill-none stroke-current stroke-2 stroke-linecap-round stroke-linejoin-round"
            >
              <path d="M12 4a2 2 0 0 0-2 2c0 1.5 2 2 2 4" />
              <path d="m2 18 10-8 10 8H2z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-[0.2em] font-heading text-white">
              STYLECUE
            </span>
          </div>
        </button>

        {/* Right utility toolbar: Theme switcher, language, Cart */}
        <div className="flex items-center gap-3">
          {/* Background backdrop picker */}
          <div className="hidden sm:flex items-center p-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-slate-200">
            <button
              title="Serene Sky Theme"
              onClick={() => onThemeChange('clouds')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                bgTheme === 'clouds' ? 'bg-amber-400 text-slate-950 font-semibold shadow-sm' : 'hover:text-white'
              }`}
            >
              Sky
            </button>
            <button
              title="Twilight Purple Theme"
              onClick={() => onThemeChange('purple_gradient')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                bgTheme === 'purple_gradient' ? 'bg-amber-400 text-slate-950 font-semibold shadow-sm' : 'hover:text-white'
              }`}
            >
              Twilight
            </button>
            <button
              title="Winter Lake Theme"
              onClick={() => onThemeChange('winter_lake')}
              className={`px-2.5 py-1 rounded-full transition-all ${
                bgTheme === 'winter_lake' ? 'bg-amber-400 text-slate-950 font-semibold shadow-sm' : 'hover:text-white'
              }`}
            >
              Lake
            </button>
          </div>

          {/* Language selector */}
          <div className="flex items-center px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs text-white/90">
            <span className="font-medium tracking-wide">
              {language === 'en' ? 'EN' : language === 'si' ? 'සිං' : 'த'}
            </span>
            <span className="mx-1.5 opacity-40">/</span>
            <button
              onClick={() => onLanguageChange(language === 'en' ? 'si' : language === 'si' ? 'ta' : 'en')}
              className="hover:text-amber-300 text-[11px] underline underline-offset-2 opacity-80 hover:opacity-100 transition-opacity"
            >
              {language === 'en' ? 'සිං / த' : language === 'si' ? 'EN / த' : 'EN / සිං'}
            </button>
          </div>

          {/* Cart / Fitting Room button */}
          <button
            id="btn-nav-cart"
            onClick={() => onNavigate('cart_review')}
            className="relative flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-sm font-medium text-white transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-amber-300" />
            <span className="hidden sm:inline">Fitting Bag</span>
            {cartCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-bold text-xs">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Yellow Step Progress Bar with Title and Percentage */}
      <div className="w-full flex flex-col gap-1 mt-1">
        <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-slate-300 uppercase">
          <span className="text-white/80">{stepTitle}</span>
          <span className="text-amber-300">{stepText}</span>
        </div>
        <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden backdrop-blur-xs">
          <div
            className="h-full bg-gradient-to-r from-amber-400 to-amber-300 rounded-full transition-all duration-500 ease-out shadow-[0_0_12px_rgba(250,204,21,0.7)]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </header>
  );
};
