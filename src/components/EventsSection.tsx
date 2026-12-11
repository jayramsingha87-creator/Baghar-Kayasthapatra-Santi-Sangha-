import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Drama,
  MapPin,
  Music,
  ScrollText,
  Sparkles,
  Ticket,
  Trophy,
  X,
} from 'lucide-react';
import { EVENT_DETAILS, t } from '../data/content';
import {
  CompetitionCategoryId,
  CompetitionEntry,
  EventDetailItem,
  Language,
  LotteryBooking,
} from '../types';
import { LotterySection } from './LotterySection';
import { CompetitionSection } from './CompetitionSection';

interface EventsSectionProps {
  lang: Language;
  initialSubView?: 'hub' | 'lottery' | 'competition';
  lotteryBookings: Record<string, LotteryBooking>;
  onConfirmLotteryBooking: (booking: LotteryBooking) => void;
  competitionEntries: Record<CompetitionCategoryId, CompetitionEntry[]>;
  onAddCompetitionEntry: (
    category: CompetitionCategoryId,
    data: Omit<CompetitionEntry, 'id' | 'serialNo' | 'registeredAt' | 'category'>
  ) => CompetitionEntry;
  onNotify: (msg: string) => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({
  lang,
  initialSubView = 'hub',
  lotteryBookings,
  onConfirmLotteryBooking,
  competitionEntries,
  onAddCompetitionEntry,
  onNotify,
}) => {
  const [subView, setSubView] = useState<'hub' | 'lottery' | 'competition'>(initialSubView);
  const [selectedDetail, setSelectedDetail] = useState<EventDetailItem | null>(null);

  useEffect(() => {
    setSubView(initialSubView);
  }, [initialSubView]);

  const bookedCount = Object.keys(lotteryBookings).length;
  const lotteryPercent = Math.round((bookedCount / 500) * 100);
  const totalCompCount = Object.values(competitionEntries).reduce(
    (sum, list) => sum + list.length,
    0
  );

  const stageEvents: {
    id: 'cultural' | 'jatrapala' | 'orchestra';
    index: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'cultural', index: '01', icon: Sparkles },
    { id: 'jatrapala', index: '02', icon: Drama },
    { id: 'orchestra', index: '03', icon: Music },
  ];

  if (subView === 'lottery') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button
          type="button"
          onClick={() => setSubView('hub')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#9E191E] hover:text-[#741014] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'bn' ? 'সকল অনুষ্ঠানে ফিরে যান' : 'Back to All Events'}</span>
        </button>

        <LotterySection
          lang={lang}
          bookings={lotteryBookings}
          onConfirmBooking={onConfirmLotteryBooking}
          onNotify={onNotify}
        />
      </div>
    );
  }

  if (subView === 'competition') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button
          type="button"
          onClick={() => setSubView('hub')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#9E191E] hover:text-[#741014] mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'bn' ? 'সকল অনুষ্ঠানে ফিরে যান' : 'Back to All Events'}</span>
        </button>

        <CompetitionSection
          lang={lang}
          entries={competitionEntries}
          onAddEntry={onAddCompetitionEntry}
          onNotify={onNotify}
        />
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* Editorial Section Header */}
      <div className="pb-8 border-b border-[#E2D9CC] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#9E191E]">
            {lang === 'bn' ? 'শারদোৎসব ২০২৬ · অনুষ্ঠান সূচি' : 'Sharadiya 2026 · Festival Programs'}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#151110] mt-1.5">
            {lang === 'bn' ? 'অনুষ্ঠান (Events)' : 'Festival Events & Portals'}
          </h1>
        </div>
        <p className="text-sm text-[#5A4E49] max-w-md leading-relaxed">
          {lang === 'bn'
            ? 'সাংস্কৃতিক অনুষ্ঠান, যাত্রাপালা, অর্কেস্ট্রার নিয়মাবলী দেখুন অথবা সরাসরি লটারি ও প্রতিযোগিতায় অংশগ্রহণ করুন।'
            : 'Explore stage schedules and rules, book your 001–500 lottery ticket, or register across 5 competition categories.'}
        </p>
      </div>

      {/* Top Tier: 2 Marquee Interactive Portals (Lottery & Competition) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Card 4: Interactive Lottery Portal */}
        <button
          type="button"
          onClick={() => {
            setSubView('lottery');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="lg:col-span-6 group text-left rounded-2xl bg-[#110C0B] text-[#F9F6F1] border border-[#E8C574]/30 hover:border-[#E8C574]/80 p-7 sm:p-8 flex flex-col justify-between gap-8 transition-all duration-200 cursor-pointer relative overflow-hidden"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#9E191E] text-[#E8C574] flex items-center justify-center border border-[#E8C574]/35">
                <Ticket className="w-6 h-6" />
              </div>
              <span className="font-mono text-xs text-[#E8C574] tabular-nums">04 · 001–500</span>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold text-[#F9F6F1]">
                {lang === 'bn' ? 'লটারি (Lottery)' : 'Festival Lottery (001–500)'}
              </h2>
              <p className="text-sm text-[#E4D9C8]/85 mt-2 leading-relaxed max-w-md">
                {lang === 'bn'
                  ? '০০১ থেকে ৫০০ নম্বর টিকিট অনলাইন বুকিং, কিউআর পেমেন্ট, রেফারেন্স রশিদ ও হোয়াটসঅ্যাপ শেয়ার।'
                  : 'Interactive 001–500 ticket grid with UPI QR payment, unique reference receipt, and WhatsApp group logging.'}
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#F9F6F1]/12">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums">
              <span className="text-[#E8C574]">
                {lang === 'bn'
                  ? `${500 - bookedCount}টি উপলব্ধ · ${bookedCount}টি বিক্রিত`
                  : `${500 - bookedCount} Available · ${bookedCount} Sold`}
              </span>
              <span className="inline-flex items-center gap-1 font-sans font-semibold text-[#F9F6F1] group-hover:text-[#E8C574]">
                {lang === 'bn' ? 'টিকিট কাটুন' : 'Open Grid'}
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#F9F6F1]/12 overflow-hidden">
              <div
                className="h-full bg-[#E8C574] transition-all duration-300"
                style={{ width: `${Math.max(lotteryPercent, bookedCount > 0 ? 3 : 0)}%` }}
              />
            </div>
          </div>
        </button>

        {/* Card 5: Interactive Competition Portal */}
        <button
          type="button"
          onClick={() => {
            setSubView('competition');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="lg:col-span-6 group text-left rounded-2xl bg-gradient-to-br from-[#881418] to-[#5B0B0E] text-[#F9F6F1] border border-[#E8C574]/35 hover:border-[#E8C574]/80 p-7 sm:p-8 flex flex-col justify-between gap-8 transition-all duration-200 cursor-pointer"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-xl bg-[#F9F6F1]/12 text-[#E8C574] flex items-center justify-center border border-[#E8C574]/40">
                <Trophy className="w-6 h-6" />
              </div>
              <span className="font-mono text-xs text-[#E8C574] tabular-nums">
                05 · {lang === 'bn' ? '৫টি বিভাগ' : '5 Categories'}
              </span>
            </div>

            <div>
              <h2 className="font-display text-3xl font-bold text-[#F9F6F1]">
                {lang === 'bn' ? 'প্রতিযোগিতা (Competition)' : 'Festival Competitions'}
              </h2>
              <p className="text-sm text-[#F9F6F1]/88 mt-2 leading-relaxed max-w-md">
                {lang === 'bn'
                  ? 'সংগীত, নৃত্য, কবিতা, অংকন ও কুইজ — বিষয়সূচি, নিয়মাবলী ও সিরিয়াল নাম নথিভুক্তি।'
                  : 'Music, Dance, Poetry, Drawing & Quiz — view category syllabus, rules, and register serially.'}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#F9F6F1]/15 flex items-center justify-between text-xs">
            <span className="font-mono text-[#E8C574] tabular-nums">
              {lang === 'bn'
                ? `মোট ${totalCompCount} জন নথিভুক্ত`
                : `${totalCompCount} Total Participants`}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#F9F6F1] group-hover:text-[#E8C574]">
              {lang === 'bn' ? 'বিভাগ দেখুন' : 'Register Now'}
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </button>
      </div>

      {/* Second Tier: 3 Photographic Editorial Stage Program Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stageEvents.map(({ id, index, icon: IconComp }) => {
          const item = EVENT_DETAILS[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedDetail(item)}
              className="group text-left rounded-2xl overflow-hidden bg-white border border-[#E2D9CC] hover:border-[#9E191E] transition-all duration-200 cursor-pointer flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-[#110C0B]">
                <img
                  src={item.coverImage}
                  alt={t(item.title, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#110C0B]/80 via-[#110C0B]/20 to-transparent" />
                <div className="absolute top-4 left-4 w-10 h-10 rounded-lg bg-[#110C0B]/75 backdrop-blur-sm border border-[#E8C574]/40 text-[#E8C574] flex items-center justify-center">
                  <IconComp className="w-5 h-5" />
                </div>
                <span className="absolute top-4 right-4 font-mono text-xs font-semibold text-[#E8C574]">
                  {index}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#9E191E]">{t(item.date, lang)}</p>
                  <h2 className="font-display text-2xl font-bold text-[#151110] mt-1">
                    {t(item.title, lang)}
                  </h2>
                  <p className="text-sm text-[#5A4E49] mt-2 leading-relaxed">
                    {t(item.subtitle, lang)}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2D9CC] flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#5A4E49] truncate pr-2">{t(item.time, lang)}</span>
                  <span className="inline-flex items-center gap-1 text-[#9E191E] whitespace-nowrap shrink-0">
                    {lang === 'bn' ? 'নিয়মাবলী ও সূচি' : 'Details'}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Event Detail Modal (Cultural Program, Jatrapala, Orchestra) */}
      {selectedDetail && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-detail-title"
          className="fixed inset-0 z-50 bg-[#0D0807]/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedDetail(null)}
        >
          <div
            className="bg-[#F9F6F1] text-[#151110] rounded-2xl border border-[#E8C574]/50 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 sm:h-60 overflow-hidden bg-[#110C0B]">
              <img
                src={selectedDetail.coverImage}
                alt={t(selectedDetail.title, lang)}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#110C0B]/95 via-[#110C0B]/50 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedDetail(null)}
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close details'}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#110C0B]/75 text-[#F9F6F1] hover:bg-[#9E191E] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-[#F9F6F1]">
                <p className="text-xs font-medium text-[#E8C574]">
                  {lang === 'bn'
                    ? 'বাঘাড় কায়স্থপাড়া শান্তি সংঘ · অনুষ্ঠান বিবরণী'
                    : 'Shanti Sangha · Program Details'}
                </p>
                <h2 id="event-detail-title" className="font-display text-2xl sm:text-4xl font-bold mt-1">
                  {t(selectedDetail.title, lang)}
                </h2>
                <p className="text-xs sm:text-sm text-[#E4D9C8] mt-1">
                  {t(selectedDetail.subtitle, lang)}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-7">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-[#E2D9CC]">
                <div className="flex items-start gap-2.5">
                  <CalendarDays className="w-4 h-4 text-[#9E191E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#5A4E49]">{lang === 'bn' ? 'তারিখ' : 'Date'}</p>
                    <p className="text-sm font-semibold text-[#151110] mt-0.5">
                      {t(selectedDetail.date, lang)}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#9E191E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#5A4E49]">{lang === 'bn' ? 'সময়' : 'Time'}</p>
                    <p className="text-sm font-semibold text-[#151110] mt-0.5">
                      {t(selectedDetail.time, lang)}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#9E191E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#5A4E49]">{lang === 'bn' ? 'স্থান' : 'Venue'}</p>
                    <p className="text-sm font-semibold text-[#151110] mt-0.5">
                      {t(selectedDetail.venue, lang)}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-[#741014] flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-[#C8922E]" />
                  <span>{lang === 'bn' ? 'যোগ্যতা ও অংশগ্রহণের শর্ত (Criteria)' : 'Eligibility & Criteria'}</span>
                </h3>
                <ul className="space-y-2 text-sm text-[#151110] leading-relaxed">
                  {selectedDetail.criteria.map((c, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#9E191E] font-semibold mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{t(c, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-[#741014] flex items-center gap-2 mb-3">
                  <ScrollText className="w-4 h-4 text-[#C8922E]" />
                  <span>{lang === 'bn' ? 'নিয়মাবলী (Rules & Regulations)' : 'Rules & Regulations'}</span>
                </h3>
                <ul className="space-y-2 text-sm text-[#151110] leading-relaxed">
                  {selectedDetail.rules.map((r, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#9E191E] font-semibold mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span>{t(r, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-[#741014] mb-3">
                  {lang === 'bn' ? 'অনুষ্ঠানসূচি (Schedule)' : 'Program Schedule'}
                </h3>
                <div className="divide-y divide-[#E2D9CC] border-y border-[#E2D9CC]">
                  {selectedDetail.schedule.map((slot, idx) => (
                    <div
                      key={idx}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6 text-sm"
                    >
                      <span className="font-mono text-xs font-semibold text-[#9E191E] sm:w-28 shrink-0 tabular-nums">
                        {t(slot.time, lang)}
                      </span>
                      <span className="text-[#151110] font-medium">{t(slot.activity, lang)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedDetail(null)}
                  className="px-6 py-2.5 rounded-md bg-[#110C0B] hover:bg-[#9E191E] text-[#F9F6F1] text-sm font-semibold transition-colors cursor-pointer"
                >
                  {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
