import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, Pause, Play, Ticket } from 'lucide-react';
import { CLUB_INFO, CLUB_LOGO_PATH, HERO_SLIDES, t } from '../data/content';
import { Language } from '../types';

interface HeroSlideshowProps {
  lang: Language;
  onExploreEvents: () => void;
  onOpenLottery: () => void;
}

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({
  lang,
  onExploreEvents,
  onOpenLottery,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[currentIndex];
  const nextSlide = HERO_SLIDES[(currentIndex + 1) % HERO_SLIDES.length];
  const thirdSlide = HERO_SLIDES[(currentIndex + 2) % HERO_SLIDES.length];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section className="relative w-full min-h-[640px] lg:min-h-[740px] overflow-hidden bg-[#110C0B] text-[#F9F6F1] flex flex-col justify-between">
      {/* Full-Bleed Animated Ken Burns + Crossfade Background */}
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <img
            src={currentSlide.src}
            alt={t(currentSlide.title, lang)}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover object-center ${
              currentIndex % 2 === 0 ? 'animate-ken-burns-in' : 'animate-ken-burns-pan'
            }`}
          />
        </motion.div>
      </AnimatePresence>

      {/* Architectural Editorial Scrim */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0F0A0A]/94 via-[#160C0B]/78 to-[#110C0B]/48"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#110C0B] via-transparent to-[#110C0B]/40"
        aria-hidden="true"
      />

      {/* Main Content Stage */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-10 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left 7 Cols: Emblem, Monumental Editorial Display Type & CTAs */}
          <div className="lg:col-span-7 space-y-7">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#F9F6F1] p-1.5 border-2 border-[#E8C574] shadow-2xl shrink-0">
                <img
                  src={CLUB_LOGO_PATH}
                  alt={t(CLUB_INFO.name, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#E8C574]">
                  {t(CLUB_INFO.festivalEdition, lang)}
                  <span className="mx-2 text-[#F9F6F1]/40" aria-hidden="true">
                    ·
                  </span>
                  {t(CLUB_INFO.location, lang)}
                </p>
                <p className="text-xs text-[#F9F6F1]/75">
                  {lang === 'bn'
                    ? 'সর্বজনীন দুর্গোৎসব · ১৭ – ২১ অক্টোবর ২০২৬'
                    : 'Sarbojanin Durga Puja · 17 – 21 October 2026'}
                </p>
              </div>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] leading-[1.1] font-bold text-[#F9F6F1] tracking-tight">
              {t(CLUB_INFO.name, lang)}
            </h1>

            <p className="text-base sm:text-lg text-[#E4D9C8] max-w-xl leading-relaxed">
              {t(CLUB_INFO.heroTagline, lang)}
            </p>

            {/* Primary & Secondary Action Bar */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onExploreEvents}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#9E191E] hover:bg-[#B81F25] text-[#F9F6F1] font-semibold text-sm sm:text-base border border-[#E8C574]/40 transition-all duration-150 cursor-pointer whitespace-nowrap"
              >
                <CalendarDays className="w-4 h-4 text-[#E8C574]" aria-hidden="true" />
                <span>{lang === 'bn' ? 'অনুষ্ঠান দেখুন' : 'Explore Events'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenLottery}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#F9F6F1]/10 hover:bg-[#F9F6F1]/18 backdrop-blur-md text-[#F9F6F1] font-semibold text-sm sm:text-base border border-[#F9F6F1]/25 hover:border-[#E8C574]/60 transition-all duration-150 cursor-pointer whitespace-nowrap"
              >
                <Ticket className="w-4 h-4 text-[#E8C574]" aria-hidden="true" />
                <span>{lang === 'bn' ? 'লটারি বুক করুন (০০১–৫০০)' : 'Book Lottery (001–500)'}</span>
              </button>
            </div>
          </div>

          {/* Right 5 Cols: Floating 3D Perspective Showcase Stack */}
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-center">
            <div className="relative w-full max-w-[400px] h-[270px] sm:h-[310px] [perspective:1400px]">
              {/* Back Depth Card */}
              <div
                className="absolute inset-0 rounded-xl overflow-hidden border border-[#E8C574]/20 bg-[#1B1311] opacity-45 transition-transform duration-700"
                style={{
                  transform: 'translate3d(24px, -18px, -90px) rotateY(-12deg) scale(0.9)',
                }}
              >
                <img
                  src={thirdSlide.src}
                  alt={t(thirdSlide.title, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Mid Depth Card */}
              <div
                className="absolute inset-0 rounded-xl overflow-hidden border border-[#E8C574]/35 bg-[#1B1311] opacity-75 transition-transform duration-700"
                style={{
                  transform: 'translate3d(12px, -9px, -45px) rotateY(-6deg) scale(0.95)',
                }}
              >
                <img
                  src={nextSlide.src}
                  alt={t(nextSlide.title, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Active Front Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 20, rotateY: 12, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, rotateY: -2, scale: 1 }}
                  exit={{ opacity: 0, y: -16, rotateY: -10, scale: 0.95 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-xl overflow-hidden border border-[#E8C574]/65 shadow-2xl bg-[#110C0B]"
                >
                  <img
                    src={currentSlide.src}
                    alt={t(currentSlide.title, lang)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D0807]/95 via-[#0D0807]/65 to-transparent p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#E8C574] tabular-nums">
                      <span>
                        {String(currentIndex + 1).padStart(2, '0')} /{' '}
                        {String(HERO_SLIDES.length).padStart(2, '0')}
                      </span>
                      <span>{t(currentSlide.dateLabel, lang)}</span>
                    </div>
                    <p className="font-display text-base sm:text-lg font-bold text-[#F9F6F1] line-clamp-1 mt-1">
                      {t(currentSlide.title, lang)}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Architectural Filmstrip & Progress Rail */}
      <div className="relative z-10 border-t border-[#F9F6F1]/12 bg-[#110C0B]/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Clickable Thumbnail Filmstrip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {HERO_SLIDES.map((slide, idx) => {
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`View slide ${idx + 1}: ${t(slide.title, lang)}`}
                  className={`relative w-12 h-8 sm:w-14 sm:h-9 rounded overflow-hidden shrink-0 border transition-all duration-200 cursor-pointer ${
                    isCurrent
                      ? 'border-[#E8C574] opacity-100 scale-105'
                      : 'border-[#F9F6F1]/15 opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={slide.src}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  {isCurrent && !isPaused && (
                    <span
                      key={`prog-${currentIndex}`}
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-[#E8C574] animate-slide-progress"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Playback Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
            <span className="font-mono text-xs text-[#E4D9C8]/75 tabular-nums mr-1">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(HERO_SLIDES.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={lang === 'bn' ? 'পূর্ববর্তী ছবি' : 'Previous photo'}
              className="w-8 h-8 rounded-md bg-[#F9F6F1]/10 hover:bg-[#9E191E] border border-[#F9F6F1]/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              className="w-8 h-8 rounded-md bg-[#F9F6F1]/10 hover:bg-[#9E191E] border border-[#F9F6F1]/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={lang === 'bn' ? 'পরবর্তী ছবি' : 'Next photo'}
              className="w-8 h-8 rounded-md bg-[#F9F6F1]/10 hover:bg-[#9E191E] border border-[#F9F6F1]/15 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
