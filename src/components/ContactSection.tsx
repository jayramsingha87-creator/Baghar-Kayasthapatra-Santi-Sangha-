import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, MapPin, Phone, Send, Users } from 'lucide-react';
import { CLUB_INFO, COMMITTEE_CONTACTS, WHATSAPP_GROUP_URL, t } from '../data/content';
import { Language } from '../types';
import { copyTextToClipboard } from '../utils/storage';

interface ContactSectionProps {
  lang: Language;
  onNotify: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang, onNotify }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    const formatted = `🌺 ${CLUB_INFO.name.bn} — যোগাযোগ বার্তা\nনাম: ${name.trim()}\nফোন: ${phone.trim()}\nবার্তা: ${message.trim()}`;
    await copyTextToClipboard(formatted);
    setSubmitted(true);
    onNotify(
      lang === 'bn'
        ? 'আপনার বার্তা গৃহীত ও কপি হয়েছে! প্রয়োজনে হোয়াটসঅ্যাপ গ্রুপেও পাঠাতে পারেন।'
        : 'Your inquiry has been saved and copied! You can also share it in the club WhatsApp group.'
    );
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="pb-8 border-b border-[#E2D9CC] mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#9E191E]">
            {t(CLUB_INFO.name, lang)} · {t(CLUB_INFO.location, lang)}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#151110] mt-1.5">
            {lang === 'bn' ? 'যোগাযোগ (Contact)' : 'Contact Shanti Sangha'}
          </h1>
        </div>
        <p className="text-sm text-[#5A4E49] max-w-md">
          {lang === 'bn'
            ? 'পূজা সংক্রান্ত যেকোনো তথ্য, লটারি সহায়তা, প্রতিযোগিতার প্রশ্ন বা অনুদানের জন্য যোগাযোগ করুন।'
            : 'Reach out to the organizing committee for Puja schedules, lottery assistance, or competition queries.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl bg-white border border-[#E2D9CC] p-6 space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#9E191E] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display text-xl font-bold text-[#151110]">
                  {lang === 'bn' ? 'ক্লাব ও মণ্ডপের ঠিকানা' : 'Club & Pandal Address'}
                </h2>
                <p className="text-sm text-[#3A2E2A] mt-1 leading-relaxed">
                  {t(CLUB_INFO.fullAddress, lang)}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#110C0B] text-[#F9F6F1] border border-[#E8C574]/35 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#E8C574] flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                <span>{lang === 'bn' ? 'অফিশিয়াল হোয়াটসঅ্যাপ গ্রুপ' : 'Official WhatsApp Community'}</span>
              </p>
              <h2 className="font-display text-2xl font-bold">
                {lang === 'bn'
                  ? 'শান্তি সংঘ দুর্গোৎসব হোয়াটসঅ্যাপ গ্রুপ'
                  : 'Shanti Sangha Durga Puja Group'}
              </h2>
              <p className="text-xs text-[#E4D9C8]/80">
                {lang === 'bn'
                  ? 'লটারি রশিদ, প্রতিযোগিতার তালিকা ও প্রতিদিনের পূজা আপডেট পেতে যুক্ত হোন।'
                  : 'Join for lottery receipts, competition serial updates, and daily Puja timings.'}
              </p>
            </div>
            <a
              href={WHATSAPP_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#166534] hover:bg-[#14532D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>{lang === 'bn' ? 'গ্রুপে যুক্ত হোন' : 'Join WhatsApp Group'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-2xl bg-white border border-[#E2D9CC] overflow-hidden">
            <div className="px-6 py-4 bg-[#F1ECE3] border-b border-[#E2D9CC]">
              <h2 className="font-display text-xl font-bold text-[#151110]">
                {lang === 'bn' ? 'কার্যকরী কমিটি যোগাযোগ' : 'Organizing Committee Contacts'}
              </h2>
            </div>
            <div className="divide-y divide-[#E2D9CC]">
              {COMMITTEE_CONTACTS.map((c, i) => (
                <div
                  key={i}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#9E191E]">{t(c.role, lang)}</p>
                    <p className="text-base font-semibold text-[#151110] mt-0.5">
                      {t(c.name, lang)}
                    </p>
                    <p className="text-xs text-[#5A4E49]">{t(c.area, lang)}</p>
                  </div>
                  <a
                    href={`tel:${c.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#151110] hover:text-[#9E191E] tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#9E191E]" />
                    <span>{c.phone}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E2D9CC] p-6 sm:p-7">
          <h2 className="font-display text-2xl font-bold text-[#151110]">
            {lang === 'bn' ? 'সরাসরি বার্তা পাঠান' : 'Send Us a Message'}
          </h2>
          <p className="text-xs text-[#5A4E49] mt-1 mb-5">
            {lang === 'bn'
              ? 'যেকোনো জিজ্ঞাসা নিচের ফর্মে লিখে পাঠান।'
              : 'Have a question about events, lottery, or donations? Write to us below.'}
          </p>

          {submitted && (
            <div className="mb-4 p-4 rounded-lg bg-[#F1ECE3] border border-[#166534]/40 text-xs sm:text-sm text-[#166534] flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">
                  {lang === 'bn'
                    ? 'ধন্যবাদ! আপনার বার্তা সংরক্ষিত হয়েছে।'
                    : 'Thank you! Your message has been recorded.'}
                </p>
                <a
                  href={WHATSAPP_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline font-semibold mt-1"
                >
                  {lang === 'bn' ? 'WhatsApp গ্রুপেও শেয়ার করুন' : 'Also share in WhatsApp group'}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#151110] mb-1">
                {lang === 'bn' ? 'আপনার নাম *' : 'Full Name *'}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'bn' ? 'আপনার নাম লিখুন' : 'Enter your name'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CEBE] bg-[#F9F6F1]/50 text-sm focus:outline-none focus:border-[#9E191E] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#151110] mb-1">
                {lang === 'bn' ? 'ফোন নাম্বার *' : 'Phone Number *'}
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={lang === 'bn' ? '১০ সংখ্যার মোবাইল নাম্বার' : '10-digit mobile number'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CEBE] bg-[#F9F6F1]/50 text-sm font-mono focus:outline-none focus:border-[#9E191E] focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#151110] mb-1">
                {lang === 'bn' ? 'বার্তা *' : 'Message *'}
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={lang === 'bn' ? 'আপনার প্রশ্ন বা বার্তা লিখুন...' : 'Write your message...'}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CEBE] bg-[#F9F6F1]/50 text-sm focus:outline-none focus:border-[#9E191E] focus:bg-white"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-md bg-[#110C0B] hover:bg-[#9E191E] text-[#F9F6F1] text-sm font-semibold transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#E8C574]" />
              <span>{lang === 'bn' ? 'বার্তা পাঠান' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
