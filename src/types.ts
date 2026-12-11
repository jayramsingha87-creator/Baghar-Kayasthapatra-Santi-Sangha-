export type Language = 'bn' | 'en';

export type NavSection = 'home' | 'events' | 'discussion' | 'contact' | 'gallery' | 'menu';

export type EventCategoryId =
  | 'cultural'
  | 'jatrapala'
  | 'orchestra'
  | 'lottery'
  | 'competition';

export type CompetitionCategoryId = 'music' | 'dance' | 'poetry' | 'drawing' | 'quiz';

export type GenderValue = 'male' | 'female' | 'other';

export interface BilingualText {
  bn: string;
  en: string;
}

export interface EventDetailItem {
  id: 'cultural' | 'jatrapala' | 'orchestra';
  title: BilingualText;
  subtitle: BilingualText;
  date: BilingualText;
  time: BilingualText;
  venue: BilingualText;
  criteria: BilingualText[];
  rules: BilingualText[];
  schedule: {
    time: BilingualText;
    activity: BilingualText;
  }[];
  coverImage: string;
}

export interface CompetitionInfo {
  id: CompetitionCategoryId;
  title: BilingualText;
  shortDesc: BilingualText;
  requiresPieceTitle: boolean;
  pieceLabel?: BilingualText;
  piecePlaceholder?: BilingualText;
  date: BilingualText;
  time: BilingualText;
  venue: BilingualText;
  syllabus: BilingualText;
  rules: BilingualText[];
}

export interface LotteryBooking {
  ticketNumber: string; // "001" to "500"
  referenceNumber: string; // e.g., "SS-LOT-2026-042"
  fullName: string;
  gender: GenderValue;
  address: string;
  phone: string;
  amount: number;
  bookedAt: string;
}

export interface CompetitionEntry {
  id: string;
  category: CompetitionCategoryId;
  serialNo: number;
  fullName: string;
  age: number;
  gender: GenderValue;
  phone: string;
  address: string;
  pieceTitle?: string;
  registeredAt: string;
}

export interface DiscussionReply {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface DiscussionPost {
  id: string;
  author: string;
  role?: BilingualText;
  title: string;
  content: string;
  category: 'announcement' | 'puja' | 'lottery' | 'cultural';
  likes: number;
  isOfficial?: boolean;
  createdAt: string;
  replies: DiscussionReply[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: BilingualText;
  caption: BilingualText;
  category: 'idol' | 'community' | 'preparation';
  dateLabel: BilingualText;
  featuredInHero?: boolean;
}
