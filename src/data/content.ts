import {
  BilingualText,
  CompetitionInfo,
  DiscussionPost,
  EventDetailItem,
  GalleryPhoto,
  Language,
  NavSection,
} from '../types';

export const CLUB_LOGO_PATH = './assets/aistudio/53362__1__f9e5e5b5.png';
export const WHATSAPP_GROUP_URL =
  'https://chat.whatsapp.com/Ih3TSClsUpR167FrkJipjX?s=cl&p=a&iam=2';
export const LOTTERY_TICKET_PRICE = 50;
export const CLUB_UPI_ID = 'bagharshantisangha@sbi';

export const CLUB_INFO = {
  name: {
    bn: 'বাঘাড় কায়স্থপাড়া শান্তি সংঘ',
    en: 'Baghar Kayasthapara Shanti Sangha',
  },
  shortName: {
    bn: 'শান্তি সংঘ',
    en: 'Shanti Sangha',
  },
  location: {
    bn: 'বাঘাড়, পূর্ব বর্ধমান, পশ্চিমবঙ্গ',
    en: 'Baghar, Purba Bardhaman, West Bengal',
  },
  fullAddress: {
    bn: 'বাঘাড় কায়স্থপাড়া শান্তি সংঘ ক্লাব প্রাঙ্গণ, গ্রাম ও পোঃ বাঘাড়, থানাঃ নাদনঘাট, জেলাঃ পূর্ব বর্ধমান, পশ্চিমবঙ্গ',
    en: 'Baghar Kayasthapara Shanti Sangha Club Premises, Vill & P.O. Baghar, Dist. Purba Bardhaman, West Bengal',
  },
  festivalEdition: {
    bn: 'শারদীয় দুর্গোৎসব ২০২৬',
    en: 'Sharadiya Durga Puja 2026',
  },
  heroTagline: {
    bn: 'ঐতিহ্য, সংস্কৃতি ও সম্প্রীতির মিলনমেলা — মায়ের আরাধনায় মেতে উঠুক সমগ্র বাঘাড়',
    en: 'Where heritage, devotion, and community unite — celebrating Sharadiya Durga Puja across Baghar',
  },
};

export const NAV_ITEMS: { id: NavSection; label: BilingualText }[] = [
  { id: 'home', label: { bn: 'হোম', en: 'Home' } },
  { id: 'events', label: { bn: 'অনুষ্ঠান', en: 'Events' } },
  { id: 'discussion', label: { bn: 'আলোচনা', en: 'Discussion' } },
  { id: 'contact', label: { bn: 'যোগাযোগ', en: 'Contact' } },
  { id: 'gallery', label: { bn: 'গ্যালারি', en: 'Gallery' } },
  { id: 'menu', label: { bn: 'মেনু', en: 'Menu' } },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'p1',
    src: './assets/aistudio/IMG20261015192838_e439c736.jpg',
    title: { bn: 'মাতৃ প্রতিমা ও মণ্ডপসজ্জা ২০২৬', en: 'Maa Durga Idol & Floral Pandal 2026' },
    caption: {
      bn: 'বাঘাড় কায়স্থপাড়া শান্তি সংঘের শারদীয় দুর্গোৎসবের মূল প্রতিমা ও পুষ্পমণ্ডপ',
      en: 'Full ceremonial view of Maa Durga and the floral pandal at Shanti Sangha',
    },
    category: 'idol',
    dateLabel: { bn: '১৫ অক্টোবর ২০২৬', en: '15 October 2026' },
    featuredInHero: true,
  },
  {
    id: 'p2',
    src: './assets/aistudio/IMG-20261017-WA0053_a43c150a.jpg',
    title: { bn: 'অষ্টমী প্রভাতে ক্লাব সদস্যবৃন্দ', en: 'Club Committee on Maha Ashtami Morning' },
    caption: {
      bn: 'ঐতিহ্যবাহী পাঞ্জাবি ও ধুতিতে সজ্জিত শান্তি সংঘের সদস্যদের সমবেত মুহূর্ত',
      en: 'Shanti Sangha members dressed in festive panjabis celebrating together',
    },
    category: 'community',
    dateLabel: { bn: '১৭ অক্টোবর ২০২৬', en: '17 October 2026' },
    featuredInHero: true,
  },
  {
    id: 'p3',
    src: './assets/aistudio/IMG-20261019-WA0039_03f4dfd4.jpg',
    title: { bn: 'সন্ধিপূজায় ১০৮ প্রদীপ প্রজ্জ্বলন', en: '108 Clay Lamps During Sandhi Puja' },
    caption: {
      bn: 'অষ্টমী ও নবমীর সন্ধিক্ষণে মায়ের চরণে নিবেদিত ১০৮টি মঙ্গল প্রদীপ',
      en: '108 sacred earthen lamps glowing warmly during the auspicious Sandhi Puja',
    },
    category: 'idol',
    dateLabel: { bn: '১৯ অক্টোবর ২০২৬', en: '19 October 2026' },
    featuredInHero: true,
  },
  {
    id: 'p4',
    src: './assets/aistudio/IMG-20261017-WA0027_ff135e33.jpg',
    title: { bn: 'মায়ের প্রাঙ্গণে পাড়ার মা ও বোনেরা', en: 'Festive Gathering Before the Pandal' },
    caption: {
      bn: 'পুষ্পাঞ্জলি শেষে প্রতিমার সামনে উৎসবমুখর মুহূর্তে বাঘাড় কায়স্থপাড়ার মহিলারা',
      en: 'Neighborhood women in festive sarees posing before Maa Durga after Pushpanjali',
    },
    category: 'community',
    dateLabel: { bn: '১৭ অক্টোবর ২০২৬', en: '17 October 2026' },
    featuredInHero: true,
  },
  {
    id: 'p5',
    src: './assets/aistudio/IMG-20260823-WA0089_19106448.jpg',
    title: { bn: 'খুঁটি পূজা ও দুর্গোৎসব সূচনা', en: 'Khuti Puja & Festival Inauguration' },
    caption: {
      bn: 'পুরোহিত মশাই ও ক্লাব সদস্যদের উপস্থিতিতে শান্তি সংঘের দুর্গোৎসবের শুভ সূচনা',
      en: 'Club members and priest inaugurating Sharadiya 2026 on Khuti Puja morning',
    },
    category: 'preparation',
    dateLabel: { bn: '২৩ আগস্ট ২০২৬', en: '23 August 2026' },
    featuredInHero: true,
  },
  {
    id: 'p6',
    src: './assets/aistudio/IMG-20261015-WA0070_aede5207.jpg',
    title: { bn: 'প্রবীণ ও নবীন সদস্যদের মিলন', en: 'Elders & Youth Together at the Pandal' },
    caption: {
      bn: 'মায়ের মঞ্চে ক্লাবের প্রবীণ ও তরুণ সদস্যদের আনন্দঘন সান্নিধ্য',
      en: 'Generations of Shanti Sangha organizers seated together before the altar',
    },
    category: 'community',
    dateLabel: { bn: '১৫ অক্টোবর ২০২৬', en: '15 October 2026' },
    featuredInHero: true,
  },
  {
    id: 'p7',
    src: './assets/aistudio/IMG-20261017-WA0059_b829f736.jpg',
    title: { bn: 'উৎসবের রঙে শান্তি সংঘের তরুণ দল', en: 'Youth Committee in Festive Spirits' },
    caption: {
      bn: 'রঙিন ছাতার তলায় পূজার আনন্দে মেতে ওঠা ক্লাবের তরুণ কর্মীবৃন্দ',
      en: 'Youth committee members sharing festive camaraderie under a colorful umbrella',
    },
    category: 'community',
    dateLabel: { bn: '১৭ অক্টোবর ২০২৬', en: '17 October 2026' },
    featuredInHero: true,
  },
  {
    id: 'p8',
    src: './assets/aistudio/IMG-20261017-WA0030_7baab19c.jpg',
    title: { bn: 'মায়ের দিব্য মুখমণ্ডল', en: 'Divine Close-Up of Maa Durga' },
    caption: {
      bn: 'সোনালি মুকুট ও ত্রিনয়নে উদ্ভাসিত মা দুর্গার অপূর্ব মাতৃরূপ',
      en: 'Illuminated portrait of Maa Durga’s tranquil expression and gilded crown',
    },
    category: 'idol',
    dateLabel: { bn: '১৭ অক্টোবর ২০২৬', en: '17 October 2026' },
    featuredInHero: true,
  },
  {
    id: 'p9',
    src: './assets/aistudio/IMG-20261021-WA0031_56214b08.jpg',
    title: { bn: 'নবপত্রিকা স্নান যাত্রা — পুকুরঘাটে সমবেত পাড়াবাসী', en: 'Nabapatrika Ritual at the Village Pond' },
    caption: {
      bn: 'মহাসপ্তমীর সকালে মঙ্গল ঘট ও নবপত্রিকা স্নানে সমগ্র কায়স্থপাড়া পরিবার',
      en: 'Community members gathered by the pond ghat for the Maha Saptami morning ritual',
    },
    category: 'community',
    dateLabel: { bn: '২১ অক্টোবর ২০২৬', en: '21 October 2026' },
  },
  {
    id: 'p10',
    src: './assets/aistudio/IMG-20261015-WA0074_96f228a1.jpg',
    title: { bn: 'আগমনী — নীল আকাশের নিচে মা দুর্গা', en: 'Agomoni — Maa Durga Beneath Autumn Skies' },
    caption: {
      bn: 'শরতের নীল আকাশের পটভূমিতে মণ্ডপে মায়ের আগমনের ঐতিহাসিক মুহূর্ত',
      en: 'Arrival of Maa Durga, Lakshmi, and Saraswati beneath clear autumn skies',
    },
    category: 'idol',
    dateLabel: { bn: '১৫ অক্টোবর ২০২৬', en: '15 October 2026' },
  },
  {
    id: 'p11',
    src: './assets/aistudio/IMG-20261017-WA0009_5410e134.jpg',
    title: { bn: 'পুষ্পমাল্যে শোভিত দশভুজা', en: 'Maa Durga Adorned with Fresh Garlands' },
    caption: {
      bn: 'গাঁদা ও জবা ফুলের মালায় সুসজ্জিত মাতৃ প্রতিমা',
      en: 'Traditional marigold and floral garlands gracing the ten-armed Goddess',
    },
    category: 'idol',
    dateLabel: { bn: '১৭ অক্টোবর ২০২৬', en: '17 October 2026' },
  },
  {
    id: 'p12',
    src: './assets/aistudio/IMG-20261016-WA0025_c297133e.jpg',
    title: { bn: 'সন্ধ্যা আরতির আলোয় মা', en: 'Evening Illumination on Maa Durga' },
    caption: {
      bn: 'সন্ধ্যা আরতির সময় আলোকচ্ছটায় মায়ের করুণাময়ী রূপ',
      en: 'Warm ceremonial lighting highlighting the artistry of the idol',
    },
    category: 'idol',
    dateLabel: { bn: '১৬ অক্টোবর ২০২৬', en: '16 October 2026' },
  },
  {
    id: 'p13',
    src: './assets/aistudio/IMG-20261019-WA0025_a3c17857.jpg',
    title: { bn: 'ভক্তের চোখে মাতৃ দর্শন', en: 'Capturing Maa’s Darshan' },
    caption: {
      bn: 'পূজা মণ্ডপে আরতির মুহূর্তে ক্যামেরাবন্দি মায়ের দর্শন',
      en: 'A devotee framing the serene darshan of Maa Durga during evening worship',
    },
    category: 'idol',
    dateLabel: { bn: '১৮ অক্টোবর ২০২৬', en: '18 October 2026' },
  },
  {
    id: 'p14',
    src: './assets/aistudio/IMG-20261021-WA0027_d1907ff5.jpg',
    title: { bn: 'বিজয়া দশমী — বরণ ও মিষ্টিমুখ', en: 'Vijaya Dashami — Boron Rituals' },
    caption: {
      bn: 'প্রাচীন মন্দিরের পাশে দশমীর বরণ থালা হাতে পাড়ার মহিলারা',
      en: 'Women preparing ceremonial offerings beside the historic brick temple',
    },
    category: 'community',
    dateLabel: { bn: '২১ অক্টোবর ২০২৬', en: '21 October 2026' },
  },
  {
    id: 'p15',
    src: './assets/aistudio/IMG-20261021-WA0060_abf5007b.jpg',
    title: { bn: 'কলাবউ ও মঙ্গল ঘট শোভাযাত্রা', en: 'Kola Bou & Mangal Ghat Procession' },
    caption: {
      bn: 'মহাসপ্তমীতে কলাবউ ও পবিত্র মঙ্গল ঘট নিয়ে মণ্ডপ অভিমুখে যাত্রা',
      en: 'Club members carrying Nabapatrika and sacred earthen pots back to the pandal',
    },
    category: 'community',
    dateLabel: { bn: '২১ অক্টোবর ২০২৬', en: '21 October 2026' },
  },
  {
    id: 'p16',
    src: './assets/aistudio/IMG-20261021-WA0064_224207d4.jpg',
    title: { bn: 'সপ্তমী প্রভাতে মঙ্গল ঘট উত্তোলন', en: 'Mangal Ghat Ceremony' },
    caption: {
      bn: 'পবিত্র জলপূর্ণ ঘট হাতে শান্তি সংঘের সদস্যবৃন্দ',
      en: 'Volunteers carrying sacred clay and brass pots during Saptami rituals',
    },
    category: 'community',
    dateLabel: { bn: '২১ অক্টোবর ২০২৬', en: '21 October 2026' },
  },
  {
    id: 'p17',
    src: './assets/aistudio/IMG-20261021-WA0035_08b5e439.jpg',
    title: { bn: 'বাঘাড় গ্রামে পূজার সকাল', en: 'Morning Rituals in Baghar Village' },
    caption: {
      bn: 'সবুজ ছায়াঘেরা বাঘাড় গ্রামে সপ্তমীর মঙ্গল শোভাযাত্রা',
      en: 'Shanti Sangha members beneath the shade of Baghar’s trees during morning worship',
    },
    category: 'community',
    dateLabel: { bn: '২১ অক্টোবর ২০২৬', en: '21 October 2026' },
  },
  {
    id: 'p18',
    src: './assets/aistudio/IMG-20260823-WA0027_68aa65c7.jpg',
    title: { bn: 'আম্রপল্লব সহ খুঁটি পূজার আনন্দযাত্রা', en: 'Khuti Puja Mango Leaf Procession' },
    caption: {
      bn: 'পবিত্র আম্রপল্লব ও শঙ্খধ্বনির মধ্য দিয়ে মণ্ডপ নির্মাণের সূচনা',
      en: 'Neighbors carrying sacred mango leaves together for Khuti Puja',
    },
    category: 'preparation',
    dateLabel: { bn: '২৩ আগস্ট ২০২৬', en: '23 August 2026' },
  },
  {
    id: 'p19',
    src: './assets/aistudio/IMG-20260822-WA0017_43afece9.jpg',
    title: { bn: 'বাঁশ সংগ্রহ ও মণ্ডপ প্রস্তুতি', en: 'Bamboo Collection & Pandal Prep' },
    caption: {
      bn: 'খুঁটি পূজার আগে বাঁশ সংগ্রহের কাজে স্বেচ্ছাসেবক সদস্যবৃন্দ',
      en: 'Volunteers preparing bamboo ahead of Khuti Puja construction',
    },
    category: 'preparation',
    dateLabel: { bn: '২২ আগস্ট ২০২৬', en: '22 August 2026' },
  },
  {
    id: 'p20',
    src: './assets/aistudio/IMG-20261012-WA0046_a923051b.jpg',
    title: { bn: 'সরকারি পূজা অনুদান গ্রহণ', en: 'Receiving Official Puja Grant' },
    caption: {
      bn: 'প্রশাসনের পক্ষ থেকে শারদীয় দুর্গোৎসবের অনুদানের চেক গ্রহণ করছেন ক্লাব প্রতিনিধি',
      en: 'Shanti Sangha representative receiving the annual Durga Puja grant cheque',
    },
    category: 'preparation',
    dateLabel: { bn: '১২ অক্টোবর ২০২৬', en: '12 October 2026' },
  },
  {
    id: 'p21',
    src: './assets/aistudio/IMG-20261012-WA0033_b3964d97.jpg',
    title: { bn: 'দুর্গোৎসব অনুদান প্রদান অনুষ্ঠান', en: 'Grant Handover Ceremony' },
    caption: {
      bn: 'অনুদান প্রদান অনুষ্ঠানে শান্তি সংঘের কার্যনির্বাহী সদস্যবৃন্দ',
      en: 'Executive committee members accepting the club grant together',
    },
    category: 'preparation',
    dateLabel: { bn: '১২ অক্টোবর ২০২৬', en: '12 October 2026' },
  },
  {
    id: 'p22',
    src: './assets/aistudio/IMG-20261015-WA0014_884f46f2.jpg',
    title: { bn: 'পূজার বাজার ও প্রস্তুতি যাত্রা', en: 'Committee Preparation Journey' },
    caption: {
      bn: 'পূজার সামগ্রী সংগ্রহের উদ্দেশ্যে ট্রেনে সম্মিলিত যাত্রায় ক্লাব সদস্যরা',
      en: 'Committee members traveling by train for festival procurement',
    },
    category: 'preparation',
    dateLabel: { bn: '১৪ অক্টোবর ২০২৬', en: '14 October 2026' },
  },
  {
    id: 'p23',
    src: './assets/aistudio/IMG-20261012-WA0012_c0a4a8c7.jpg',
    title: { bn: 'সবুজ ধানের ক্ষেতের পথ ধরে', en: 'Village Road Across Green Fields' },
    caption: {
      bn: 'পূজার প্রস্তুতি কাজে বাঘাড়ের প্রাকৃতিক পথ ধরে তরুণ সদস্যদের যাত্রা',
      en: 'Youth committee riding across Baghar’s autumn paddy fields during preparations',
    },
    category: 'preparation',
    dateLabel: { bn: '১২ অক্টোবর ২০২৬', en: '12 October 2026' },
  },
  {
    id: 'p24',
    src: './assets/aistudio/IMG-20261012-WA0013_166d1860.jpg',
    title: { bn: 'শরতের বিকেলে ক্লাব সদস্যদের অভিযান', en: 'Autumn Afternoon Club Drive' },
    caption: {
      bn: 'দুর্গোৎসবের আমন্ত্রণ ও ব্যবস্থাপনার কাজে সম্মিলিত উদ্যোগ',
      en: 'Members coordinating invitations and logistics around the village',
    },
    category: 'preparation',
    dateLabel: { bn: '১২ অক্টোবর ২০২৬', en: '12 October 2026' },
  },
  {
    id: 'p25',
    src: './assets/aistudio/IMG-20260815-WA0022_1ffeb63d.jpg',
    title: { bn: 'স্বাধীনতা দিবস উদযাপন — শান্তি সংঘ', en: 'Independence Day at Shanti Sangha' },
    caption: {
      bn: 'ক্লাব প্রাঙ্গণে জাতীয় পতাকা উত্তোলন ও সদস্যদের একত্রিত মুহূর্ত',
      en: 'Flag hoisting celebration with elders and youth at the club premises',
    },
    category: 'community',
    dateLabel: { bn: '১৫ আগস্ট ২০২৬', en: '15 August 2026' },
  },
];

export const HERO_SLIDES = GALLERY_PHOTOS.filter((p) => p.featuredInHero);

export const EVENT_DETAILS: Record<'cultural' | 'jatrapala' | 'orchestra', EventDetailItem> = {
  cultural: {
    id: 'cultural',
    title: { bn: 'সাংস্কৃতিক অনুষ্ঠান', en: 'Cultural Program' },
    subtitle: {
      bn: 'নৃত্য, সঙ্গীত, আবৃত্তি ও নাট্যাভিনয়ে ভরপুর শারদ সন্ধ্যা',
      en: 'An evening of classical dance, Rabindra Sangeet, recitation, and local theatre',
    },
    date: { bn: 'মহাষ্টমী — ১৯ অক্টোবর ২০২৬ (সোমবার)', en: 'Maha Ashtami — 19 October 2026 (Monday)' },
    time: { bn: 'সন্ধ্যা ৬:৩০ মিনিট থেকে রাত্রি ১০:৩০ মিনিট', en: '6:30 PM to 10:30 PM' },
    venue: { bn: 'শান্তি সংঘ মুক্তমঞ্চ, বাঘাড় কায়স্থপাড়া', en: 'Shanti Sangha Open Stage, Baghar Kayasthapara' },
    criteria: [
      {
        bn: 'বাঘাড় ও পার্শ্ববর্তী গ্রামের সকল বয়সের শিল্পী ও ছাত্রছাত্রী অংশগ্রহণ করতে পারবে।',
        en: 'Open to performers and students of all age groups from Baghar and neighboring villages.',
      },
      {
        bn: 'দলগত নৃত্য বা নাটকের ক্ষেত্রে সর্বোচ্চ ৮ জন সদস্য থাকতে পারবে।',
        en: 'Group dance or drama teams may include up to 8 performers.',
      },
      {
        bn: 'অনুষ্ঠানের অন্তত ২৪ ঘণ্টা পূর্বে গানের ট্র্যাক (MP3) সাংস্কৃতিক সম্পাদকের কাছে জমা দিতে হবে।',
        en: 'Audio tracks (MP3) must be submitted to the Cultural Secretary at least 24 hours prior.',
      },
    ],
    rules: [
      {
        bn: 'প্রত্যেক শিল্পীকে অনুষ্ঠান শুরুর ৩০ মিনিট আগে মঞ্চের পেছনে নাম নথিভুক্ত করতে হবে।',
        en: 'Performers must check in backstage 30 minutes before program commencement.',
      },
      {
        bn: 'অনুষ্ঠানের পরিবেশের সাথে মানানসই শালীন পোশাক ও বাংলা ঐতিহ্যবাহী সঙ্গীত নির্বাচন বাধ্যতামূলক।',
        en: 'Modest traditional attire and family-friendly cultural selections are mandatory.',
      },
      {
        bn: 'প্রতিটি একক পরিবেশনার সময়সীমা সর্বোচ্চ ৫ মিনিট এবং দলগত পরিবেশনা ৮ মিনিট।',
        en: 'Maximum duration is 5 minutes for solo acts and 8 minutes for group items.',
      },
      {
        bn: 'সাংস্কৃতিক কমিটির সিদ্ধান্তই চূড়ান্ত বলে গণ্য হবে।',
        en: 'The Cultural Committee’s schedule and decisions shall be final.',
      },
    ],
    schedule: [
      {
        time: { bn: 'সন্ধ্যা ৬:৩০', en: '6:30 PM' },
        activity: { bn: 'প্রদীপ প্রজ্জ্বলন ও আগমনী উদ্বোধনী সঙ্গীত', en: 'Lamp Lighting & Agomoni Opening Chorus' },
      },
      {
        time: { bn: 'সন্ধ্যা ৭:০০', en: '7:00 PM' },
        activity: { bn: 'কচিকাঁচাদের নৃত্য ও আবৃত্তি পরিবেশনা', en: 'Children’s Dance & Poetry Showcase' },
      },
      {
        time: { bn: 'রাত্রি ৮:০০', en: '8:00 PM' },
        activity: { bn: 'রবীন্দ্রসঙ্গীত, নজরুলগীতি ও লোকসঙ্গীত আসর', en: 'Rabindra Sangeet, Nazrul Geeti & Folk Recital' },
      },
      {
        time: { bn: 'রাত্রি ৯:১৫', en: '9:15 PM' },
        activity: { bn: 'শান্তি সংঘের বিশেষ শ্রুতিনাটক ও সমাপ্তি পর্ব', en: 'Shanti Sangha Special Audio-Drama & Closing' },
      },
    ],
    coverImage: './assets/aistudio/IMG-20261017-WA0027_ff135e33.jpg',
  },
  jatrapala: {
    id: 'jatrapala',
    title: { bn: 'যাত্রাপালা', en: 'Jatrapala' },
    subtitle: {
      bn: 'বাংলার ঐতিহ্যবাহী লোকনাট্য ও সামাজিক যাত্রাভিনয়',
      en: 'Traditional Bengali folk theatre and dramatic stage performance',
    },
    date: { bn: 'মহানবমী — ২০ অক্টোবর ২০২৬ (মঙ্গলবার)', en: 'Maha Navami — 20 October 2026 (Tuesday)' },
    time: { bn: 'রাত্রি ৮:৩০ মিনিট থেকে মধ্যরাত পর্যন্ত', en: '8:30 PM until Midnight' },
    venue: { bn: 'শান্তি সংঘ নাট্যমঞ্চ প্রাঙ্গণ, বাঘাড়', en: 'Shanti Sangha Theatre Ground, Baghar' },
    criteria: [
      {
        bn: 'গ্রামবাসী ও আমন্ত্রিত দর্শকবৃন্দের জন্য প্রবেশ সম্পূর্ণ অবাধ ও বিনামূল্যে।',
        en: 'Free and open entry for all villagers, families, and invited guests.',
      },
      {
        bn: 'মহিলা ও প্রবীণ নাগরিকদের জন্য সামনের সারিতে পৃথক বসার সুব্যবস্থা থাকবে।',
        en: 'Dedicated front-row seating reserved for women and senior citizens.',
      },
    ],
    rules: [
      {
        bn: 'পালা চলাকালীন মঞ্চের শান্তি ও শৃঙ্খলা বজায় রাখার অনুরোধ জানানো হচ্ছে।',
        en: 'Audiences are kindly requested to maintain silence and decorum during the performance.',
      },
      {
        bn: 'মোবাইল ফোন সাইলেন্ট মোডে রাখুন এবং মঞ্চের সামনে দাঁড়ানো থেকে বিরত থাকুন।',
        en: 'Keep mobile phones on silent and avoid standing in front of seated viewers.',
      },
      {
        bn: 'ক্লাব স্বেচ্ছাসেবকদের নির্দেশ মেনে নির্দিষ্ট আসনে বসতে হবে।',
        en: 'Please follow seating guidance from Shanti Sangha volunteers.',
      },
      {
        bn: 'মণ্ডপ ও নাট্য প্রাঙ্গণে ধূমপান বা নেশাদ্রব্য সম্পূর্ণ নিষিদ্ধ।',
        en: 'Smoking or intoxicants are strictly prohibited on the festival grounds.',
      },
    ],
    schedule: [
      {
        time: { bn: 'রাত্রি ৮:০০', en: '8:00 PM' },
        activity: { bn: 'আসন গ্রহণ ও বাদ্যযন্ত্রের সুরে মঞ্চ আহ্বান', en: 'Seating & Traditional Musical Prelude' },
      },
      {
        time: { bn: 'রাত্রি ৮:৩০', en: '8:30 PM' },
        activity: { bn: 'শিল্পী বরণ ও যাত্রাপালা উদ্বোধন', en: 'Artist Felicitation & Jatrapala Inauguration' },
      },
      {
        time: { bn: 'রাত্রি ৮:৪৫', en: '8:45 PM' },
        activity: { bn: 'প্রথম অঙ্ক — মূল সামাজিক যাত্রাপালা অভিনয়', en: 'Act I — Main Traditional Jatrapala' },
      },
      {
        time: { bn: 'রাত্রি ১০:৩০', en: '10:30 PM' },
        activity: { bn: 'বিরতি ও লটারি প্রচারণা ঘোষণা', en: 'Intermission & Lottery Announcements' },
      },
      {
        time: { bn: 'রাত্রি ১০:৪৫', en: '10:45 PM' },
        activity: { bn: 'দ্বিতীয় অঙ্ক ও সমাপ্তি', en: 'Act II & Grand Finale' },
      },
    ],
    coverImage: './assets/aistudio/IMG-20261015-WA0070_aede5207.jpg',
  },
  orchestra: {
    id: 'orchestra',
    title: { bn: 'অর্কেস্ট্রা', en: 'Orchestra' },
    subtitle: {
      bn: 'জনপ্রিয় বাংলা ও আধুনিক গানের সুরে জমজমাট অর্কেস্ট্রা সন্ধ্যা',
      en: 'Live orchestral musical night celebrating classic & modern Bengali melodies',
    },
    date: { bn: 'বিজয়া দশমী — ২১ অক্টোবর ২০২৬ (বুধবার)', en: 'Vijaya Dashami — 21 October 2026 (Wednesday)' },
    time: { bn: 'রাত্রি ৭:৩০ মিনিট থেকে রাত্রি ১১:৩০ মিনিট', en: '7:30 PM to 11:30 PM' },
    venue: { bn: 'শান্তি সংঘ উৎসব প্রাঙ্গণ, বাঘাড় কায়স্থপাড়া', en: 'Shanti Sangha Festival Ground, Baghar Kayasthapara' },
    criteria: [
      {
        bn: 'সকল গ্রামবাসী ও দর্শকদের জন্য উন্মুক্ত উৎসব অনুষ্ঠান।',
        en: 'Open celebration for all residents, guests, and music enthusiasts.',
      },
      {
        bn: 'লটারি বিজয়ীদের পুরস্কার বিতরণী অনুষ্ঠান অর্কেস্ট্রার মঞ্চ থেকেই অনুষ্ঠিত হবে।',
        en: 'Lucky draw prize distribution for the 001–500 Lottery will be held on stage.',
      },
    ],
    rules: [
      {
        bn: 'মঞ্চের নিরাপত্তা বেষ্টনী অতিক্রম করা সম্পূর্ণ নিষিদ্ধ।',
        en: 'Crossing the stage safety perimeter is strictly prohibited.',
      },
      {
        bn: 'অনুরোধের গান কেবলমাত্র আয়োজক কমিটির মাধ্যমেই শিল্পীদের জানানো যাবে।',
        en: 'Song requests must be routed exclusively through the organizing committee.',
      },
      {
        bn: 'অনুষ্ঠানের সময় শৃঙ্খলা ও ভ্রাতৃত্ববোধ বজায় রাখা সকলের কর্তব্য।',
        en: 'All attendees must uphold community harmony and orderly conduct.',
      },
      {
        bn: 'প্রশাসনিক নির্দেশিকা অনুযায়ী নির্ধারিত সময়ে শব্দযন্ত্র বন্ধ করা হবে।',
        en: 'Sound levels and closing timings strictly adhere to local administrative norms.',
      },
    ],
    schedule: [
      {
        time: { bn: 'রাত্রি ৭:৩০', en: '7:30 PM' },
        activity: { bn: 'বিজয়া শুভেচ্ছা বিনিময় ও অর্কেস্ট্রা সূচনা', en: 'Bijoya Greetings & Live Band Opening' },
      },
      {
        time: { bn: 'রাত্রি ৮:১৫', en: '8:15 PM' },
        activity: { bn: 'স্বর্ণযুগের বাংলা ও আধুনিক গানের পর্ব', en: 'Golden Era Bengali & Modern Melodies' },
      },
      {
        time: { bn: 'রাত্রি ৯:৩০', en: '9:30 PM' },
        activity: { bn: 'লটারি ড্র (০০১–৫০০) ও প্রতিযোগিতার পুরস্কার বিতরণী', en: 'Lottery Draw (001–500) & Competition Awards' },
      },
      {
        time: { bn: 'রাত্রি ১০:১৫', en: '10:15 PM' },
        activity: { bn: 'সমাপনী উৎসব সঙ্গীত ও ধন্যবাদ জ্ঞাপন', en: 'Closing Festive Medley & Vote of Thanks' },
      },
    ],
    coverImage: './assets/aistudio/IMG-20261017-WA0053_a43c150a.jpg',
  },
};

export const COMPETITIONS: CompetitionInfo[] = [
  {
    id: 'music',
    title: { bn: 'সংগীত', en: 'Music / Singing' },
    shortDesc: {
      bn: 'রবীন্দ্রসঙ্গীত, নজরুলগীতি, লোকগীতি ও আধুনিক বাংলা গান',
      en: 'Rabindra Sangeet, Nazrul Geeti, Folk & Modern Bengali Songs',
    },
    requiresPieceTitle: true,
    pieceLabel: { bn: 'সংগীতের নাম (Song Title)', en: 'Name of the Song' },
    piecePlaceholder: {
      bn: 'যেমনঃ আনন্দলোকে মঙ্গলালোকে',
      en: 'e.g., Anandaloke Mangalaloke',
    },
    date: { bn: 'মহাসপ্তমী — ১৮ অক্টোবর ২০২৬', en: 'Maha Saptami — 18 October 2026' },
    time: { bn: 'সকাল ১০:০০ মিনিট', en: '10:00 AM' },
    venue: { bn: 'শান্তি সংঘ সাংস্কৃতিক মঞ্চ', en: 'Shanti Sangha Cultural Stage' },
    syllabus: {
      bn: 'বিভাগ ক (৬–১২ বছর): ছড়ার গান বা দেশাত্মবোধক গান। বিভাগ খ (১৩–২২ বছর): রবীন্দ্রসঙ্গীত, নজরুলগীতি, লোকগীতি বা আধুনিক বাংলা গান।',
      en: 'Group A (6–12 yrs): Children’s or patriotic songs. Group B (13–22 yrs): Rabindra Sangeet, Nazrul Geeti, Bengali folk, or modern songs.',
    },
    rules: [
      {
        bn: 'প্রতিযোগীকে সর্বোচ্চ ৪ মিনিটের মধ্যে পরিবেশনা শেষ করতে হবে।',
        en: 'Each participant gets a maximum performance window of 4 minutes.',
      },
      {
        bn: 'হারমোনিয়াম ও তবলা ক্লাবের পক্ষ থেকে সরবরাহ করা হবে; চাইলে নিজের যন্ত্র আনা যাবে।',
        en: 'Harmonium and tabla accompanists are provided; personal instruments are welcome.',
      },
      {
        bn: 'প্রতিযোগিতা শুরুর ৩০ মিনিট পূর্বে মঞ্চে উপস্থিত থাকা আবশ্যিক।',
        en: 'Reporting 30 minutes prior to the start time is mandatory.',
      },
    ],
  },
  {
    id: 'dance',
    title: { bn: 'নৃত্য', en: 'Dance' },
    shortDesc: {
      bn: 'শাস্ত্রীয়, সৃজনশীল ও লোকনৃত্য প্রতিযোগিতা',
      en: 'Classical, Creative & Folk Dance Competition',
    },
    requiresPieceTitle: true,
    pieceLabel: { bn: 'নৃত্যের / গানের নাম (Dance Title)', en: 'Title of Dance / Song' },
    piecePlaceholder: {
      bn: 'যেমনঃ যা দেবী সর্বভূতেষু / বাজলো তোমার আলোর বেণু',
      en: 'e.g., Bajlo Tomar Alor Benu',
    },
    date: { bn: 'মহাসপ্তমী — ১৮ অক্টোবর ২০২৬', en: 'Maha Saptami — 18 October 2026' },
    time: { bn: 'বিকেল ৪:৩০ মিনিট', en: '4:30 PM' },
    venue: { bn: 'শান্তি সংঘ মুক্তমঞ্চ', en: 'Shanti Sangha Open Stage' },
    syllabus: {
      bn: 'একক নৃত্য — ভারতীয় শাস্ত্রীয় নৃত্য, রবীন্দ্রনৃত্য, লোকনৃত্য বা আগমনী সৃজনশীল নৃত্য।',
      en: 'Solo dance — Indian classical, Rabindra Nritya, Bengali folk, or devotional Agomoni creative dance.',
    },
    rules: [
      {
        bn: 'পরিবেশনার সময়সীমা ৩ থেকে ৫ মিনিটের মধ্যে হতে হবে।',
        en: 'Performance duration must be between 3 and 5 minutes.',
      },
      {
        bn: 'পেনড্রাইভে বা ফোনে MP3 ফরম্যাটে গানের অডিও আগে জমা দিতে হবে।',
        en: 'Audio track in MP3 format must be handed to the sound desk before the event.',
      },
      {
        bn: 'পোশাক ও অঙ্গভঙ্গি অবশ্যই পূজা প্রাঙ্গণের শালীনতার উপযোগী হতে হবে।',
        en: 'Costumes and choreography must uphold festive cultural decorum.',
      },
    ],
  },
  {
    id: 'poetry',
    title: { bn: 'কবিতা', en: 'Poetry / Recitation' },
    shortDesc: {
      bn: 'বাংলা আবৃত্তি প্রতিযোগিতা — রবীন্দ্রনাথ, নজরুল ও সুকুমার রায়',
      en: 'Bengali Recitation — Tagore, Nazrul, Sukumar Ray & Modern Classics',
    },
    requiresPieceTitle: true,
    pieceLabel: { bn: 'কবিতার নাম (Poem Title)', en: 'Title of the Poem' },
    piecePlaceholder: {
      bn: 'যেমনঃ বিদ্রোহী / বীরপুরুষ / আবোল তাবোল',
      en: 'e.g., Birpurush / Bidrohi',
    },
    date: { bn: 'মহাষ্টমী — ১৯ অক্টোবর ২০২৬', en: 'Maha Ashtami — 19 October 2026' },
    time: { bn: 'সকাল ১১:০০ মিনিট', en: '11:00 AM' },
    venue: { bn: 'শান্তি সংঘ ক্লাব গৃহ', en: 'Shanti Sangha Club Hall' },
    syllabus: {
      bn: 'যেকোনো প্রখ্যাত বাঙালি কবির (রবীন্দ্রনাথ ঠাকুর, কাজী নজরুল ইসলাম, সুকুমার রায়, জীবনানন্দ দাশ বা সুকান্ত ভট্টাচার্য) কবিতা আবৃত্তি।',
      en: 'Recitation of any Bengali poem by Rabindranath Tagore, Kazi Nazrul Islam, Sukumar Ray, Jibanananda Das, or Sukanta Bhattacharya.',
    },
    rules: [
      {
        bn: 'মুখস্থ আবৃত্তি করতে হবে; কাগজ দেখে পড়া যাবে না।',
        en: 'Poems must be recited from memory; reading from paper is not permitted.',
      },
      {
        bn: 'সর্বোচ্চ সময়সীমা ৪ মিনিট। স্পষ্ট উচ্চারণ ও ভাবপ্রকাশের ওপর নম্বর দেওয়া হবে।',
        en: 'Maximum 4 minutes. Judging focuses on diction, expression, and clarity.',
      },
      {
        bn: 'বিচারকমণ্ডলীর সিদ্ধান্তই চূড়ান্ত।',
        en: 'The judges’ decision will be final and binding.',
      },
    ],
  },
  {
    id: 'drawing',
    title: { bn: 'অংকন', en: 'Drawing' },
    shortDesc: {
      bn: 'বসে আঁকো প্রতিযোগিতা — শারদীয় উৎসব ও গ্রামবাংলা',
      en: 'Sit & Draw — Sharadiya Festival & Rural Bengal Themes',
    },
    requiresPieceTitle: false,
    date: { bn: 'মহাষ্টমী — ১৯ অক্টোবর ২০২৬', en: 'Maha Ashtami — 19 October 2026' },
    time: { bn: 'সকাল ৯:৩০ মিনিট', en: '9:30 AM' },
    venue: { bn: 'শান্তি সংঘ মণ্ডপ প্রাঙ্গণ', en: 'Shanti Sangha Pandal Courtyard' },
    syllabus: {
      bn: 'বিভাগ ক (৫–৯ বছর): পছন্দের উৎসব বা ফুল-ফল। বিভাগ খ (১০–১৪ বছর): শারদীয় দুর্গাপূজার দৃশ্য। বিভাগ গ (১৫–২০ বছর): গ্রামবাংলার শরৎকাল।',
      en: 'Group A (5–9 yrs): Festival or Nature. Group B (10–14 yrs): Sharadiya Durga Puja Scene. Group C (15–20 yrs): Autumn in Rural Bengal.',
    },
    rules: [
      {
        bn: 'আঁকার কাগজ (Art Paper) ক্লাবের পক্ষ থেকে বিনামূল্যে দেওয়া হবে।',
        en: 'Drawing art sheets will be provided free of charge by the club.',
      },
      {
        bn: 'রং, পেন্সিল, ব্রাশ ও বোর্ড প্রতিযোগীকে নিজের আনতে হবে।',
        en: 'Participants must bring their own colors, pencils, brushes, and drawing board.',
      },
      {
        bn: 'মোট সময় ১ ঘণ্টা ৩০ মিনিট। অভিভাবকদের প্রতিযোগিতা ক্ষেত্রে প্রবেশ নিষেধ।',
        en: 'Total duration is 1 hour 30 minutes. Parents may not enter the drawing zone.',
      },
    ],
  },
  {
    id: 'quiz',
    title: { bn: 'কুইজ', en: 'Quiz' },
    shortDesc: {
      bn: 'সাধারণ জ্ঞান, বাংলার ইতিহাস, সংস্কৃতি ও সাম্প্রতিক বিষয়াবলী',
      en: 'General Knowledge, Bengal Heritage, Culture & Current Affairs',
    },
    requiresPieceTitle: false,
    date: { bn: 'মহানবমী — ২০ অক্টোবর ২০২৬', en: 'Maha Navami — 20 October 2026' },
    time: { bn: 'বিকেল ৪:০০ মিনিট', en: '4:00 PM' },
    venue: { bn: 'শান্তি সংঘ মূল মঞ্চ', en: 'Shanti Sangha Main Stage' },
    syllabus: {
      bn: 'বাংলার সংস্কৃতি ও পুরাণ, পূর্ব বর্ধমানের ইতিহাস, ভারতীয় স্বাধীনতা সংগ্রাম, বিজ্ঞান, খেলাধুলা এবং ২০২৬ সালের সাম্প্রতিক ঘটনাবলী।',
      en: 'Bengali culture & mythology, Purba Bardhaman heritage, Indian history, science, sports, and 2026 current affairs.',
    },
    rules: [
      {
        bn: 'প্রাথমিক লিখিত বাছাই পর্বের পর চূড়ান্ত মঞ্চ রাউন্ড অনুষ্ঠিত হবে।',
        en: 'A preliminary written round will qualify finalists for the main stage rounds.',
      },
      {
        bn: 'কুইজ চলাকালীন মোবাইল ফোন বা কোনো ইলেকট্রনিক ডিভাইস ব্যবহার নিষিদ্ধ।',
        en: 'Mobile phones or electronic devices are strictly banned during the quiz.',
      },
      {
        bn: 'কুইজ মাস্টারের সিদ্ধান্ত চূড়ান্ত হিসেবে গৃহীত হবে।',
        en: 'The Quiz Master’s ruling will be final in all rounds.',
      },
    ],
  },
];

export const PUJA_SCHEDULE = [
  {
    day: { bn: 'মহাষষ্ঠী', en: 'Maha Shashthi' },
    date: { bn: '১৭ অক্টোবর ২০২৬', en: '17 October 2026' },
    rituals: {
      bn: 'বোধন, আমন্ত্রণ ও অধিবাস (সন্ধ্যা ৬:০০), মণ্ডপ উদ্বোধন',
      en: 'Bodhon, Amantran & Adhibas (6:00 PM), Pandal Inauguration',
    },
  },
  {
    day: { bn: 'মহাসপ্তমী', en: 'Maha Saptami' },
    date: { bn: '১৮ অক্টোবর ২০২৬', en: '18 October 2026' },
    rituals: {
      bn: 'নবপত্রিকা স্নান (সকাল ৭:০০), সপ্তমী পূজা ও পুষ্পাঞ্জলি (সকাল ৯:৩০), সংগীত ও নৃত্য প্রতিযোগিতা',
      en: 'Nabapatrika Snan (7:00 AM), Pushpanjali (9:30 AM), Music & Dance Competitions',
    },
  },
  {
    day: { bn: 'মহাষ্টমী', en: 'Maha Ashtami' },
    date: { bn: '১৯ অক্টোবর ২০২৬', en: '19 October 2026' },
    rituals: {
      bn: 'মহাষ্টমী পুষ্পাঞ্জলি (সকাল ৮:৪৫), অংকন ও কবিতা প্রতিযোগিতা, সন্ধিপূজা ও ১০৮ প্রদীপ প্রজ্জ্বলন, সাংস্কৃতিক সন্ধ্যা',
      en: 'Ashtami Pushpanjali (8:45 AM), Drawing & Poetry, Sandhi Puja (108 Lamps), Cultural Night',
    },
  },
  {
    day: { bn: 'মহানবমী', en: 'Maha Navami' },
    date: { bn: '২০ অক্টোবর ২০২৬', en: '20 October 2026' },
    rituals: {
      bn: 'নবমী পূজা ও যজ্ঞ, সর্বজনীন মহাভোগ বিতরণ (দুপুর ১:০০), কুইজ প্রতিযোগিতা, ঐতিহ্যবাহী যাত্রাপালা',
      en: 'Navami Puja & Havan, Community Maha Bhog (1:00 PM), Quiz, Traditional Jatrapala',
    },
  },
  {
    day: { bn: 'বিজয়া দশমী', en: 'Vijaya Dashami' },
    date: { bn: '২১ অক্টোবর ২০২৬', en: '21 October 2026' },
    rituals: {
      bn: 'দশমী পূজা, বরণ ও সিঁদুর খেলা, নিরঞ্জন শোভাযাত্রা, রাত্রি ৭:৩০ অর্কেস্ট্রা ও লটারি (০০১–৫০০) ড্র',
      en: 'Dashami Puja, Boron & Sindoor Khela, Immersion Procession, 7:30 PM Orchestra & Lottery Draw',
    },
  },
];

export const BHOG_MENU = [
  {
    day: { bn: 'মহাষ্টমী প্রসাদ', en: 'Maha Ashtami Prasad' },
    time: { bn: 'দুপুর ১২:৩০ – ২:৩০', en: '12:30 PM – 2:30 PM' },
    items: {
      bn: 'নৈবেদ্য ফলপ্রসাদ, খিচুড়ি ভোগ, লাবড়া, বেগুনি, আমের চাটনি ও পায়েস',
      en: 'Fruit Prasad, Bhoger Khichuri, Labra, Beguni, Mango Chutney & Payesh',
    },
  },
  {
    day: { bn: 'মহানবমী সর্বজনীন মহাভোগ', en: 'Maha Navami Grand Community Bhog' },
    time: { bn: 'দুপুর ১:০০ – ৩:৩০', en: '1:00 PM – 3:30 PM' },
    items: {
      bn: 'বাসন্তী পোলাও, খিচুড়ি, পাঁচমিশালী তরকারি, আলুর দম, পাপড়, টমেটো চাটনি ও মিষ্টি',
      en: 'Basanti Pulao, Khichuri, Mixed Vegetable Curry, Aloor Dum, Papad, Tomato Chutney & Bengali Sweets',
    },
  },
  {
    day: { bn: 'বিজয়া দশমী মিষ্টিমুখ', en: 'Vijaya Dashami Sweet Exchange' },
    time: { bn: 'সন্ধ্যা ৬:৩০ থেকে', en: 'From 6:30 PM' },
    items: {
      bn: 'নারকেল নাড়ু, ঘুগনি, নিমকি, রসগোল্লা ও সন্দেশ — সকল গ্রামবাসীর জন্য',
      en: 'Narkel Naru, Ghugni, Nimki, Rasogolla & Sandesh for every guest',
    },
  },
];

export const COMMITTEE_CONTACTS = [
  {
    role: { bn: 'সভাপতি (President)', en: 'President' },
    name: { bn: 'শান্তি সংঘ কার্যকরী সভাপতি', en: 'Executive President, Shanti Sangha' },
    phone: '+91 97320 14501',
    area: { bn: 'বাঘাড় কায়স্থপাড়া', en: 'Baghar Kayasthapara' },
  },
  {
    role: { bn: 'সম্পাদক (Secretary)', en: 'General Secretary' },
    name: { bn: 'দুর্গোৎসব পরিচালনা সম্পাদক', en: 'Puja Organizing Secretary' },
    phone: '+91 97320 14502',
    area: { bn: 'বাঘাড়, পূর্ব বর্ধমান', en: 'Baghar, Purba Bardhaman' },
  },
  {
    role: { bn: 'লটারি ও প্রতিযোগিতা সমন্বয়ক', en: 'Lottery & Competition Coordinator' },
    name: { bn: 'সাংস্কৃতিক ও লটারি উপ-সমিতি', en: 'Cultural & Lottery Sub-Committee' },
    phone: '+91 97320 14503',
    area: { bn: 'অনলাইন টিকিট ও নথিভুক্তি সহায়তা', en: 'Ticket Booking & Registration Desk' },
  },
];

export const INITIAL_DISCUSSIONS: DiscussionPost[] = [
  {
    id: 'disc-1',
    author: 'বাঘাড় কায়স্থপাড়া শান্তি সংঘ কমিটি',
    role: { bn: 'পরিচালনা কমিটি', en: 'Organizing Committee' },
    title: 'শারদীয় লটারি ২০২৬ (০০১–৫০০) অনলাইন বুকিং শুরু হয়েছে!',
    content:
      'সকল গ্রামবাসী ও শুভানুধ্যায়ীদের জানানো যাচ্ছে যে শান্তি সংঘের শারদীয় লটারির ০0১ থেকে ৫০০ নম্বর টিকিট এখন অনলাইন থেকে সরাসরি বুক করা যাচ্ছে। পেমেন্ট সম্পন্ন করে রশিদ হোয়াটসঅ্যাপ গ্রুপে শেয়ার করুন।',
    category: 'lottery',
    likes: 24,
    isOfficial: true,
    createdAt: '2026-10-12T10:30:00.000Z',
    replies: [
      {
        id: 'rep-1',
        author: 'শুভম ঘোষ',
        text: 'খুবই দারুণ উদ্যোগ! অনলাইন থেকেই নিজের পছন্দের নম্বর বেছে নেওয়া যাচ্ছে।',
        createdAt: '2026-10-12T12:15:00.000Z',
      },
    ],
  },
  {
    id: 'disc-2',
    author: 'সাংস্কৃতিক উপ-সমিতি',
    role: { bn: 'সাংস্কৃতিক বিভাগ', en: 'Cultural Wing' },
    title: 'সপ্তমী ও অষ্টমীর প্রতিযোগিতায় নাম নথিভুক্তির শেষ তারিখ',
    content:
      'সংগীত, নৃত্য, কবিতা, অংকন ও কুইজ প্রতিযোগিতায় অংশগ্রহণকারী সকল ছাত্রছাত্রীকে অনুরোধ করা হচ্ছে ১৭ অক্টোবর সন্ধ্যা ৬টার মধ্যে অ্যাপের "প্রতিযোগিতা" বিভাগ থেকে নাম নথিভুক্ত করতে।',
    category: 'cultural',
    likes: 18,
    isOfficial: true,
    createdAt: '2026-10-14T09:00:00.000Z',
    replies: [],
  },
  {
    id: 'disc-3',
    author: 'কুণাল সিংহ',
    role: { bn: 'সদস্য', en: 'Club Member' },
    title: 'সন্ধিপূজার ১০৮ প্রদীপ ও নবমীর ভোগ পরিবেশন স্বেচ্ছাসেবক তালিকা',
    content:
      'অষ্টমীর সন্ধিপূজায় ১০৮ প্রদীপ সাজানো এবং নবমীর মহাভোগ পরিবেশনের কাজে যারা স্বেচ্ছাসেবক হিসেবে থাকতে চাও, তারা নিচে কমেন্ট করে জানাও।',
    category: 'puja',
    likes: 15,
    isOfficial: false,
    createdAt: '2026-10-15T16:40:00.000Z',
    replies: [
      {
        id: 'rep-2',
        author: 'অর্ণব দে',
        text: 'আমি সকাল থেকেই মণ্ডপে থাকবো, ভোগ পরিবেশনে আমার নাম লিখে রেখো।',
        createdAt: '2026-10-15T17:10:00.000Z',
      },
    ],
  },
];

export function t(text: BilingualText, lang: Language): string {
  return text[lang];
}
