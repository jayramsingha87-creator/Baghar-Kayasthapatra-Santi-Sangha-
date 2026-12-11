import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Lock,
  QrCode,
  Search,
  Send,
  Ticket,
  X,
} from 'lucide-react';
import {
  CLUB_INFO,
  CLUB_LOGO_PATH,
  CLUB_UPI_ID,
  LOTTERY_TICKET_PRICE,
  WHATSAPP_GROUP_URL,
  t,
} from '../data/content';
import { GenderValue, Language, LotteryBooking } from '../types';
import {
  buildLotteryTableLog,
  buildLotteryWhatsAppMessage,
  copyTextToClipboard,
  formatGender,
  formatTicketNumber,
  generateLotteryReference,
} from '../utils/storage';

interface LotterySectionProps {
  lang: Language;
  bookings: Record<string, LotteryBooking>;
  onConfirmBooking: (booking: LotteryBooking) => void;
  onNotify: (msg: string) => void;
}

type RangeFilter = 'all' | '1-100' | '101-200' | '201-300' | '301-400' | '401-500';
type StatusFilter = 'all' | 'available' | 'sold';
type ModalStep = 'form' | 'payment' | 'confirmed';

const PaymentQRVisual: React.FC<{ seed: string }> = ({ seed }) => {
  const size = 21;
  const cells = useMemo(() => {
    let hash = 2166136261;
    for (let i = 0; i < seed.length; i++) {
      hash ^= seed.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const grid: boolean[][] = [];
    for (let r = 0; r < size; r++) {
      const row: boolean[] = [];
      for (let c = 0; c < size; c++) {
        const inTL = r < 7 && c < 7;
        const inTR = r < 7 && c >= size - 7;
        const inBL = r >= size - 7 && c < 7;
        if (inTL || inTR || inBL) {
          const lr = inBL ? r - (size - 7) : r;
          const lc = inTR ? c - (size - 7) : c;
          const isBorder = lr === 0 || lr === 6 || lc === 0 || lc === 6;
          const isCenter = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
          row.push(isBorder || isCenter);
        } else {
          const bit = ((hash >>> ((r * 7 + c * 13) % 24)) ^ (r * 31 + c * 17)) & 1;
          row.push(bit === 1);
        }
      }
      grid.push(row);
    }
    return grid;
  }, [seed]);

  return (
    <svg
      viewBox={`0 0 ${size + 2} ${size + 2}`}
      className="w-48 h-48 sm:w-52 sm:h-52 mx-auto rounded-lg bg-white p-2 border border-[#E2D9CC]"
      role="img"
      aria-label="UPI Payment QR Code"
    >
      <rect width={size + 2} height={size + 2} fill="#FFFFFF" />
      {cells.map((row, r) =>
        row.map((filled, c) =>
          filled ? (
            <rect
              key={`${r}-${c}`}
              x={c + 1}
              y={r + 1}
              width={0.96}
              height={0.96}
              fill="#151110"
            />
          ) : null
        )
      )}
    </svg>
  );
};

export const LotterySection: React.FC<LotterySectionProps> = ({
  lang,
  bookings,
  onConfirmBooking,
  onNotify,
}) => {
  const [rangeFilter, setRangeFilter] = useState<RangeFilter>('1-100');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);
  const [modalStep, setModalStep] = useState<ModalStep>('form');
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState<GenderValue>('male');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [pendingReference, setPendingReference] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<LotteryBooking | null>(null);
  const [copiedSingle, setCopiedSingle] = useState(false);

  const allNumbers = useMemo(
    () => Array.from({ length: 500 }, (_, i) => formatTicketNumber(i + 1)),
    []
  );

  const bookedList = useMemo(
    () =>
      Object.values(bookings).sort((a, b) => Number(a.ticketNumber) - Number(b.ticketNumber)),
    [bookings]
  );

  const filteredNumbers = useMemo(() => {
    const query = searchQuery.trim();
    return allNumbers.filter((numStr) => {
      const n = Number(numStr);
      if (query) {
        if (!numStr.includes(query) && String(n) !== query) return false;
      } else if (rangeFilter !== 'all') {
        const [min, max] = rangeFilter.split('-').map(Number);
        if (n < min || n > max) return false;
      }
      const isSold = Boolean(bookings[numStr]);
      if (statusFilter === 'available' && isSold) return false;
      if (statusFilter === 'sold' && !isSold) return false;
      return true;
    });
  }, [allNumbers, rangeFilter, statusFilter, searchQuery, bookings]);

  const openTicketModal = (ticketNo: string) => {
    if (bookings[ticketNo]) return;
    setSelectedTicket(ticketNo);
    setModalStep('form');
    setFullName('');
    setGender('male');
    setAddress('');
    setPhone('');
    setFormError('');
    setPendingReference('');
    setConfirmedBooking(null);
    setCopiedSingle(false);
  };

  const closeModal = () => {
    setSelectedTicket(null);
    setConfirmedBooking(null);
  };

  const handleRegistrationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket) return;
    if (bookings[selectedTicket]) {
      setFormError(
        lang === 'bn'
          ? 'দুঃখিত, এই টিকিট নম্বরটি ইতিমধ্যেই বিক্রিত হয়ে গেছে।'
          : 'Sorry, this ticket number has already been booked.'
      );
      return;
    }

    const cleanName = fullName.trim();
    const cleanAddress = address.trim();
    const cleanPhone = phone.replace(/\D/g, '');

    if (cleanName.length < 3) {
      setFormError(
        lang === 'bn'
          ? 'অনুগ্রহ করে আপনার সম্পূর্ণ নাম ও পদবী লিখুন।'
          : 'Please enter your full name with surname.'
      );
      return;
    }
    if (cleanAddress.length < 4) {
      setFormError(
        lang === 'bn' ? 'অনুগ্রহ করে আপনার সম্পূর্ণ ঠিকানা লিখুন।' : 'Please enter your full address.'
      );
      return;
    }
    if (cleanPhone.length < 10) {
      setFormError(
        lang === 'bn'
          ? 'অনুগ্রহ করে সঠিক ১০ সংখ্যার ফোন নাম্বার দিন।'
          : 'Please enter a valid 10-digit phone number.'
      );
      return;
    }

    setFormError('');
    const refId = generateLotteryReference(selectedTicket);
    setPendingReference(refId);
    setModalStep('payment');
  };

  const handleConfirmPayment = async () => {
    if (!selectedTicket || !pendingReference) return;
    const booking: LotteryBooking = {
      ticketNumber: selectedTicket,
      referenceNumber: pendingReference,
      fullName: fullName.trim(),
      gender,
      address: address.trim(),
      phone: phone.trim(),
      amount: LOTTERY_TICKET_PRICE,
      bookedAt: new Date().toISOString(),
    };
    onConfirmBooking(booking);
    setConfirmedBooking(booking);
    setModalStep('confirmed');

    const msg = buildLotteryWhatsAppMessage(booking);
    const copied = await copyTextToClipboard(msg);
    if (copied) {
      setCopiedSingle(true);
      onNotify(
        lang === 'bn'
          ? `টিকিট #${booking.ticketNumber} নিশ্চিত হয়েছে! বিবরণ কপি করা হয়েছে — হোয়াটসঅ্যাপ গ্রুপে পেস্ট করুন।`
          : `Ticket #${booking.ticketNumber} confirmed! Details copied — paste directly in the WhatsApp group.`
      );
    }
  };

  const handleCopySingleDetails = async () => {
    if (!confirmedBooking) return;
    const msg = buildLotteryWhatsAppMessage(confirmedBooking);
    const ok = await copyTextToClipboard(msg);
    if (ok) {
      setCopiedSingle(true);
      onNotify(
        lang === 'bn'
          ? 'টিকিটের সম্পূর্ণ বিবরণ ক্লিপবোর্ডে কপি হয়েছে।'
          : 'Ticket details copied to clipboard.'
      );
    }
  };

  const handleCopyTableLog = async () => {
    if (bookedList.length === 0) return;
    const tableText = buildLotteryTableLog(bookedList);
    const ok = await copyTextToClipboard(tableText);
    if (ok) {
      onNotify(
        lang === 'bn'
          ? `মোট ${bookedList.length}টি বুকড টিকিটের তালিকা কপি হয়েছে।`
          : `Copied table log of ${bookedList.length} booked tickets.`
      );
    }
  };

  const rangeTabs: { id: RangeFilter; label: string }[] = [
    { id: '1-100', label: '001–100' },
    { id: '101-200', label: '101–200' },
    { id: '201-300', label: '201–300' },
    { id: '301-400', label: '301–400' },
    { id: '401-500', label: '401–500' },
    { id: 'all', label: lang === 'bn' ? 'সব (০০১–৫০০)' : 'All (001–500)' },
  ];

  const availableCount = 500 - bookedList.length;
  const soldPercent = Math.round((bookedList.length / 500) * 100);

  return (
    <div className="space-y-8">
      {/* Dark Obsidian Command Banner */}
      <div className="rounded-2xl bg-[#110C0B] text-[#F9F6F1] border border-[#E8C574]/30 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#E8C574]">
              {t(CLUB_INFO.name, lang)} · {lang === 'bn' ? 'শারদীয় লটারি ২০২৬' : 'Sharadiya Lottery 2026'}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold mt-1.5">
              {lang === 'bn' ? 'লটারি টিকিট বুকিং (০০১ – ৫০০)' : 'Lottery Ticket Grid (001 – 500)'}
            </h1>
            <p className="text-sm text-[#E4D9C8]/85 mt-2 max-w-2xl leading-relaxed">
              {lang === 'bn'
                ? 'যেকোনো উপলব্ধ নম্বরে ক্লিক করে আপনার তথ্য পূরণ করুন ও কিউআর কোডে পেমেন্ট সম্পন্ন করুন। প্রতিটি নম্বর কেবল একবারই বুক করা যাবে।'
                : 'Select any available ticket below to register, pay via UPI QR, and permanently lock your number.'}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-5 sm:gap-7 shrink-0 border-t lg:border-t-0 pt-4 lg:pt-0 border-[#F9F6F1]/12">
            <div>
              <p className="text-xs text-[#E4D9C8]/70">{lang === 'bn' ? 'টিকিট মূল্য' : 'Price'}</p>
              <p className="font-mono text-2xl font-bold text-[#E8C574] tabular-nums mt-0.5">
                ₹{LOTTERY_TICKET_PRICE}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#E4D9C8]/70">{lang === 'bn' ? 'উপলব্ধ' : 'Open'}</p>
              <p className="font-mono text-2xl font-bold text-[#6EE7B7] tabular-nums mt-0.5">
                {availableCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#E4D9C8]/70">{lang === 'bn' ? 'বিক্রিত' : 'Sold'}</p>
              <p className="font-mono text-2xl font-bold text-[#FCA5A5] tabular-nums mt-0.5">
                {bookedList.length}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#E4D9C8]/75 font-mono tabular-nums">
            <span>{lang === 'bn' ? 'বুকিং অগ্রগতি' : 'Booking Progress'}</span>
            <span>
              {bookedList.length} / 500 ({soldPercent}%)
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#F9F6F1]/12 overflow-hidden">
            <div
              className="h-full bg-[#E8C574] transition-all duration-300"
              style={{ width: `${Math.max(soldPercent, bookedList.length > 0 ? 2 : 0)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter & Range Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F1ECE3] rounded-lg border border-[#E2D9CC]">
          {rangeTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setRangeFilter(tab.id);
                setSearchQuery('');
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold font-mono transition-colors cursor-pointer whitespace-nowrap ${
                rangeFilter === tab.id && !searchQuery
                  ? 'bg-[#110C0B] text-[#E8C574] shadow-xs'
                  : 'text-[#5A4E49] hover:text-[#151110]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#5A4E49] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              inputMode="numeric"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value.replace(/[^0-9]/g, '').slice(0, 3))}
              placeholder={lang === 'bn' ? 'নম্বর খুঁজুন (যেমন 042)' : 'Search number (e.g. 042)'}
              className="pl-9 pr-3 py-2 text-sm rounded-lg border border-[#D8CEBE] bg-white text-[#151110] placeholder:text-[#8C7B73] w-48 focus:outline-none focus:border-[#9E191E]"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#F1ECE3] rounded-lg border border-[#E2D9CC]">
            {(
              [
                { id: 'all', bn: 'সব', en: 'All' },
                { id: 'available', bn: 'উপলব্ধ', en: 'Available' },
                { id: 'sold', bn: 'বিক্রিত', en: 'Sold' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStatusFilter(s.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  statusFilter === s.id
                    ? 'bg-white text-[#9E191E] shadow-xs'
                    : 'text-[#5A4E49] hover:text-[#151110]'
                }`}
              >
                {s[lang]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-6 text-xs text-[#5A4E49]">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded border border-[#D8CEBE] bg-white inline-block" />
          <span>{lang === 'bn' ? 'উপলব্ধ (বুক করতে ট্যাপ করুন)' : 'Available (Tap to book)'}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded border border-[#9E191E]/40 bg-[#EAE2D6] ticket-sold-slash inline-block" />
          <span>{lang === 'bn' ? 'বিক্রিত / বুকড (নির্বাচন বন্ধ)' : 'Sold / Booked (Locked)'}</span>
        </div>
      </div>

      {/* Interactive 001–500 Grid */}
      {filteredNumbers.length === 0 ? (
        <div className="py-12 text-center border border-[#E2D9CC] rounded-xl bg-white text-sm text-[#5A4E49]">
          {lang === 'bn'
            ? 'এই ফিল্টারে কোনো টিকিট নম্বর পাওয়া যায়নি।'
            : 'No ticket numbers match your current filter.'}
        </div>
      ) : (
        <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2 sm:gap-2.5">
          {filteredNumbers.map((numStr) => {
            const booked = bookings[numStr];
            if (booked) {
              return (
                <button
                  key={numStr}
                  type="button"
                  disabled
                  aria-disabled="true"
                  title={`${lang === 'bn' ? 'বিক্রিত' : 'Sold'} — ${booked.fullName} (${booked.referenceNumber})`}
                  className="relative h-14 sm:h-15 rounded-lg border border-[#9E191E]/35 bg-[#EBE3D8] text-[#7D6C64] ticket-sold-slash flex flex-col items-center justify-center cursor-not-allowed select-none opacity-85"
                >
                  <span className="font-mono text-sm font-semibold line-through decoration-[#9E191E] tabular-nums">
                    {numStr}
                  </span>
                  <span className="text-[10px] font-semibold text-[#9E191E] inline-flex items-center gap-0.5 mt-0.5">
                    <Lock className="w-2.5 h-2.5" aria-hidden="true" />
                    {lang === 'bn' ? 'বিক্রিত' : 'Sold'}
                  </span>
                </button>
              );
            }

            return (
              <button
                key={numStr}
                type="button"
                onClick={() => openTicketModal(numStr)}
                className="h-14 sm:h-15 rounded-lg border border-[#DDD3C3] bg-white hover:bg-[#110C0B] hover:text-[#E8C574] hover:border-[#110C0B] hover:-translate-y-0.5 text-[#151110] flex flex-col items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E191E] group"
              >
                <span className="font-mono text-sm sm:text-[15px] font-bold tabular-nums">
                  {numStr}
                </span>
                <span className="text-[10px] text-[#5A4E49] group-hover:text-[#F9F6F1]/80 transition-colors">
                  {lang === 'bn' ? 'উপলব্ধ' : 'Open'}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Copyable Registered Lottery Table Log */}
      <div className="pt-8 border-t border-[#E2D9CC] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#151110]">
              {lang === 'bn' ? 'নথিভুক্ত লটারি তালিকা (Booked Log)' : 'Booked Lottery Tickets Log'}
            </h2>
            <p className="text-xs text-[#5A4E49] mt-0.5">
              {lang === 'bn'
                ? 'সকল নিশ্চিত টিকিট এখানে সংরক্ষিত থাকে এবং এক ক্লিকে কপি করে হোয়াটসঅ্যাপ গ্রুপে পাঠানো যায়।'
                : 'All confirmed tickets are saved permanently here and can be copied or shared to the WhatsApp group.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={bookedList.length === 0}
              onClick={handleCopyTableLog}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#D8CEBE] bg-white hover:bg-[#F1ECE3] disabled:opacity-45 disabled:cursor-not-allowed text-xs sm:text-sm font-semibold text-[#151110] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Copy className="w-4 h-4 text-[#9E191E]" />
              <span>{lang === 'bn' ? 'তালিকা কপি করুন' : 'Copy Table Log'}</span>
            </button>

            <a
              href={WHATSAPP_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (bookedList.length > 0) {
                  void copyTextToClipboard(buildLotteryTableLog(bookedList));
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#166534] hover:bg-[#14532D] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              <span>{lang === 'bn' ? 'WhatsApp গ্রুপ খুলুন' : 'Open WhatsApp Group'}</span>
            </a>
          </div>
        </div>

        {bookedList.length === 0 ? (
          <div className="rounded-xl border border-[#E2D9CC] bg-white p-8 text-center text-sm text-[#5A4E49]">
            {lang === 'bn'
              ? 'এখনো কোনো লটারি টিকিট বুক করা হয়নি। ওপরের গ্রিড থেকে যেকোনো একটি নম্বর বেছে নিন।'
              : 'No lottery tickets booked yet. Select any available number above to book the first ticket.'}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#E2D9CC] bg-white">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#110C0B] text-[#E8C574] text-xs font-semibold">
                  <th className="py-3.5 px-4">{lang === 'bn' ? 'টিকিট নং' : 'Ticket No.'}</th>
                  <th className="py-3.5 px-4">{lang === 'bn' ? 'রেফারেন্স আইডি' : 'Reference ID'}</th>
                  <th className="py-3.5 px-4">{lang === 'bn' ? 'নাম ও পদবী' : 'Full Name'}</th>
                  <th className="py-3.5 px-4">{lang === 'bn' ? 'লিঙ্গ' : 'Gender'}</th>
                  <th className="py-3.5 px-4">{lang === 'bn' ? 'ফোন নাম্বার' : 'Phone'}</th>
                  <th className="py-3.5 px-4">{lang === 'bn' ? 'ঠিকানা' : 'Address'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2D9CC]">
                {bookedList.map((b) => (
                  <tr key={b.ticketNumber} className="hover:bg-[#F9F6F1]">
                    <td className="py-3 px-4 font-mono font-bold text-[#9E191E] tabular-nums">
                      #{b.ticketNumber}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-[#5A4E49] tabular-nums whitespace-nowrap">
                      {b.referenceNumber}
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#151110]">{b.fullName}</td>
                    <td className="py-3 px-4 text-[#5A4E49]">{formatGender(b.gender, lang)}</td>
                    <td className="py-3 px-4 font-mono text-xs tabular-nums">{b.phone}</td>
                    <td className="py-3 px-4 text-[#5A4E49] max-w-xs truncate">{b.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Multi-Step Booking, QR Payment & Perforated Ticket Receipt Modal */}
      {selectedTicket && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lottery-modal-title"
          className="fixed inset-0 z-50 bg-[#0D0807]/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="bg-[#F9F6F1] text-[#151110] rounded-2xl border border-[#E8C574]/55 max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl my-auto">
            <div className="px-6 py-5 bg-[#110C0B] text-[#F9F6F1] flex items-center justify-between gap-4 rounded-t-2xl border-b border-[#E8C574]/25">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white p-0.5 shrink-0">
                  <img
                    src={CLUB_LOGO_PATH}
                    alt={t(CLUB_INFO.shortName, lang)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs text-[#E8C574]">
                    {lang === 'bn' ? 'শারদীয় লটারি বুকিং' : 'Sharadiya Lottery Pass'}
                  </p>
                  <h2 id="lottery-modal-title" className="font-display text-xl font-bold tabular-nums">
                    {lang === 'bn'
                      ? `টিকিট নম্বর #${selectedTicket}`
                      : `Ticket Number #${selectedTicket}`}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                className="w-9 h-9 rounded-full bg-[#F9F6F1]/10 hover:bg-[#9E191E] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {modalStep === 'form' && (
                <form onSubmit={handleRegistrationSubmit} className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#5A4E49] pb-3 border-b border-[#E2D9CC]">
                    <span>
                      {lang === 'bn' ? 'ধাপ ১/২ · অংশগ্রহণকারীর তথ্য' : 'Step 1 of 2 · Participant Details'}
                    </span>
                    <span className="font-mono font-bold text-[#9E191E]">
                      ₹{LOTTERY_TICKET_PRICE}
                    </span>
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-[#9E191E]/10 border border-[#9E191E]/30 text-xs font-medium text-[#741014]"
                    >
                      {formError}
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-semibold text-[#151110] mb-1.5">
                      {lang === 'bn' ? 'সম্পূর্ণ নাম ও পদবী *' : 'Full Name with Surname *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={
                        lang === 'bn'
                          ? 'বাংলা বা ইংরেজিতে লিখুন (যেমনঃ অরিন্দম মিত্র)'
                          : 'Enter in Bengali or English (e.g., Arindam Mitra)'
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CEBE] bg-white text-sm text-[#151110] focus:outline-none focus:border-[#9E191E]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#151110] mb-1.5">
                      {lang === 'bn' ? 'লিঙ্গ (Gender) *' : 'Gender *'}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { val: 'male', bn: 'পুরুষ', en: 'Male' },
                          { val: 'female', bn: 'মহিলা', en: 'Female' },
                          { val: 'other', bn: 'অন্যান্য', en: 'Other' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => setGender(opt.val)}
                          className={`py-2.5 px-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                            gender === opt.val
                              ? 'bg-[#110C0B] text-[#E8C574] border-[#110C0B]'
                              : 'bg-white text-[#151110] border-[#D8CEBE] hover:bg-[#F1ECE3]'
                          }`}
                        >
                          {opt[lang]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#151110] mb-1.5">
                      {lang === 'bn' ? 'ফোন নাম্বার *' : 'Phone Number *'}
                    </label>
                    <input
                      type="tel"
                      required
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={lang === 'bn' ? '১০ সংখ্যার মোবাইল নাম্বার' : '10-digit mobile number'}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CEBE] bg-white text-sm text-[#151110] font-mono focus:outline-none focus:border-[#9E191E]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#151110] mb-1.5">
                      {lang === 'bn' ? 'সম্পূর্ণ ঠিকানা *' : 'Full Address *'}
                    </label>
                    <textarea
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={
                        lang === 'bn'
                          ? 'পাড়া, গ্রাম, পোস্ট অফিস, জেলা'
                          : 'Para, Village, Post Office, District'
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CEBE] bg-white text-sm text-[#151110] focus:outline-none focus:border-[#9E191E]"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="px-4 py-2.5 rounded-md border border-[#D8CEBE] text-sm font-semibold text-[#5A4E49] hover:bg-[#F1ECE3] cursor-pointer"
                    >
                      {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#9E191E] hover:bg-[#741014] text-[#F9F6F1] text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <QrCode className="w-4 h-4 text-[#E8C574]" />
                      <span>{lang === 'bn' ? 'ডান / পেমেন্টে যান' : 'Done / Proceed to Pay'}</span>
                    </button>
                  </div>
                </form>
              )}

              {modalStep === 'payment' && (
                <div className="space-y-5 text-center">
                  <div className="flex items-center justify-between text-xs text-[#5A4E49] pb-3 border-b border-[#E2D9CC] text-left">
                    <span>
                      {lang === 'bn' ? 'ধাপ ২/২ · অনলাইন কিউআর পেমেন্ট' : 'Step 2 of 2 · UPI QR Payment'}
                    </span>
                    <span className="font-mono font-semibold text-[#9E191E]">
                      {pendingReference}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-[#5A4E49]">
                      {lang === 'bn' ? 'নির্ধারিত টিকিট মূল্য' : 'Fixed Ticket Price'}
                    </p>
                    <p className="font-mono text-3xl font-bold text-[#9E191E] tabular-nums">
                      ₹{LOTTERY_TICKET_PRICE}.00
                    </p>
                    <p className="text-xs text-[#5A4E49]">
                      {lang === 'bn'
                        ? 'যেকোনো UPI অ্যাপ দিয়ে স্ক্যান করে পেমেন্ট সম্পন্ন করুন'
                        : 'Scan with any UPI app (PhonePe, GPay, Paytm) to complete transfer'}
                    </p>
                  </div>

                  <PaymentQRVisual seed={`${pendingReference}|${CLUB_UPI_ID}|${LOTTERY_TICKET_PRICE}`} />

                  <div className="rounded-lg bg-[#F1ECE3] border border-[#E2D9CC] p-3.5 text-left text-xs space-y-1.5">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#5A4E49]">{lang === 'bn' ? 'ক্লাব UPI আইডি:' : 'Club UPI ID:'}</span>
                      <span className="font-mono font-semibold text-[#151110]">{CLUB_UPI_ID}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#5A4E49]">{lang === 'bn' ? 'রেফারেন্স নম্বর:' : 'Reference No:'}</span>
                      <span className="font-mono font-semibold text-[#9E191E]">{pendingReference}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#5A4E49]">{lang === 'bn' ? 'নাম ও টিকিট:' : 'Name & Ticket:'}</span>
                      <span className="font-semibold text-[#151110]">
                        {fullName} · #{selectedTicket}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setModalStep('form')}
                      className="w-full sm:w-auto px-4 py-2.5 rounded-md border border-[#D8CEBE] text-sm font-semibold text-[#5A4E49] hover:bg-[#F1ECE3] cursor-pointer"
                    >
                      {lang === 'bn' ? 'তথ্য পরিবর্তন' : 'Edit Details'}
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmPayment}
                      className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {lang === 'bn' ? 'পেমেন্ট সম্পন্ন নিশ্চিত করুন' : 'Confirm Payment Done'}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              {modalStep === 'confirmed' && confirmedBooking && (
                <div className="space-y-5">
                  <div className="text-center space-y-2 pb-4 border-b border-dashed border-[#C8922E]">
                    <div className="w-12 h-12 rounded-full bg-[#166534]/12 text-[#166534] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#166534]">
                      {lang === 'bn'
                        ? 'নিশ্চয়ই আপনার টিকিট কাটা হয়ে গেছে!'
                        : 'Your ticket is confirmed!'}
                    </h3>
                    <p className="text-xs text-[#5A4E49]">
                      {lang === 'bn'
                        ? 'Your ticket is confirmed! নিচের বিবরণ কপি হয়েছে — হোয়াটসঅ্যাপ গ্রুপে পাঠিয়ে দিন।'
                        : 'নিশ্চয়ই আপনার টিকিট কাটা হয়ে গেছে! Details are copied for your club WhatsApp group.'}
                    </p>
                  </div>

                  {/* Perforated Digital Lottery Ticket Card */}
                  <div className="rounded-xl bg-white border border-[#E2D9CC] overflow-hidden">
                    <div className="bg-[#9E191E] text-[#F9F6F1] px-4 py-3 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#E8C574]">
                        {t(CLUB_INFO.shortName, lang)} · 2026
                      </span>
                      <span className="font-mono text-base font-bold tabular-nums">
                        #{confirmedBooking.ticketNumber}
                      </span>
                    </div>
                    <div className="p-4 space-y-2 text-sm">
                      <div className="flex justify-between py-1 border-b border-[#F1ECE3]">
                        <span className="text-[#5A4E49]">{lang === 'bn' ? 'রেফারেন্স নং' : 'Reference ID'}</span>
                        <span className="font-mono font-bold text-[#9E191E] tabular-nums">
                          {confirmedBooking.referenceNumber}
                        </span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#F1ECE3]">
                        <span className="text-[#5A4E49]">{lang === 'bn' ? 'নাম' : 'Full Name'}</span>
                        <span className="font-semibold text-[#151110]">{confirmedBooking.fullName}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#F1ECE3]">
                        <span className="text-[#5A4E49]">{lang === 'bn' ? 'লিঙ্গ' : 'Gender'}</span>
                        <span className="text-[#151110]">{formatGender(confirmedBooking.gender, lang)}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-[#F1ECE3]">
                        <span className="text-[#5A4E49]">{lang === 'bn' ? 'ফোন' : 'Phone'}</span>
                        <span className="font-mono text-[#151110] tabular-nums">{confirmedBooking.phone}</span>
                      </div>
                      <div className="flex justify-between py-1 gap-4">
                        <span className="text-[#5A4E49] shrink-0">{lang === 'bn' ? 'ঠিকানা' : 'Address'}</span>
                        <span className="text-[#151110] text-right">{confirmedBooking.address}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href={WHATSAPP_GROUP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        void copyTextToClipboard(buildLotteryWhatsAppMessage(confirmedBooking));
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {lang === 'bn'
                          ? 'কপি করে WhatsApp গ্রুপে পাঠান'
                          : 'Copy & Send to Club WhatsApp Group'}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopySingleDetails}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-[#D8CEBE] bg-white hover:bg-[#F1ECE3] text-xs sm:text-sm font-semibold text-[#151110] cursor-pointer"
                      >
                        {copiedSingle ? (
                          <Check className="w-4 h-4 text-[#166534]" />
                        ) : (
                          <Copy className="w-4 h-4 text-[#9E191E]" />
                        )}
                        <span>
                          {copiedSingle
                            ? lang === 'bn'
                              ? 'কপি হয়েছে'
                              : 'Copied'
                            : lang === 'bn'
                              ? 'বিবরণ কপি করুন'
                              : 'Copy Message'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={closeModal}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md bg-[#110C0B] hover:bg-[#9E191E] text-[#F9F6F1] text-xs sm:text-sm font-semibold cursor-pointer"
                      >
                        <Ticket className="w-4 h-4 text-[#E8C574]" />
                        <span>{lang === 'bn' ? 'গ্রিডে ফিরে যান' : 'Back to Grid'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
