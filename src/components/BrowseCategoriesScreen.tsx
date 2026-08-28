import React, { useState } from 'react';
import { getCategoryCardsForGender } from '../data/fashionData';
import { GenderTarget, LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { motion } from 'motion/react';
import { Search, Sparkles } from 'lucide-react';

interface BrowseCategoriesScreenProps {
  language?: LanguageCode;
  onSelectCategory: (categoryId: string, gender: 'all' | GenderTarget) => void;
  onOpenAiStylist: () => void;
}

export const BrowseCategoriesScreen: React.FC<BrowseCategoriesScreenProps> = ({
  language = 'en',
  onSelectCategory,
  onOpenAiStylist,
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const [activeGender, setActiveGender] = useState<'all' | GenderTarget>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const currentCategories = getCategoryCardsForGender(activeGender);

  const filteredCategories = currentCategories.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto flex flex-col px-4 py-6 md:py-8"
    >
      {/* Search Bar matching prototype */}
      <div className="w-full max-w-4xl mx-auto mb-6">
        <div className="flex items-center gap-3 px-6 py-3.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xl shadow-lg focus-within:border-amber-400">
          <Search className="w-5 h-5 text-slate-300" />
          <input
            id="input-search-clothes"
            type="text"
            placeholder={t.categories.searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-white placeholder:text-slate-300 text-sm md:text-base outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-slate-300 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Gender Filter Pills */}
      <div className="flex items-center gap-3 justify-center mb-10">
        {[
          { id: 'all', label: t.catalog.all },
          { id: 'men', label: t.catalog.men },
          { id: 'women', label: t.catalog.women },
          { id: 'kids', label: t.catalog.kids },
        ].map((pill) => {
          const isSelected = activeGender === pill.id;
          return (
            <button
              key={pill.id}
              id={`pill-gender-${pill.id}`}
              onClick={() => setActiveGender(pill.id as any)}
              className={`px-7 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                isSelected
                  ? 'glass-btn-active transform scale-105'
                  : 'glass-btn-pill text-white/80'
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      {/* Section Heading */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl md:text-4xl font-light text-white tracking-tight drop-shadow-md">
            {t.categories.exploreTitle}
          </h2>
          <p className="text-xs md:text-sm text-slate-300 font-light mt-1">
            Viewing {activeGender === 'all' ? 'All Collections' : `${activeGender.toUpperCase()}'s Collection`}
          </p>
        </div>
        <button
          onClick={onOpenAiStylist}
          className="hidden sm:flex items-center gap-2 text-xs font-bold text-amber-300 hover:text-amber-200 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full border border-amber-400/40 backdrop-blur-md cursor-pointer transition-all"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Switch to AI Stylist</span>
        </button>
      </div>

      {/* 4 Category Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {filteredCategories.map((cat) => (
          <button
            key={cat.id}
            id={`card-category-${cat.id}`}
            onClick={() => onSelectCategory(cat.id, activeGender)}
            className="group relative rounded-3xl overflow-hidden glass-panel p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/50 cursor-pointer shadow-xl"
          >
            {/* Background Image Container */}
            <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden relative bg-slate-900">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

              {/* Text Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-col">
                <span className="text-[10px] font-extrabold tracking-widest text-amber-400 uppercase mb-1">
                  {cat.itemCount}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-white leading-tight">
                  {cat.name}
                </h3>
              </div>
            </div>
          </button>
        ))}
      </div>
    </motion.div>
  );
};
