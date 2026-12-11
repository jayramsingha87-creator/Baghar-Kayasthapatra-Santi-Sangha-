import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Feather,
  HelpCircle,
  MapPin,
  Mic2,
  Palette,
  ScrollText,
  Send,
  Sparkles,
} from 'lucide-react';
import { COMPETITIONS, WHATSAPP_GROUP_URL, t } from '../data/content';
import {
  CompetitionCategoryId,
  CompetitionEntry,
  CompetitionInfo,
  GenderValue,
  Language,
} from '../types';
import {
  buildCompetitionTableLog,
  buildCompetitionWhatsAppMessage,
  copyTextToClipboard,
  formatGender,
} from '../utils/storage';

interface CompetitionSectionProps {
  lang: Language;
  entries: Record<CompetitionCategoryId, CompetitionEntry[]>;
  onAddEntry: (
    category: CompetitionCategoryId,
    data: Omit<CompetitionEntry, 'id' | 'serialNo' | 'registeredAt' | 'category'>
  ) => CompetitionEntry;
  onNotify: (msg: string) => void;
}

const CATEGORY_ICONS: Record<
  CompetitionCategoryId,
  React.ComponentType<{ className?: string }>
> = {
  music: Mic2,
  dance: Sparkles,
  poetry: Feather,
  drawing: Palette,
  quiz: HelpCircle,
};

export const CompetitionSection: React.FC<CompetitionSectionProps> = ({
  lang,
  entries,
  onAddEntry,
  onNotify,
}) => {
  const [selectedId, setSelectedId] = useState<CompetitionCategoryId | null>(null);

  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<GenderValue>('male');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pieceTitle, setPieceTitle] = useState('');
  const [formError, setFormError] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<CompetitionEntry | null>(null);

  const selectedComp: CompetitionInfo | undefined = selectedId
    ? COMPETITIONS.find((c) => c.id === selectedId)
    : undefined;

  const openCategory = (id: CompetitionCategoryId) => {
    setSelectedId(id);
    setFullName('');
    setAge('');
    setGender('male');
    setPhone('');
    setAddress('');
    setPieceTitle('');
    setFormError('');
    setLastSubmitted(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedComp) return;

    const cleanName = fullName.trim();
    const numericAge = Number(age);
    const cleanPhone = phone.replace(/\D/g, '');
    const cleanAddress = address.trim();
    const cleanPiece = pieceTitle.trim();

    if (cleanName.length < 2) {
      setFormError(
        lang === 'bn' ? 'অনুগ্রহ করে প্রতিযোগীর সম্পূর্ণ নাম লিখুন।' : 'Please enter full name.'
      );
      return;
    }
    if (!Number.isFinite(numericAge) || numericAge < 3 || numericAge > 95) {
      setFormError(
        lang === 'bn' ? 'অনুগ্রহ করে সঠিক বয়স লিখুন (৩ থেকে ৯৫)।' : 'Please enter a valid age (3–95).'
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
    if (cleanAddress.length < 3) {
      setFormError(
        lang === 'bn' ? 'অনুগ্রহ করে ঠিকানা লিখুন।' : 'Please enter your address.'
      );
      return;
    }
    if (selectedComp.requiresPieceTitle && cleanPiece.length < 2) {
      setFormError(
        lang === 'bn'
          ? `অনুগ্রহ করে ${selectedComp.pieceLabel?.bn || 'বিষয়ের নাম'} লিখুন।`
          : `Please enter the ${selectedComp.pieceLabel?.en || 'title'}.`
      );
      return;
    }

    setFormError('');
    const created = onAddEntry(selectedComp.id, {
      fullName: cleanName,
      age: numericAge,
      gender,
      phone: phone.trim(),
      address: cleanAddress,
      pieceTitle: selectedComp.requiresPieceTitle ? cleanPiece : undefined,
    });

    setLastSubmitted(created);
    setFullName('');
    setAge('');
    setPhone('');
    setAddress('');
    setPieceTitle('');

    const waMsg = buildCompetitionWhatsAppMessage(created);
    await copyTextToClipboard(waMsg);
    onNotify(
      lang === 'bn'
        ? `${t(selectedComp.title, lang)} বিভাগে ক্রম নং #${created.serialNo} হিসেবে নাম নথিভুক্ত হয়েছে! বিবরণ কপি করা হয়েছে।`
        : `Registered as Serial #${created.serialNo} in ${t(selectedComp.title, lang)}! Details copied for WhatsApp.`
    );
  };

  if (selectedComp) {
    const categoryList = entries[selectedComp.id] || [];
    const IconComp = CATEGORY_ICONS[selectedComp.id];

    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <button
            type="button"
            onClick={() => {
              setSelectedId(null);
              setLastSubmitted(null);
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#9E191E] hover:text-[#741014] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {lang === 'bn' ? 'সকল প্রতিযোগিতা বিভাগে ফিরুন' : 'All 5 Competition Categories'}
            </span>
          </button>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F1ECE3] rounded-lg border border-[#E2D9CC]">
            {COMPETITIONS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => openCategory(c.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  c.id === selectedComp.id
                    ? 'bg-[#110C0B] text-[#E8C574]'
                    : 'text-[#5A4E49] hover:text-[#151110]'
                }`}
              >
                {t(c.title, lang)}
              </button>
            ))}
          </div>
        </div>

        {/* Obsidian & Crimson Top Info Banner (Syllabus, Rules, Date, Time) */}
        <div className="rounded-2xl bg-[#110C0B] text-[#F9F6F1] border border-[#E8C574]/30 overflow-hidden">
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#F9F6F1]/12">
              <div className="flex items-center gap-4">
                <div className="w-13 h-13 rounded-xl bg-[#9E191E] border border-[#E8C574]/40 flex items-center justify-center text-[#E8C574] shrink-0">
                  <IconComp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#E8C574]">
                    {lang === 'bn' ? 'শারদীয় প্রতিযোগিতা ২০২৬' : 'Sharadiya Competition 2026'}
                  </p>
                  <h1 className="font-display text-2xl sm:text-4xl font-bold mt-0.5">
                    {t(selectedComp.title, lang)}
                  </h1>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[#E4D9C8]">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-[#E8C574] shrink-0" />
                  <span>{t(selectedComp.date, lang)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#E8C574] shrink-0" />
                  <span>{t(selectedComp.time, lang)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E8C574] shrink-0" />
                  <span>{t(selectedComp.venue, lang)}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 space-y-2">
                <h2 className="text-sm font-semibold text-[#E8C574] flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'বিষয়সূচি (Syllabus / Topic)' : 'Syllabus & Topic'}</span>
                </h2>
                <p className="text-sm text-[#F9F6F1]/90 leading-relaxed">
                  {t(selectedComp.syllabus, lang)}
                </p>
              </div>

              <div className="lg:col-span-6 space-y-2">
                <h2 className="text-sm font-semibold text-[#E8C574] flex items-center gap-2">
                  <ScrollText className="w-4 h-4" />
                  <span>{lang === 'bn' ? 'নিয়মাবলী (Rules)' : 'Rules & Guidelines'}</span>
                </h2>
                <ul className="space-y-1.5 text-sm text-[#F9F6F1]/88">
                  {selectedComp.rules.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono text-xs text-[#E8C574] mt-0.5">0{i + 1}.</span>
                      <span>{t(r, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Registration Form + Live Serial Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 rounded-2xl bg-white border border-[#E2D9CC] p-6 sm:p-7">
            <div className="pb-4 border-b border-[#E2D9CC] mb-5 flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#151110]">
                  {lang === 'bn' ? 'প্রতিযোগীর নাম নথিভুক্তি' : 'Participant Registration'}
                </h2>
                <p className="text-xs text-[#5A4E49] mt-0.5 font-mono tabular-nums">
                  {lang === 'bn'
                    ? `পরবর্তী ক্রম নম্বর: #${categoryList.length + 1}`
                    : `Next Serial No: #${categoryList.length + 1}`}
                </p>
              </div>
            </div>

            {formError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-lg bg-[#9E191E]/10 border border-[#9E191E]/30 text-xs font-medium text-[#741014]"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[#151110] mb-1.5">
                  {lang === 'bn' ? 'প্রতিযোগীর সম্পূর্ণ নাম *' : 'Full Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={lang === 'bn' ? 'সম্পূর্ণ নাম লিখুন' : 'Enter full name'}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CEBE] bg-[#F9F6F1]/50 text-sm text-[#151110] focus:outline-none focus:border-[#9E191E] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[#151110] mb-1.5">
                    {lang === 'bn' ? 'বয়স (Age) *' : 'Age *'}
                  </label>
                  <input
                    type="number"
                    required
                    min={3}
                    max={95}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder={lang === 'bn' ? 'যেমনঃ ১২' : 'e.g., 12'}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CEBE] bg-[#F9F6F1]/50 text-sm font-mono text-[#151110] focus:outline-none focus:border-[#9E191E] focus:bg-white"
                  />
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
                    placeholder={lang === 'bn' ? '১০ সংখ্যার নাম্বার' : '10-digit number'}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CEBE] bg-[#F9F6F1]/50 text-sm font-mono text-[#151110] focus:outline-none focus:border-[#9E191E] focus:bg-white"
                  />
                </div>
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

              {selectedComp.requiresPieceTitle && selectedComp.pieceLabel && (
                <div>
                  <label className="block text-sm font-semibold text-[#9E191E] mb-1.5">
                    {t(selectedComp.pieceLabel, lang)} *
                  </label>
                  <input
                    type="text"
                    required
                    value={pieceTitle}
                    onChange={(e) => setPieceTitle(e.target.value)}
                    placeholder={
                      selectedComp.piecePlaceholder ? t(selectedComp.piecePlaceholder, lang) : ''
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#C8922E]/70 bg-[#F9F6F1]/60 text-sm text-[#151110] focus:outline-none focus:border-[#9E191E] focus:bg-white"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold text-[#151110] mb-1.5">
                  {lang === 'bn' ? 'ঠিকানা (Address) *' : 'Address *'}
                </label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={lang === 'bn' ? 'পাড়া, গ্রাম, পোস্ট অফিস' : 'Para, Village, Post Office'}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CEBE] bg-[#F9F6F1]/50 text-sm text-[#151110] focus:outline-none focus:border-[#9E191E] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-5 rounded-md bg-[#9E191E] hover:bg-[#741014] text-[#F9F6F1] font-semibold text-sm sm:text-base transition-colors cursor-pointer"
              >
                {lang === 'bn' ? 'ডান (নাম নথিভুক্ত করুন)' : 'Done (Submit Registration)'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-6 space-y-6">
            {lastSubmitted && (
              <div className="rounded-2xl bg-[#F1ECE3] border border-[#166534]/40 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#166534] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#166534]">
                      {lang === 'bn'
                        ? `সফলভাবে নথিভুক্ত হয়েছে — ক্রম নং #${lastSubmitted.serialNo}`
                        : `Registration Confirmed — Serial No. #${lastSubmitted.serialNo}`}
                    </h3>
                    <p className="text-xs text-[#5A4E49] mt-1">
                      {lang === 'bn'
                        ? 'তথ্যটি সিরিয়াল তালিকাতে যুক্ত ও কপি হয়েছে। এখন হোয়াটসঅ্যাপ গ্রুপে পাঠিয়ে দিন।'
                        : 'Saved serially and copied to clipboard. Share directly in the club WhatsApp group.'}
                    </p>
                  </div>
                </div>

                <div className="text-xs sm:text-sm bg-white rounded-xl border border-[#E2D9CC] p-4 space-y-1.5">
                  <p>
                    <span className="text-[#5A4E49]">{lang === 'bn' ? 'নাম:' : 'Name:'}</span>{' '}
                    <strong className="text-[#151110]">{lastSubmitted.fullName}</strong> ({lastSubmitted.age}{' '}
                    {lang === 'bn' ? 'বছর' : 'yrs'}, {formatGender(lastSubmitted.gender, lang)})
                  </p>
                  {lastSubmitted.pieceTitle && (
                    <p>
                      <span className="text-[#5A4E49]">
                        {selectedComp.pieceLabel ? t(selectedComp.pieceLabel, lang) : 'Title'}:
                      </span>{' '}
                      <strong className="text-[#9E191E]">{lastSubmitted.pieceTitle}</strong>
                    </p>
                  )}
                  <p>
                    <span className="text-[#5A4E49]">{lang === 'bn' ? 'ফোন:' : 'Phone:'}</span>{' '}
                    <span className="font-mono">{lastSubmitted.phone}</span> · {lastSubmitted.address}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={WHATSAPP_GROUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      void copyTextToClipboard(buildCompetitionWhatsAppMessage(lastSubmitted));
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#166534] hover:bg-[#14532D] text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {lang === 'bn' ? 'WhatsApp গ্রুপে পাঠান' : 'Send to WhatsApp Group'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={async () => {
                      await copyTextToClipboard(buildCompetitionWhatsAppMessage(lastSubmitted));
                      onNotify(
                        lang === 'bn' ? 'বার্তা কপি করা হয়েছে।' : 'Registration message copied.'
                      );
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#D8CEBE] bg-white hover:bg-[#F9F6F1] text-xs sm:text-sm font-semibold text-[#151110] cursor-pointer"
                  >
                    <Copy className="w-4 h-4 text-[#9E191E]" />
                    <span>{lang === 'bn' ? 'বিবরণ কপি করুন' : 'Copy Details'}</span>
                  </button>
                </div>
              </div>
            )}

            <div className="rounded-2xl bg-white border border-[#E2D9CC] overflow-hidden">
              <div className="px-5 py-4 bg-[#110C0B] text-[#F9F6F1] flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-lg font-bold">
                  {lang === 'bn'
                    ? `${t(selectedComp.title, lang)} — নথিভুক্ত তালিকা (${categoryList.length})`
                    : `${t(selectedComp.title, lang)} — Serial List (${categoryList.length})`}
                </h3>
                <button
                  type="button"
                  disabled={categoryList.length === 0}
                  onClick={async () => {
                    const log = buildCompetitionTableLog(selectedComp.id, categoryList);
                    const ok = await copyTextToClipboard(log);
                    if (ok) {
                      onNotify(
                        lang === 'bn'
                          ? `${t(selectedComp.title, lang)} বিভাগের সম্পূর্ণ তালিকা কপি হয়েছে।`
                          : `Copied serial table for ${t(selectedComp.title, lang)}.`
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F9F6F1]/12 hover:bg-[#F9F6F1]/22 disabled:opacity-40 text-xs font-semibold text-[#E8C574] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'তালিকা কপি' : 'Copy List'}</span>
                </button>
              </div>

              {categoryList.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#5A4E49]">
                  {lang === 'bn'
                    ? 'এই বিভাগে এখনো কেউ নাম নথিভুক্ত করেননি। বামদিকের ফর্ম পূরণ করে প্রথম নাম নথিভুক্ত করুন।'
                    : 'No participants registered in this category yet. Submit the form to create Serial No. 1.'}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-[#E2D9CC] text-xs text-[#5A4E49] bg-[#F9F6F1]">
                        <th className="py-2.5 px-3.5">{lang === 'bn' ? 'ক্রম' : 'Sl.'}</th>
                        <th className="py-2.5 px-3.5">{lang === 'bn' ? 'নাম' : 'Name'}</th>
                        <th className="py-2.5 px-3.5">{lang === 'bn' ? 'বয়স' : 'Age'}</th>
                        {selectedComp.requiresPieceTitle && (
                          <th className="py-2.5 px-3.5">
                            {lang === 'bn' ? 'বিষয়/শিরোনাম' : 'Title'}
                          </th>
                        )}
                        <th className="py-2.5 px-3.5">{lang === 'bn' ? 'ফোন' : 'Phone'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2D9CC]">
                      {categoryList.map((entry) => (
                        <tr key={entry.id} className="hover:bg-[#F9F6F1]">
                          <td className="py-2.5 px-3.5 font-mono font-bold text-[#9E191E] tabular-nums">
                            {entry.serialNo}
                          </td>
                          <td className="py-2.5 px-3.5 font-semibold text-[#151110]">
                            <div>{entry.fullName}</div>
                            <div className="text-[11px] font-normal text-[#5A4E49]">
                              {formatGender(entry.gender, lang)} · {entry.address}
                            </div>
                          </td>
                          <td className="py-2.5 px-3.5 font-mono tabular-nums">{entry.age}</td>
                          {selectedComp.requiresPieceTitle && (
                            <td className="py-2.5 px-3.5 text-[#741014] font-medium">
                              {entry.pieceTitle}
                            </td>
                          )}
                          <td className="py-2.5 px-3.5 font-mono text-xs tabular-nums">
                            {entry.phone}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="pb-6 border-b border-[#E2D9CC]">
        <p className="text-xs font-semibold tracking-wider text-[#9E191E]">
          {lang === 'bn' ? 'শারদীয় প্রতিযোগিতা ২০২৬' : 'Sharadiya Competitions 2026'}
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#151110] mt-1.5">
          {lang === 'bn' ? 'প্রতিযোগিতা (Competition)' : 'Festival Competitions'}
        </h1>
        <p className="text-sm text-[#5A4E49] mt-2 max-w-2xl">
          {lang === 'bn'
            ? 'নিচের ৫টি বিভাগের যেকোনো একটি নির্বাচন করে বিষয়সূচি, নিয়মাবলী, তারিখ ও সময় জানুন এবং সরাসরি নাম নথিভুক্ত করুন।'
            : 'Select any of the 5 competition categories below to view syllabus, rules, date & time, and register serially.'}
        </p>
      </div>

      {/* Asymmetric 5-Category Editorial Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
        {COMPETITIONS.map((comp, idx) => {
          const IconComponent = CATEGORY_ICONS[comp.id];
          const count = entries[comp.id]?.length || 0;
          const isWide = idx < 2;
          return (
            <button
              key={comp.id}
              type="button"
              onClick={() => openCategory(comp.id)}
              className={`group text-left rounded-2xl p-6 sm:p-7 border transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[225px] ${
                isWide
                  ? 'lg:col-span-3 bg-[#110C0B] text-[#F9F6F1] border-[#E8C574]/30 hover:border-[#E8C574]/80'
                  : 'lg:col-span-2 bg-white text-[#151110] border-[#E2D9CC] hover:border-[#9E191E]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                      isWide
                        ? 'bg-[#9E191E] text-[#E8C574] border border-[#E8C574]/35'
                        : 'bg-[#F1ECE3] text-[#9E191E] group-hover:bg-[#9E191E] group-hover:text-[#F9F6F1]'
                    }`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isWide ? 'text-[#E8C574]' : 'text-[#5A4E49]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  {t(comp.title, lang)}
                </h2>
                <p
                  className={`text-sm mt-2 leading-relaxed ${
                    isWide ? 'text-[#E4D9C8]/85' : 'text-[#5A4E49]'
                  }`}
                >
                  {t(comp.shortDesc, lang)}
                </p>
              </div>

              <div
                className={`mt-6 pt-4 border-t flex items-center justify-between text-xs ${
                  isWide ? 'border-[#F9F6F1]/12 text-[#E8C574]' : 'border-[#E2D9CC] text-[#5A4E49]'
                }`}
              >
                <span className="tabular-nums">
                  {t(comp.date, lang).split('—')[0].trim()} ·{' '}
                  {lang === 'bn' ? `${count} জন` : `${count} entries`}
                </span>
                <span
                  className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap ${
                    isWide ? 'text-[#F9F6F1] group-hover:text-[#E8C574]' : 'text-[#9E191E]'
                  }`}
                >
                  {lang === 'bn' ? 'নথিভুক্তি' : 'Register'}
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
