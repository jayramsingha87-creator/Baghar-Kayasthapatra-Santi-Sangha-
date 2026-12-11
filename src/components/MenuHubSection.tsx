import React from 'react';
import {
  ArrowRight,
  CalendarDays,
  Copy,
  ExternalLink,
  Send,
  Ticket,
  Trophy,
  UtensilsCrossed,
} from 'lucide-react';
import {
  BHOG_MENU,
  CLUB_INFO,
  COMPETITIONS,
  PUJA_SCHEDULE,
  WHATSAPP_GROUP_URL,
  t,
} from '../data/content';
import {
  CompetitionCategoryId,
  CompetitionEntry,
  Language,
  LotteryBooking,
} from '../types';
import {
  buildCompetitionTableLog,
  buildLotteryTableLog,
  copyTextToClipboard,
} from '../utils/storage';

interface MenuHubSectionProps {
  lang: Language;
  lotteryBookings: Record<string, LotteryBooking>;
  competitionEntries: Record<CompetitionCategoryId, CompetitionEntry[]>;
  onOpenLottery: () => void;
  onOpenCompetition: () => void;
  onNotify: (msg: string) => void;
}

export const MenuHubSection: React.FC<MenuHubSectionProps> = ({
  lang,
  lotteryBookings,
  competitionEntries,
  onOpenLottery,
  onOpenCompetition,
  onNotify,
}) => {
  const bookedLotteryList = Object.values(lotteryBookings).sort(
    (a, b) => Number(a.ticketNumber) - Number(b.ticketNumber)
  );

  const handleCopyLottery = async () => {
    if (bookedLotteryList.length === 0) return;
    await copyTextToClipboard(buildLotteryTableLog(bookedLotteryList));
    onNotify(lang === 'bn' ? 'লটারি তালিকা কপি হয়েছে।' : 'Lottery log copied to clipboard.');
  };

  const handleCopyCompetition = async (catId: CompetitionCategoryId) => {
    const list = competitionEntries[catId] || [];
    if (list.length === 0) return;
    await copyTextToClipboard(buildCompetitionTableLog(catId, list));
    onNotify(
      lang === 'bn' ? 'প্রতিযোগিতার তালিকা কপি হয়েছে।' : 'Competition list copied to clipboard.'
    );
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div className="pb-8 border-b border-[#E2D9CC] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#9E191E]">
            {t(CLUB_INFO.name, lang)} · {lang === 'bn' ? 'সম্পূর্ণ তথ্যভাণ্ডার' : 'Festival Directory'}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#151110] mt-1.5">
            {lang === 'bn' ? 'মেনু ও ভোগের তালিকা (Menu)' : 'Puja Menu, Bhog & Club Registry'}
          </h1>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onOpenLottery}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#110C0B] hover:bg-[#9E191E] text-[#F9F6F1] text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap transition-colors"
          >
            <Ticket className="w-4 h-4 text-[#E8C574]" />
            <span>{lang === 'bn' ? 'লটারি (০০১–৫০০)' : 'Lottery (001–500)'}</span>
          </button>
          <button
            type="button"
            onClick={onOpenCompetition}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#D8CEBE] bg-white hover:bg-[#F1ECE3] text-[#151110] text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            <Trophy className="w-4 h-4 text-[#9E191E]" />
            <span>{lang === 'bn' ? 'প্রতিযোগিতা' : 'Competitions'}</span>
          </button>
        </div>
      </div>

      {/* Section 1: Bhog & Prasad Menu */}
      <div className="space-y-5">
        <div className="flex items-center gap-2.5">
          <UtensilsCrossed className="w-5 h-5 text-[#9E191E]" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#151110]">
            {lang === 'bn' ? 'মহাভোগ ও প্রসাদের মেনু' : 'Maha Bhog & Prasad Menu'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BHOG_MENU.map((bhog, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white border border-[#E2D9CC] p-6 space-y-3"
            >
              <p className="text-xs font-mono font-semibold text-[#9E191E]">{t(bhog.time, lang)}</p>
              <h3 className="font-display text-2xl font-bold text-[#151110]">
                {t(bhog.day, lang)}
              </h3>
              <p className="text-sm text-[#3A2E2A] leading-relaxed">{t(bhog.items, lang)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Central Copyable Registry */}
      <div className="space-y-5 pt-4 border-t border-[#E2D9CC]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#151110]">
              {lang === 'bn'
                ? 'সকল নথিভুক্ত তালিকা (ক্লাব রেজিস্টার)'
                : 'Central Club Registry & Logs'}
            </h2>
            <p className="text-xs text-[#5A4E49] mt-1">
              {lang === 'bn'
                ? 'লটারি ও ৫টি প্রতিযোগিতার নথিভুক্ত সকল তথ্য এখান থেকে এক ক্লিকে কপি করে হোয়াটসঅ্যাপ গ্রুপে পাঠান।'
                : 'Copy structured logs of booked lottery tickets and competition participants for the WhatsApp group.'}
            </p>
          </div>
          <a
            href={WHATSAPP_GROUP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#166534] hover:bg-[#14532D] text-white text-xs sm:text-sm font-semibold whitespace-nowrap self-start sm:self-auto"
          >
            <Send className="w-4 h-4" />
            <span>{lang === 'bn' ? 'WhatsApp গ্রুপ খুলুন' : 'Open WhatsApp Group'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-[#110C0B] text-[#F9F6F1] border border-[#E8C574]/35 p-6 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs text-[#E8C574]">
                {lang === 'bn' ? 'লটারি (০০১–৫০০)' : 'Lottery (001–500)'}
              </p>
              <p className="font-mono text-3xl font-bold mt-1 tabular-nums">
                {bookedLotteryList.length} / 500
              </p>
              <p className="text-xs text-[#E4D9C8]/75 mt-1">
                {lang === 'bn' ? 'টি টিকিট বুক হয়েছে' : 'tickets booked'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={bookedLotteryList.length === 0}
                onClick={handleCopyLottery}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-white/12 hover:bg-white/22 disabled:opacity-40 text-xs font-semibold cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'তালিকা কপি' : 'Copy Log'}</span>
              </button>
              <button
                type="button"
                onClick={onOpenLottery}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-[#E8C574] text-[#110C0B] text-xs font-semibold cursor-pointer"
              >
                <span>{lang === 'bn' ? 'দেখুন' : 'View'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {COMPETITIONS.map((comp) => {
            const count = competitionEntries[comp.id]?.length || 0;
            return (
              <div
                key={comp.id}
                className="rounded-2xl bg-white border border-[#E2D9CC] p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="text-xs text-[#9E191E] font-semibold">
                    {lang === 'bn' ? 'প্রতিযোগিতা' : 'Competition'}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#151110] mt-0.5">
                    {t(comp.title, lang)}
                  </h3>
                  <p className="font-mono text-sm font-semibold text-[#5A4E49] mt-1 tabular-nums">
                    {lang === 'bn' ? `${count} জন নথিভুক্ত` : `${count} registered`}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={count === 0}
                  onClick={() => handleCopyCompetition(comp.id)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border border-[#D8CEBE] hover:bg-[#F1ECE3] disabled:opacity-45 text-xs font-semibold text-[#151110] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 text-[#9E191E]" />
                  <span>{lang === 'bn' ? 'সিরিয়াল তালিকা কপি' : 'Copy Serial List'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 3: Complete Puja Nirghanta */}
      <div className="space-y-4 pt-4 border-t border-[#E2D9CC]">
        <div className="flex items-center gap-2.5">
          <CalendarDays className="w-5 h-5 text-[#9E191E]" />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#151110]">
            {lang === 'bn' ? 'সম্পূর্ণ পূজার নির্ঘণ্ট ২০২৬' : 'Complete 2026 Puja Schedule'}
          </h2>
        </div>

        <div className="rounded-2xl bg-white border border-[#E2D9CC] divide-y divide-[#E2D9CC]">
          {PUJA_SCHEDULE.map((item, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
            >
              <div className="md:col-span-3 font-display text-xl font-bold text-[#741014]">
                {t(item.day, lang)}
              </div>
              <div className="md:col-span-3 text-xs sm:text-sm text-[#5A4E49] font-medium">
                {t(item.date, lang)}
              </div>
              <div className="md:col-span-6 text-sm text-[#151110]">{t(item.rituals, lang)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
