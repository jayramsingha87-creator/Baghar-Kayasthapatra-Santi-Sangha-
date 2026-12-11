import React from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import {
  CLUB_INFO,
  CLUB_LOGO_PATH,
  NAV_ITEMS,
  WHATSAPP_GROUP_URL,
  t,
} from '../data/content';
import { Language, NavSection } from '../types';

interface FooterProps {
  lang: Language;
  onNavigate: (section: NavSection) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  return (
    <footer className="bg-[#110C0B] text-[#E4D9C8] border-t border-[#E8C574]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F9F6F1]/12">
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#F9F6F1] p-0.5 border border-[#E8C574] shrink-0">
                <img
                  src={CLUB_LOGO_PATH}
                  alt={t(CLUB_INFO.name, lang)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#F9F6F1]">
                  {t(CLUB_INFO.name, lang)}
                </p>
                <p className="text-xs text-[#E8C574]">{t(CLUB_INFO.festivalEdition, lang)}</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#E4D9C8]/75 leading-relaxed flex items-start gap-2 max-w-md">
              <MapPin className="w-4 h-4 text-[#E8C574] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t(CLUB_INFO.fullAddress, lang)}</span>
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#E8C574]">
              {lang === 'bn' ? 'নেভিগেশন' : 'Navigation'}
            </p>
            <div className="grid grid-cols-2 gap-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="text-left text-[#E4D9C8]/80 hover:text-[#E8C574] transition-colors cursor-pointer"
                >
                  {t(item.label, lang)}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#E8C574]">
              {lang === 'bn' ? 'যুক্ত থাকুন' : 'Community'}
            </p>
            <p className="text-xs text-[#E4D9C8]/75 leading-relaxed">
              {lang === 'bn'
                ? 'লটারি ও প্রতিযোগিতার সকল তথ্য সরাসরি ক্লাবের অফিশিয়াল হোয়াটসঅ্যাপ গ্রুপে শেয়ার করুন।'
                : 'Share lottery receipts and competition registrations directly in our official WhatsApp group.'}
            </p>
            <a
              href={WHATSAPP_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E8C574] hover:underline"
            >
              <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপ গ্রুপ' : 'Official WhatsApp Group'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#E4D9C8]/60">
          <p>
            © 2026 {t(CLUB_INFO.name, lang)} · {t(CLUB_INFO.location, lang)}
          </p>
          <p>
            {lang === 'bn' ? 'শুভ শারদীয়া · জয় মা দুর্গা' : 'Shubho Sharadiya · Joy Maa Durga'}
          </p>
        </div>
      </div>
    </footer>
  );
};
