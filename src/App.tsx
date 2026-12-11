import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import {
  CompetitionCategoryId,
  CompetitionEntry,
  DiscussionPost,
  Language,
  LotteryBooking,
  NavSection,
} from './types';
import {
  loadCompetitionEntries,
  loadDiscussions,
  loadLanguage,
  loadLotteryBookings,
  saveCompetitionEntries,
  saveDiscussions,
  saveLanguage,
  saveLotteryBookings,
} from './utils/storage';
import { Header } from './components/Header';
import { HomeSection } from './components/HomeSection';
import { EventsSection } from './components/EventsSection';
import { DiscussionSection } from './components/DiscussionSection';
import { ContactSection } from './components/ContactSection';
import { GallerySection } from './components/GallerySection';
import { MenuHubSection } from './components/MenuHubSection';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [eventsSubView, setEventsSubView] = useState<'hub' | 'lottery' | 'competition'>('hub');

  const [lotteryBookings, setLotteryBookings] = useState<Record<string, LotteryBooking>>(() =>
    loadLotteryBookings()
  );
  const [competitionEntries, setCompetitionEntries] = useState<
    Record<CompetitionCategoryId, CompetitionEntry[]>
  >(() => loadCompetitionEntries());
  const [discussions, setDiscussions] = useState<DiscussionPost[]>(() => loadDiscussions());
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    saveLanguage(lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    saveLotteryBookings(lotteryBookings);
  }, [lotteryBookings]);

  useEffect(() => {
    saveCompetitionEntries(competitionEntries);
  }, [competitionEntries]);

  useEffect(() => {
    saveDiscussions(discussions);
  }, [discussions]);

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'bn' ? 'en' : 'bn'));
  }, []);

  const handleNavigate = useCallback((section: NavSection) => {
    setActiveSection(section);
    if (section === 'events') {
      setEventsSubView('hub');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLottery = useCallback(() => {
    setActiveSection('events');
    setEventsSubView('lottery');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenCompetition = useCallback(() => {
    setActiveSection('events');
    setEventsSubView('competition');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConfirmLotteryBooking = useCallback((booking: LotteryBooking) => {
    setLotteryBookings((prev) => {
      if (prev[booking.ticketNumber]) return prev;
      return {
        ...prev,
        [booking.ticketNumber]: booking,
      };
    });
  }, []);

  const handleAddCompetitionEntry = useCallback(
    (
      category: CompetitionCategoryId,
      data: Omit<CompetitionEntry, 'id' | 'serialNo' | 'registeredAt' | 'category'>
    ): CompetitionEntry => {
      const currentList = competitionEntries[category] || [];
      const nextSerial = currentList.length + 1;
      const newEntry: CompetitionEntry = {
        ...data,
        id: `${category}-${Date.now()}-${nextSerial}`,
        category,
        serialNo: nextSerial,
        registeredAt: new Date().toISOString(),
      };
      setCompetitionEntries((prev) => ({
        ...prev,
        [category]: [...(prev[category] || []), newEntry],
      }));
      return newEntry;
    },
    [competitionEntries]
  );

  const handleAddDiscussionPost = useCallback(
    (post: Omit<DiscussionPost, 'id' | 'likes' | 'createdAt' | 'replies'>) => {
      const newPost: DiscussionPost = {
        ...post,
        id: `disc-${Date.now()}`,
        likes: 0,
        createdAt: new Date().toISOString(),
        replies: [],
      };
      setDiscussions((prev) => [newPost, ...prev]);
    },
    []
  );

  const handleLikePost = useCallback((id: string) => {
    setDiscussions((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
  }, []);

  const handleAddReply = useCallback((postId: string, author: string, text: string) => {
    setDiscussions((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              replies: [
                ...p.replies,
                {
                  id: `rep-${Date.now()}`,
                  author,
                  text,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : p
      )
    );
  }, []);

  const bookedLotteryCount = useMemo(
    () => Object.keys(lotteryBookings).length,
    [lotteryBookings]
  );

  const totalCompetitionCount = useMemo(
    () => Object.values(competitionEntries).reduce((sum, list) => sum + list.length, 0),
    [competitionEntries]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F1] text-[#151110]">
      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeSection}-${activeSection === 'events' ? eventsSubView : 'root'}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeSection === 'home' && (
              <HomeSection
                lang={lang}
                bookedLotteryCount={bookedLotteryCount}
                totalCompetitionCount={totalCompetitionCount}
                onNavigate={handleNavigate}
                onOpenLottery={handleOpenLottery}
                onOpenCompetition={handleOpenCompetition}
              />
            )}

            {activeSection === 'events' && (
              <EventsSection
                lang={lang}
                initialSubView={eventsSubView}
                lotteryBookings={lotteryBookings}
                onConfirmLotteryBooking={handleConfirmLotteryBooking}
                competitionEntries={competitionEntries}
                onAddCompetitionEntry={handleAddCompetitionEntry}
                onNotify={setToastMsg}
              />
            )}

            {activeSection === 'discussion' && (
              <DiscussionSection
                lang={lang}
                posts={discussions}
                onAddPost={handleAddDiscussionPost}
                onLikePost={handleLikePost}
                onAddReply={handleAddReply}
                onNotify={setToastMsg}
              />
            )}

            {activeSection === 'contact' && (
              <ContactSection lang={lang} onNotify={setToastMsg} />
            )}

            {activeSection === 'gallery' && <GallerySection lang={lang} />}

            {activeSection === 'menu' && (
              <MenuHubSection
                lang={lang}
                lotteryBookings={lotteryBookings}
                competitionEntries={competitionEntries}
                onOpenLottery={handleOpenLottery}
                onOpenCompetition={handleOpenCompetition}
                onNotify={setToastMsg}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-md bg-[#110C0B] text-[#F9F6F1] border border-[#E8C574]/60 rounded-xl px-4 py-3.5 shadow-2xl flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-[#E8C574] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm leading-snug flex-1">{toastMsg}</p>
          <button
            type="button"
            onClick={() => setToastMsg(null)}
            aria-label="Dismiss notification"
            className="text-[#E4D9C8]/70 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
