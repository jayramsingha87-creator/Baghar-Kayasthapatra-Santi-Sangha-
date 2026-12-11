import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Calendar, MapPin, Ticket, Trophy } from 'lucide-react';
import { CLUB_INFO, GALLERY_PHOTOS, PUJA_SCHEDULE, t } from '../data/content';
import { Language, NavSection } from '../types';
import { HeroSlideshow } from './HeroSlideshow';

interface HomeSectionProps {
  lang: Language;
  bookedLotteryCount: number;
  totalCompetitionCount: number;
  onNavigate: (section: NavSection) => void;
  onOpenLottery: () => void;
  onOpenCompetition: () => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  lang,
  bookedLotteryCount,
  totalCompetitionCount,
  onNavigate,
  onOpenLottery,
  onOpenCompetition,
}) => {
  const [selectedDayIdx, setSelectedDayIdx] = useState(2); // Highlight Maha Ashtami by default
  const availableTickets = Math.max(0, 500 - bookedLotteryCount);
  const lotteryPercent = Math.round((bookedLotteryCount / 500) * 100);

  const schedulePhotos = [
    GALLERY_PHOTOS[4], // Shashthi / Khuti Puja
    GALLERY_PHOTOS[8], // Saptami Nabapatrika Ghat
    GALLERY_PHOTOS[2], // Ashtami Sandhi Puja 108 Lamps
    GALLERY_PHOTOS[0], // Navami Full Idol
    GALLERY_PHOTOS[13], // Dashami Boron
  ];

  const activeSchedule = PUJA_SCHEDULE[selectedDayIdx];
  const activePhoto = schedulePhotos[selectedDayIdx] || GALLERY_PHOTOS[0];

  return (
    <div>
      {/* 1. Monumental Animated Hero */}
      <HeroSlideshow
        lang={lang}
        onExploreEvents={() => onNavigate('events')}
        onOpenLottery={onOpenLottery}
      />

      {/* 2. Architectural 4-Cell Operational Ledger */}
      <section className="bg-[#F9F6F1] border-b border-[#E2D9CC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2D9CC]">
            <div className="py-6 sm:pr-6 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between text-xs text-[#5A4E49]">
                <span>{lang === 'bn' ? 'শারদোৎসব ২০২৬' : 'Festival Dates'}</span>
                <Calendar className="w-4 h-4 text-[#9E191E]" aria-hidden="true" />
              </div>
              <p className="font-display text-xl font-bold text-[#151110]">
                {lang === 'bn' ? '১৭ – ২১ অক্টোবর' : '17 – 21 October'}
              </p>
              <p className="text-xs text-[#5A4E49]">
                {lang === 'bn' ? 'মহাষষ্ঠী থেকে বিজয়া দশমী' : 'Maha Shashthi to Dashami'}
              </p>
            </div>

            <div className="py-6 sm:px-6 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between text-xs text-[#5A4E49]">
                <span>{lang === 'bn' ? 'মণ্ডপ প্রাঙ্গণ' : 'Puja Venue'}</span>
                <MapPin className="w-4 h-4 text-[#9E191E]" aria-hidden="true" />
              </div>
              <p className="font-display text-xl font-bold text-[#151110]">
                {lang === 'bn' ? 'বাঘাড় কায়স্থপাড়া' : 'Baghar Kayasthapara'}
              </p>
              <p className="text-xs text-[#5A4E49]">
                {lang === 'bn' ? 'পূর্ব বর্ধমান, পশ্চিমবঙ্গ' : 'Purba Bardhaman, WB'}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenLottery}
              className="py-6 sm:px-6 text-left flex flex-col justify-between gap-2 group cursor-pointer hover:bg-[#F1ECE3]/70 transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-[#5A4E49]">
                <span>{lang === 'bn' ? 'লটারি (০০১–৫০০)' : 'Lottery (001–500)'}</span>
                <ArrowUpRight className="w-4 h-4 text-[#9E191E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-mono text-xl font-bold text-[#9E191E] tabular-nums">
                  {availableTickets}
                  <span className="text-xs font-sans font-normal text-[#5A4E49] ml-1.5">
                    {lang === 'bn' ? 'টি উপলব্ধ' : 'available'}
                  </span>
                </p>
                <span className="font-mono text-xs text-[#5A4E49] tabular-nums">
                  {bookedLotteryCount}/500
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#E2D9CC] overflow-hidden">
                <div
                  className="h-full bg-[#9E191E] transition-all duration-300"
                  style={{ width: `${Math.max(lotteryPercent, bookedLotteryCount > 0 ? 3 : 0)}%` }}
                />
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenCompetition}
              className="py-6 sm:pl-6 text-left flex flex-col justify-between gap-2 group cursor-pointer hover:bg-[#F1ECE3]/70 transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-[#5A4E49]">
                <span>{lang === 'bn' ? 'প্রতিযোগিতা (৫ বিভাগ)' : 'Competitions (5 Events)'}</span>
                <Trophy className="w-4 h-4 text-[#C8922E]" aria-hidden="true" />
              </div>
              <p className="font-mono text-xl font-bold text-[#151110] tabular-nums">
                {totalCompetitionCount}
                <span className="text-xs font-sans font-normal text-[#5A4E49] ml-1.5">
                  {lang === 'bn' ? 'জন নথিভুক্ত' : 'registered'}
                </span>
              </p>
              <p className="text-xs font-semibold text-[#9E191E] group-hover:underline">
                {lang === 'bn' ? 'সংগীত · নৃত্য · কবিতা · অংকন · কুইজ' : 'Music · Dance · Poetry · Drawing · Quiz'}
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Split Stage: Interactive 5-Day Sharadiya Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9E191E]">
              {lang === 'bn' ? '০১. শারদীয় নির্ঘণ্ট ২০২৬' : '01. Sharadiya Schedule 2026'}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#151110] mt-2">
              {lang === 'bn' ? 'পাঁচ দিনের উৎসব পরিক্রমা' : 'Five Days of Devotion & Culture'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('events')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#9E191E] hover:text-[#741014] cursor-pointer whitespace-nowrap"
          >
            <span>{lang === 'bn' ? 'সকল অনুষ্ঠান ও নিয়মাবলী' : 'All Programs & Rules'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Cols: Interactive Day Selector List */}
          <div className="lg:col-span-7 flex flex-col justify-between divide-y divide-[#E2D9CC] border-y border-[#E2D9CC]">
            {PUJA_SCHEDULE.map((item, idx) => {
              const isSelected = idx === selectedDayIdx;
              return (
                <button
                  key={item.date.en}
                  type="button"
                  onClick={() => setSelectedDayIdx(idx)}
                  className={`w-full text-left py-5 px-4 sm:px-5 transition-colors duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5 ${
                    isSelected
                      ? 'bg-[#110C0B] text-[#F9F6F1]'
                      : 'bg-transparent text-[#151110] hover:bg-[#F1ECE3]'
                  }`}
                >
                  <div className="flex items-baseline gap-3 sm:w-44 shrink-0">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#E8C574]' : 'text-[#9E191E]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-display text-xl font-bold">{t(item.day, lang)}</span>
                  </div>
                  <div className="flex-1 space-y-1">
                    <p
                      className={`text-xs font-medium ${
                        isSelected ? 'text-[#E8C574]' : 'text-[#5A4E49]'
                      }`}
                    >
                      {t(item.date, lang)}
                    </p>
                    <p
                      className={`text-sm leading-relaxed ${
                        isSelected ? 'text-[#F9F6F1]/90' : 'text-[#3A2E2A]'
                      }`}
                    >
                      {t(item.rituals, lang)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right 5 Cols: Synchronized Editorial Visual Card */}
          <div className="lg:col-span-5 relative rounded-xl overflow-hidden bg-[#110C0B] border border-[#E2D9CC] min-h-[340px] lg:min-h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhoto.id + selectedDayIdx}
                initial={{ opacity: 0.25, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <img
                  src={activePhoto.src}
                  alt={t(activePhoto.title, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0A0A]/92 via-[#0F0A0A]/35 to-transparent" />
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-7 text-[#F9F6F1]">
              <p className="font-mono text-xs text-[#E8C574] tabular-nums">
                {t(activeSchedule.date, lang)}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1">
                {t(activeSchedule.day, lang)}
              </h3>
              <p className="text-xs sm:text-sm text-[#E4D9C8] mt-2 leading-relaxed">
                {t(activePhoto.caption, lang)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Asymmetric Editorial Bento Showcase — Festival Highlights & Quick Portals */}
      <section className="bg-[#110C0B] text-[#F9F6F1] border-t border-[#E8C574]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#E8C574]">
                {lang === 'bn' ? '০২. স্মৃতির অ্যালবাম ও অংশগ্রহণ' : '02. Visual Chronicle & Portals'}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#F9F6F1] mt-2">
                {lang === 'bn' ? 'শান্তি সংঘের শারদীয় আঙিনা' : 'Inside Shanti Sangha’s Celebrations'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8C574] hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>
                {lang === 'bn'
                  ? `সব ছবি দেখুন (${GALLERY_PHOTOS.length})`
                  : `Browse All ${GALLERY_PHOTOS.length} Photos`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Asymmetric 12-Col Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Lead Large Photo */}
            <figure
              onClick={() => onNavigate('gallery')}
              className="md:col-span-7 relative rounded-xl overflow-hidden border border-[#F9F6F1]/12 group cursor-pointer min-h-[300px] sm:min-h-[380px]"
            >
              <img
                src={GALLERY_PHOTOS[0].src}
                alt={t(GALLERY_PHOTOS[0].title, lang)}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0807]/90 via-transparent to-transparent" />
              <figcaption className="absolute bottom-0 inset-x-0 p-6">
                <p className="text-xs text-[#E8C574]">{t(GALLERY_PHOTOS[0].dateLabel, lang)}</p>
                <p className="font-display text-2xl font-bold text-[#F9F6F1] mt-1">
                  {t(GALLERY_PHOTOS[0].title, lang)}
                </p>
              </figcaption>
            </figure>

            {/* Right Stack: Lottery CTA Tile + 2 Companion Photos */}
            <div className="md:col-span-5 grid grid-cols-2 gap-5">
              <div className="col-span-2 rounded-xl bg-gradient-to-br from-[#9E191E] to-[#6B0E12] border border-[#E8C574]/35 p-6 flex flex-col justify-between gap-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#E8C574]">
                      {lang === 'bn' ? 'অনলাইন বুকিং চলছে' : 'Live Digital Booking'}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#F9F6F1] mt-1">
                      {lang === 'bn' ? 'শারদীয় লটারি (০০১–৫০০)' : 'Sharadiya Lottery (001–500)'}
                    </h3>
                  </div>
                  <Ticket className="w-6 h-6 text-[#E8C574] shrink-0" />
                </div>
                <p className="text-sm text-[#F9F6F1]/88 leading-relaxed">
                  {lang === 'bn'
                    ? 'আপনার পছন্দের টিকিট নম্বর নির্বাচন করে UPI কিউআর কোডে পেমেন্ট করুন এবং তাৎক্ষণিক রেফারেন্স রশিদ পান।'
                    : 'Choose your preferred ticket number, complete quick UPI QR payment, and get an instant reference receipt.'}
                </p>
                <button
                  type="button"
                  onClick={onOpenLottery}
                  className="self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#F9F6F1] text-[#741014] hover:bg-[#E8C574] hover:text-[#110C0B] text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{lang === 'bn' ? 'টিকিট নির্বাচন করুন' : 'Select Your Ticket'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {[GALLERY_PHOTOS[2], GALLERY_PHOTOS[1]].map((photo) => (
                <figure
                  key={photo.id}
                  onClick={() => onNavigate('gallery')}
                  className="relative rounded-xl overflow-hidden border border-[#F9F6F1]/12 group cursor-pointer aspect-[4/3]"
                >
                  <img
                    src={photo.src}
                    alt={t(photo.title, lang)}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0807]/85 via-transparent to-transparent" />
                  <figcaption className="absolute bottom-0 inset-x-0 p-3">
                    <p className="text-xs font-semibold text-[#F9F6F1] line-clamp-1">
                      {t(photo.title, lang)}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
