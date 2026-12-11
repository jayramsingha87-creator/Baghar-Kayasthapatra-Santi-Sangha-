import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS, t } from '../data/content';
import { Language } from '../types';

interface GallerySectionProps {
  lang: Language;
}

type GalleryFilter = 'all' | 'idol' | 'community' | 'preparation';

export const GallerySection: React.FC<GallerySectionProps> = ({ lang }) => {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (filter === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === filter);
  }, [filter]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filteredPhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, filteredPhotos.length]);

  const filterTabs: { id: GalleryFilter; bn: string; en: string }[] = [
    {
      id: 'all',
      bn: `সব ছবি (${GALLERY_PHOTOS.length})`,
      en: `All Photos (${GALLERY_PHOTOS.length})`,
    },
    { id: 'idol', bn: 'মা দুর্গা ও পূজা', en: 'Maa Durga & Rituals' },
    { id: 'community', bn: 'কমিটি ও উৎসব', en: 'Committee & Community' },
    { id: 'preparation', bn: 'খুঁটি পূজা ও প্রস্তুতি', en: 'Khuti Puja & Prep' },
  ];

  const activePhoto = activeIndex !== null ? filteredPhotos[activeIndex] : null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="pb-8 border-b border-[#E2D9CC] flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#9E191E]">
            {lang === 'bn'
              ? 'বাঘাড় কায়স্থপাড়া শান্তি সংঘ · স্মৃতি অ্যালবাম'
              : 'Shanti Sangha · Photo Archive'}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#151110] mt-1.5">
            {lang === 'bn' ? 'গ্যালারি (Gallery)' : 'Festival Photo Gallery'}
          </h1>
          <p className="text-sm text-[#5A4E49] mt-2 max-w-2xl">
            {lang === 'bn'
              ? 'খুঁটি পূজা থেকে বিজয়া দশমী — আমাদের ক্লাব ও সমগ্র বাঘাড় কায়স্থপাড়ার শারদীয় স্মরণীয় মুহূর্ত।'
              : 'From Khuti Puja preparations to Maha Ashtami Sandhi Puja and Vijaya Dashami — real moments from our club.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F1ECE3] rounded-lg border border-[#E2D9CC]">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setActiveIndex(null);
              }}
              className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-[#110C0B] text-[#E8C574] shadow-xs'
                  : 'text-[#5A4E49] hover:text-[#151110]'
              }`}
            >
              {tab[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Asymmetric Editorial Showcase Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPhotos.map((photo, idx) => {
          const isLead = idx === 0;
          return (
            <figure
              key={photo.id}
              onClick={() => setActiveIndex(idx)}
              className={`group relative cursor-pointer rounded-xl overflow-hidden bg-[#110C0B] border border-[#E2D9CC] ${
                isLead ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[340px]' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={photo.src}
                alt={t(photo.title, lang)}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0807]/90 via-[#0D0807]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#110C0B]/65 backdrop-blur-sm border border-[#F9F6F1]/20 text-[#F9F6F1] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
              </div>

              <figcaption className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-[#F9F6F1]">
                <p className="text-[11px] font-mono text-[#E8C574]">{t(photo.dateLabel, lang)}</p>
                <h2
                  className={`font-display font-bold mt-0.5 line-clamp-1 ${
                    isLead ? 'text-2xl sm:text-3xl' : 'text-lg'
                  }`}
                >
                  {t(photo.title, lang)}
                </h2>
                <p className="text-xs text-[#E4D9C8]/90 mt-1 line-clamp-2 leading-relaxed">
                  {t(photo.caption, lang)}
                </p>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Cinema Lightbox Viewer with Bottom Thumbnail Rail */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(activePhoto.title, lang)}
          className="fixed inset-0 z-50 bg-[#0B0707]/95 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="w-full max-w-6xl flex items-center justify-between text-[#F9F6F1]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-mono text-xs text-[#E8C574] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(filteredPhotos.length).padStart(2, '0')} · {t(activePhoto.dateLabel, lang)}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label={lang === 'bn' ? 'বন্ধ করুন' : 'Close viewer'}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#9E191E] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image Stage */}
          <div
            className="relative w-full max-w-5xl flex-1 flex items-center justify-center my-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setActiveIndex((activeIndex - 1 + filteredPhotos.length) % filteredPhotos.length)
              }
              aria-label={lang === 'bn' ? 'পূর্ববর্তী ছবি' : 'Previous photo'}
              className="absolute left-0 sm:left-2 w-11 h-11 rounded-full bg-[#110C0B]/80 hover:bg-[#9E191E] border border-[#F9F6F1]/20 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={activePhoto.src}
              alt={t(activePhoto.title, lang)}
              referrerPolicy="no-referrer"
              className="max-h-[66vh] max-w-[85vw] object-contain rounded-lg border border-[#E8C574]/30 shadow-2xl"
            />

            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % filteredPhotos.length)}
              aria-label={lang === 'bn' ? 'পরবর্তী ছবি' : 'Next photo'}
              className="absolute right-0 sm:right-2 w-11 h-11 rounded-full bg-[#110C0B]/80 hover:bg-[#9E191E] border border-[#F9F6F1]/20 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Caption + Thumbnail Strip */}
          <div
            className="w-full max-w-4xl space-y-3 text-center text-[#F9F6F1]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-display text-lg sm:text-2xl font-bold">
                {t(activePhoto.title, lang)}
              </h3>
              <p className="text-xs sm:text-sm text-[#E4D9C8] mt-0.5">
                {t(activePhoto.caption, lang)}
              </p>
            </div>

            <div className="flex items-center justify-center gap-1.5 overflow-x-auto pb-1">
              {filteredPhotos.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className={`w-11 h-8 rounded overflow-hidden shrink-0 border transition-all cursor-pointer ${
                    i === activeIndex
                      ? 'border-[#E8C574] opacity-100 scale-105'
                      : 'border-white/15 opacity-45 hover:opacity-80'
                  }`}
                >
                  <img
                    src={p.src}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
