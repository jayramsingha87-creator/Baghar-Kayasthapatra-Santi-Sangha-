import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Globe, Menu as MenuIcon, X } from 'lucide-react';
import { CLUB_INFO, CLUB_LOGO_PATH, NAV_ITEMS, t } from '../data/content';
import { Language, NavSection } from '../types';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  activeSection,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (section: NavSection) => {
    onNavigate(section);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#110C0B]/92 backdrop-blur-xl border-b border-[#E8C574]/18 text-[#F9F6F1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Lockup */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-left shrink-0 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C574]"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#F9F6F1] border border-[#E8C574]/70 p-0.5 flex items-center justify-center overflow-hidden shrink-0 shadow-md transition-transform duration-200 group-hover:scale-105">
            <img
              src={CLUB_LOGO_PATH}
              alt={t(CLUB_INFO.name, lang)}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-display text-base sm:text-lg lg:text-[1.2rem] font-bold tracking-tight text-[#F9F6F1] whitespace-nowrap truncate max-w-[180px] sm:max-w-none group-hover:text-[#E8C574] transition-colors">
            {t(CLUB_INFO.name, lang)}
          </span>
        </button>

        {/* Zone 2: Exact 6 Top Navigation Links with Spring Indicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-2 text-[14.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C574] ${
                  isActive
                    ? 'text-[#E8C574]'
                    : 'text-[#F9F6F1]/80 hover:text-[#F9F6F1]'
                }`}
              >
                <span className="relative z-10">{t(item.label, lang)}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute left-3.5 right-3.5 -bottom-[1px] h-[2px] bg-[#E8C574]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switch + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'bn' ? 'Switch to English' : 'বাংলায় পরিবর্তন করুন'}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md border border-[#E8C574]/45 bg-[#9E191E] text-[#F9F6F1] hover:bg-[#B81F25] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#E8C574]" aria-hidden="true" />
            <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#F9F6F1]/18 bg-[#1B1311] text-[#F9F6F1] hover:border-[#E8C574]/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E8C574]/15 bg-[#150F0E] px-4 py-4">
          <nav className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`px-4 py-2.5 rounded-md text-sm font-medium text-left transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#9E191E] text-[#F9F6F1] border border-[#E8C574]/45'
                      : 'bg-[#1E1614] text-[#F9F6F1]/85 hover:text-white border border-[#F9F6F1]/10'
                  }`}
                >
                  {t(item.label, lang)}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
