import {
  CompetitionCategoryId,
  CompetitionEntry,
  DiscussionPost,
  GenderValue,
  Language,
  LotteryBooking,
} from '../types';
import { CLUB_INFO, COMPETITIONS, INITIAL_DISCUSSIONS, LOTTERY_TICKET_PRICE } from '../data/content';

const STORAGE_KEYS = {
  LOTTERY: 'bkss_lottery_bookings_2026_v1',
  COMPETITIONS: 'bkss_competition_entries_2026_v1',
  DISCUSSIONS: 'bkss_discussions_2026_v1',
  LANGUAGE: 'bkss_language_v1',
};

// Pre-seed a few realistic sample bookings only if completely empty so users can immediately see Sold vs Available state
const INITIAL_SAMPLE_LOTTERY: Record<string, LotteryBooking> = {};

export function loadLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
    if (saved === 'bn' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'bn';
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
  } catch {
    // ignore
  }
}

export function loadLotteryBookings(): Record<string, LotteryBooking> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LOTTERY);
    if (!raw) return INITIAL_SAMPLE_LOTTERY;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, LotteryBooking>;
    }
  } catch {
    // ignore
  }
  return INITIAL_SAMPLE_LOTTERY;
}

export function saveLotteryBookings(bookings: Record<string, LotteryBooking>): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LOTTERY, JSON.stringify(bookings));
  } catch {
    // ignore
  }
}

export function loadCompetitionEntries(): Record<CompetitionCategoryId, CompetitionEntry[]> {
  const empty: Record<CompetitionCategoryId, CompetitionEntry[]> = {
    music: [],
    dance: [],
    poetry: [],
    drawing: [],
    quiz: [],
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMPETITIONS);
    if (!raw) return empty;
    const parsed = JSON.parse(raw);
    return { ...empty, ...parsed };
  } catch {
    return empty;
  }
}

export function saveCompetitionEntries(
  entries: Record<CompetitionCategoryId, CompetitionEntry[]>
): void {
  try {
    localStorage.setItem(STORAGE_KEYS.COMPETITIONS, JSON.stringify(entries));
  } catch {
    // ignore
  }
}

export function loadDiscussions(): DiscussionPost[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DISCUSSIONS);
    if (!raw) return INITIAL_DISCUSSIONS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // ignore
  }
  return INITIAL_DISCUSSIONS;
}

export function saveDiscussions(posts: DiscussionPost[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.DISCUSSIONS, JSON.stringify(posts));
  } catch {
    // ignore
  }
}

export function formatTicketNumber(num: number): string {
  return String(num).padStart(3, '0');
}

export function generateLotteryReference(ticketNumber: string): string {
  const suffix = Math.floor(100 + Math.random() * 900);
  return `SS-LOT-2026-${ticketNumber}-${suffix}`;
}

export function formatGender(gender: GenderValue, lang: Language): string {
  const map: Record<GenderValue, { bn: string; en: string }> = {
    male: { bn: 'পুরুষ', en: 'Male' },
    female: { bn: 'মহিলা', en: 'Female' },
    other: { bn: 'অন্যান্য', en: 'Other' },
  };
  return map[gender][lang];
}

export function buildLotteryWhatsAppMessage(booking: LotteryBooking): string {
  return [
    `🌺 *${CLUB_INFO.name.bn}* 🌺`,
    `🎟️ *শারদীয় লটারি ২০২৬ — টিকিট নিশ্চিতকরণ*`,
    `━━━━━━━━━━━━━━━━━━`,
    `🔖 রেফারেন্স নং (Ref ID): *${booking.referenceNumber}*`,
    `🎫 টিকিট নং (Ticket No): *#${booking.ticketNumber}*`,
    `👤 নাম (Name): ${booking.fullName}`,
    `⚧ লিঙ্গ (Gender): ${formatGender(booking.gender, 'bn')} (${formatGender(booking.gender, 'en')})`,
    `📍 ঠিকানা (Address): ${booking.address}`,
    `📞 ফোন (Phone): ${booking.phone}`,
    `💰 মূল্য (Paid): ₹${booking.amount || LOTTERY_TICKET_PRICE}`,
    `━━━━━━━━━━━━━━━━━━`,
    `✅ নিশ্চয়ই আপনার টিকিট কাটা হয়ে গেছে।`,
  ].join('\n');
}

export function buildLotteryTableLog(bookings: LotteryBooking[]): string {
  if (bookings.length === 0) return '';
  const header = `বাঘাড় কায়স্থপাড়া শান্তি সংঘ — লটারি তালিকা (০0১–৫০০)\nRef No | Ticket | Name | Gender | Phone | Address`;
  const rows = bookings.map(
    (b) =>
      `${b.referenceNumber} | #${b.ticketNumber} | ${b.fullName} | ${formatGender(b.gender, 'en')} | ${b.phone} | ${b.address}`
  );
  return [header, '------------------------------------------------------------', ...rows].join('\n');
}

export function buildCompetitionWhatsAppMessage(entry: CompetitionEntry): string {
  const comp = COMPETITIONS.find((c) => c.id === entry.category);
  const compTitle = comp ? `${comp.title.bn} (${comp.title.en})` : entry.category;
  const lines = [
    `🌺 *${CLUB_INFO.name.bn}* 🌺`,
    `🏆 *প্রতিযোগিতা নাম নথিভুক্তি (Competition Registration)*`,
    `━━━━━━━━━━━━━━━━━━`,
    `📂 বিভাগ (Category): *${compTitle}*`,
    `🔢 ক্রম নং (Serial No): *#${entry.serialNo}*`,
    `👤 নাম (Name): ${entry.fullName}`,
    `🎂 বয়স (Age): ${entry.age}`,
    `⚧ লিঙ্গ (Gender): ${formatGender(entry.gender, 'bn')} (${formatGender(entry.gender, 'en')})`,
    `📞 ফোন (Phone): ${entry.phone}`,
    `📍 ঠিকানা (Address): ${entry.address}`,
  ];
  if (entry.pieceTitle) {
    const label = comp?.pieceLabel?.bn || 'বিষয়ের নাম';
    lines.push(`🎵 ${label}: *${entry.pieceTitle}*`);
  }
  lines.push(`━━━━━━━━━━━━━━━━━━`);
  lines.push(`✅ নথিভুক্তি সম্পন্ন হয়েছে।`);
  return lines.join('\n');
}

export function buildCompetitionTableLog(
  category: CompetitionCategoryId,
  entries: CompetitionEntry[]
): string {
  const comp = COMPETITIONS.find((c) => c.id === category);
  const title = comp ? `${comp.title.bn} (${comp.title.en})` : category;
  const hasPiece = comp?.requiresPieceTitle;
  const header = hasPiece
    ? `${CLUB_INFO.name.bn} — ${title}\nSerial | Name | Age | Gender | Phone | Piece Title | Address`
    : `${CLUB_INFO.name.bn} — ${title}\nSerial | Name | Age | Gender | Phone | Address`;

  const rows = entries.map((e) =>
    hasPiece
      ? `${e.serialNo} | ${e.fullName} | ${e.age} | ${formatGender(e.gender, 'en')} | ${e.phone} | ${e.pieceTitle || '-'} | ${e.address}`
      : `${e.serialNo} | ${e.fullName} | ${e.age} | ${formatGender(e.gender, 'en')} | ${e.phone} | ${e.address}`
  );
  return [header, '------------------------------------------------------------', ...rows].join('\n');
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  } catch {
    return false;
  }
}
