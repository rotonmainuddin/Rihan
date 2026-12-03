import {
  ArabicLetter,
  BanglaLetter,
  ColorItem,
  DuaItem,
  EnglishLetter,
  Rhyme,
  ShapeItem,
  TracingGuideItem,
} from '../types';

export const BANGLA_SWARABARNA: BanglaLetter[] = [
  { letter: 'অ', word: 'অজগর', emoji: '🐍', speech: 'অ তে অজগর', color: 'bg-amber-50 border-amber-300 text-amber-800' },
  { letter: 'আ', word: 'আম', emoji: '🥭', speech: 'আ তে আম', color: 'bg-orange-50 border-orange-300 text-orange-800' },
  { letter: 'ই', word: 'ইলিশ', emoji: '🐟', speech: 'ই তে ইলিশ', color: 'bg-sky-50 border-sky-300 text-sky-800' },
  { letter: 'ঈ', word: 'ঈগল', emoji: '🦅', speech: 'ঈ তে ঈগল', color: 'bg-emerald-50 border-emerald-300 text-emerald-800' },
  { letter: 'উ', word: 'উট', emoji: '🐪', speech: 'উ তে উট', color: 'bg-yellow-50 border-yellow-300 text-yellow-800' },
  { letter: 'ঊ', word: 'ঊষা', emoji: '🌅', speech: 'ঊ তে ঊষা', color: 'bg-rose-50 border-rose-300 text-rose-800' },
  { letter: 'ঋ', word: 'ঋতু', emoji: '🌸', speech: 'ঋ তে ঋতু', color: 'bg-pink-50 border-pink-300 text-pink-800' },
  { letter: 'এ', word: 'একতারা', emoji: '🪕', speech: 'এ তে একতারা', color: 'bg-indigo-50 border-indigo-300 text-indigo-800' },
  { letter: 'ঐ', word: 'ঐরাবত', emoji: '🐘', speech: 'ঐ তে ঐরাবত', color: 'bg-teal-50 border-teal-300 text-teal-800' },
  { letter: 'ও', word: 'ওলকপি', emoji: '🥔', speech: 'ও তে ওলকপি', color: 'bg-lime-50 border-lime-300 text-lime-800' },
  { letter: 'ঔ', word: 'ঔষধ', emoji: '💊', speech: 'ঔ তে ঔষধ', color: 'bg-cyan-50 border-cyan-300 text-cyan-800' },
];

export const BANGLA_BYANJANBARNA: BanglaLetter[] = [
  { letter: 'ক', word: 'কাকাতুয়া', emoji: '🦜', speech: 'ক তে কাকাতুয়া', color: 'bg-emerald-50 border-emerald-300 text-emerald-800' },
  { letter: 'খ', word: 'খরগোশ', emoji: '🐇', speech: 'খ তে খরগোশ', color: 'bg-rose-50 border-rose-300 text-rose-800' },
  { letter: 'গ', word: 'গরু', emoji: '🐄', speech: 'গ তে গরু', color: 'bg-amber-50 border-amber-300 text-amber-800' },
  { letter: 'ঘ', word: 'ঘুড়ি', emoji: '🪁', speech: 'ঘ তে ঘুড়ি', color: 'bg-sky-50 border-sky-300 text-sky-800' },
  { letter: 'ঙ', word: 'ব্যাঙ', emoji: '🐸', speech: 'ঙ তে ব্যাঙ', color: 'bg-lime-50 border-lime-300 text-lime-800' },
  { letter: 'চ', word: 'চশমা', emoji: '👓', speech: 'চ তে চশমা', color: 'bg-indigo-50 border-indigo-300 text-indigo-800' },
  { letter: 'ছ', word: 'ছাতা', emoji: '☂️', speech: 'ছ তে ছাতা', color: 'bg-violet-50 border-violet-300 text-violet-800' },
  { letter: 'জ', word: 'জাহাজ', emoji: '🚢', speech: 'জ তে জাহাজ', color: 'bg-cyan-50 border-cyan-300 text-cyan-800' },
  { letter: 'ঝ', word: 'ঝিনুক', emoji: '🐚', speech: 'ঝ তে ঝিনুক', color: 'bg-pink-50 border-pink-300 text-pink-800' },
  { letter: 'ঞ', word: 'মিঞাও', emoji: '🐱', speech: 'ঞ তে মিঞাও', color: 'bg-orange-50 border-orange-300 text-orange-800' },
  { letter: 'ট', word: 'টমেটো', emoji: '🍅', speech: 'ট তে টমেটো', color: 'bg-red-50 border-red-300 text-red-800' },
  { letter: 'ঠ', word: 'ঠেলাগাড়ি', emoji: '🛒', speech: 'ঠ তে ঠেলাগাড়ি', color: 'bg-yellow-50 border-yellow-300 text-yellow-800' },
  { letter: 'ড', word: 'ডিম', emoji: '🥚', speech: 'ড তে ডিম', color: 'bg-amber-50 border-amber-300 text-amber-800' },
  { letter: 'ঢ', word: 'ঢোল', emoji: '🥁', speech: 'ঢ তে ঢোল', color: 'bg-orange-50 border-orange-300 text-orange-800' },
  { letter: 'ণ', word: 'হরিণ', emoji: '🦌', speech: 'ণ তে হরিণ', color: 'bg-teal-50 border-teal-300 text-teal-800' },
  { letter: 'ত', word: 'তরমুজ', emoji: '🍉', speech: 'ত তে তরমুজ', color: 'bg-emerald-50 border-emerald-300 text-emerald-800' },
  { letter: 'থ', word: 'থালা', emoji: '🍽️', speech: 'থ তে থালা', color: 'bg-sky-50 border-sky-300 text-sky-800' },
  { letter: 'দ', word: 'দোয়েল', emoji: '🐦', speech: 'দ তে দোয়েল', color: 'bg-indigo-50 border-indigo-300 text-indigo-800' },
  { letter: 'ধ', word: 'ধান', emoji: '🌾', speech: 'ধ তে ধান', color: 'bg-yellow-50 border-yellow-300 text-yellow-800' },
  { letter: 'ন', word: 'নৌকা', emoji: '⛵', speech: 'ন তে নৌকা', color: 'bg-cyan-50 border-cyan-300 text-cyan-800' },
  { letter: 'প', word: 'প্রজাপতি', emoji: '🦋', speech: 'প তে প্রজাপতি', color: 'bg-pink-50 border-pink-300 text-pink-800' },
  { letter: 'ফ', word: 'ফুল', emoji: '🌺', speech: 'ফ তে ফুল', color: 'bg-rose-50 border-rose-300 text-rose-800' },
  { letter: 'ব', word: 'বই', emoji: '📖', speech: 'ব তে বই', color: 'bg-blue-50 border-blue-300 text-blue-800' },
  { letter: 'ভ', word: 'ভাল্লুক', emoji: '🐻', speech: 'ভ তে ভাল্লুক', color: 'bg-amber-50 border-amber-300 text-amber-800' },
  { letter: 'ম', word: 'ময়ূর', emoji: '🦚', speech: 'ম তে ময়ূর', color: 'bg-teal-50 border-teal-300 text-teal-800' },
  { letter: 'য', word: 'যাঁতা', emoji: '⚙️', speech: 'য তে যাঁতা', color: 'bg-slate-50 border-slate-300 text-slate-800' },
  { letter: 'র', word: 'রংধনু', emoji: '🌈', speech: 'র তে রংধনু', color: 'bg-violet-50 border-violet-300 text-violet-800' },
  { letter: 'ল', word: 'লাটিম', emoji: '🪀', speech: 'ল তে লাটিম', color: 'bg-lime-50 border-lime-300 text-lime-800' },
  { letter: 'শ', word: 'শাপলা', emoji: '🪷', speech: 'শ তে শাপলা', color: 'bg-pink-50 border-pink-300 text-pink-800' },
  { letter: 'ষ', word: 'ষাঁড়', emoji: '🐂', speech: 'ষ তে ষাঁড়', color: 'bg-orange-50 border-orange-300 text-orange-800' },
  { letter: 'স', word: 'সিংহ', emoji: '🦁', speech: 'স তে সিংহ', color: 'bg-amber-50 border-amber-300 text-amber-800' },
  { letter: 'হ', word: 'হাতি', emoji: '🐘', speech: 'হ তে হাতি', color: 'bg-sky-50 border-sky-300 text-sky-800' },
  { letter: 'ড়', word: 'ঘড়ি', emoji: '⏰', speech: 'ড় তে ঘড়ি', color: 'bg-red-50 border-red-300 text-red-800' },
  { letter: 'ঢ়', word: 'আষাঢ়', emoji: '🌧️', speech: 'ঢ় তে আষাঢ়', color: 'bg-cyan-50 border-cyan-300 text-cyan-800' },
  { letter: 'য়', word: 'ময়না', emoji: '🦜', speech: 'য় তে ময়না', color: 'bg-emerald-50 border-emerald-300 text-emerald-800' },
  { letter: 'ৎ', word: 'শরৎ', emoji: '☁️', speech: 'ৎ তে শরৎ', color: 'bg-indigo-50 border-indigo-300 text-indigo-800' },
  { letter: 'ং', word: 'চিংড়ি', emoji: '🦐', speech: 'ং তে চিংড়ি', color: 'bg-rose-50 border-rose-300 text-rose-800' },
  { letter: 'ঃ', word: 'দুঃখ', emoji: '😢', speech: 'ঃ বিসর্গ', color: 'bg-yellow-50 border-yellow-300 text-yellow-800' },
  { letter: 'ঁ', word: 'চাঁদ', emoji: '🌙', speech: 'ঁ চন্দ্রবিন্দুতে চাঁদ', color: 'bg-violet-50 border-violet-300 text-violet-800' },
];

export const BANGLA_RHYMES: Rhyme[] = [
  {
    id: 'ata-gache',
    title: 'আতা গাছে তোতা পাখি',
    subtitle: 'ক্লাসিক বাংলা ছড়া',
    emojis: ['🦜', '🌳', '💃'],
    accentColor: 'bg-emerald-500',
    bgTint: 'bg-emerald-50 border-emerald-200',
    lang: 'bn-BD',
    lines: [
      'আতা গাছে তোতা পাখি,',
      'ডালিম গাছে মৌ।',
      'এত ডাকি তবু কথা,',
      'কও না কেন বউ?',
    ],
  },
  {
    id: 'hattima-tim',
    title: 'হাট্টিমা টিম টিম',
    subtitle: 'রোকনুজ্জামান খান',
    emojis: ['🥚', '🌾', '🎩'],
    accentColor: 'bg-amber-500',
    bgTint: 'bg-amber-50 border-amber-200',
    lang: 'bn-BD',
    lines: [
      'হাট্টিমা টিম টিম,',
      'তারা মাঠে পাড়ে ডিম।',
      'তাদের খাড়া দুটো শিং,',
      'তারা হাট্টিমা টিম টিম।',
    ],
  },
  {
    id: 'bhor-holo',
    title: 'ভোর হলো দোর খোলো',
    subtitle: 'কাজী নজরুল ইসলাম',
    emojis: ['🌅', '🐤', '👧'],
    accentColor: 'bg-sky-500',
    bgTint: 'bg-sky-50 border-sky-200',
    lang: 'bn-BD',
    lines: [
      'ভোর হলো দোর খোলো,',
      'খুকুমণি ওঠরে।',
      'ঐ ডাকে জুঁই শাখে,',
      'ফুল খুকি ছোটরে।',
    ],
  },
  {
    id: 'chad-mama',
    title: 'আয় আয় চাঁদ মামা',
    subtitle: 'ঘুমপাড়ানি ছড়া',
    emojis: ['🌙', '✨', '👶'],
    accentColor: 'bg-indigo-500',
    bgTint: 'bg-indigo-50 border-indigo-200',
    lang: 'bn-BD',
    lines: [
      'আয় আয় চাঁদ মামা,',
      'টিপ দিয়ে যা।',
      'চাঁদের কপালে চাঁদ,',
      'টিপ দিয়ে যা।',
    ],
  },
  {
    id: 'khokon-khokon',
    title: 'খোকন খোকন ডাক পাড়ি',
    subtitle: 'মজার লোকছড়া',
    emojis: ['👦', '🛶', '🐟'],
    accentColor: 'bg-teal-500',
    bgTint: 'bg-teal-50 border-teal-200',
    lang: 'bn-BD',
    lines: [
      'খোকন খোকন ডাক পাড়ি,',
      'খোকন মোদের কার বাড়ি?',
      'আয়রে খোকন ঘরে আয়,',
      'দুধ মাখা ভাত কাকে খায়।',
    ],
  },
  {
    id: 'noton-noton',
    title: 'নোটন নোটন পায়রাগুলো',
    subtitle: 'লোকছড়া',
    emojis: ['🕊️', '🎀', '⛵'],
    accentColor: 'bg-rose-500',
    bgTint: 'bg-rose-50 border-rose-200',
    lang: 'bn-BD',
    lines: [
      'নোটন নোটন পায়রাগুলো,',
      'ঝোটন বেঁধেছে।',
      'ওপারেতে দুটি মেয়ে,',
      'নাইতে নেমেছে।',
    ],
  },
  {
    id: 'aam-pata',
    title: 'আম পাতা জোড়া জোড়া',
    subtitle: 'খেলার ছড়া',
    emojis: ['🍃', '🐎', '🥭'],
    accentColor: 'bg-lime-600',
    bgTint: 'bg-lime-50 border-lime-200',
    lang: 'bn-BD',
    lines: [
      'আম পাতা জোড়া জোড়া,',
      'মারবো চাবুক চড়বো ঘোড়া।',
      'ওরে বুবু সরে দাঁড়া,',
      'আসছে আমার পাগলা ঘোড়া।',
    ],
  },
  {
    id: 'tai-tai-tai',
    title: 'তাই তাই তাই মামা বাড়ি যাই',
    subtitle: 'শিশুতোষ ছড়া',
    emojis: ['👏', '🏡', '🥛'],
    accentColor: 'bg-orange-500',
    bgTint: 'bg-orange-50 border-orange-200',
    lang: 'bn-BD',
    lines: [
      'তাই তাই তাই,',
      'মামা বাড়ি যাই।',
      'মামা দিলো দুধ ভাত,',
      'পেট ভরে খাই।',
    ],
  },
];

export const ENGLISH_LETTERS: EnglishLetter[] = [
  { upper: 'A', lower: 'a', word: 'Apple', phonics: 'A is for Apple', emoji: '🍎', speech: 'A for Apple', color: 'bg-rose-50 border-rose-300 text-rose-700' },
  { upper: 'B', lower: 'b', word: 'Ball', phonics: 'B is for Ball', emoji: '⚽', speech: 'B for Ball', color: 'bg-sky-50 border-sky-300 text-sky-700' },
  { upper: 'C', lower: 'c', word: 'Cat', phonics: 'C is for Cat', emoji: '🐱', speech: 'C for Cat', color: 'bg-amber-50 border-amber-300 text-amber-700' },
  { upper: 'D', lower: 'd', word: 'Dog', phonics: 'D is for Dog', emoji: '🐶', speech: 'D for Dog', color: 'bg-orange-50 border-orange-300 text-orange-700' },
  { upper: 'E', lower: 'e', word: 'Elephant', phonics: 'E is for Elephant', emoji: '🐘', speech: 'E for Elephant', color: 'bg-indigo-50 border-indigo-300 text-indigo-700' },
  { upper: 'F', lower: 'f', word: 'Frog', phonics: 'F is for Frog', emoji: '🐸', speech: 'F for Frog', color: 'bg-emerald-50 border-emerald-300 text-emerald-700' },
  { upper: 'G', lower: 'g', word: 'Grapes', phonics: 'G is for Grapes', emoji: '🍇', speech: 'G for Grapes', color: 'bg-violet-50 border-violet-300 text-violet-700' },
  { upper: 'H', lower: 'h', word: 'Hat', phonics: 'H is for Hat', emoji: '🎩', speech: 'H for Hat', color: 'bg-slate-50 border-slate-300 text-slate-700' },
  { upper: 'I', lower: 'i', word: 'Ice Cream', phonics: 'I is for Ice Cream', emoji: '🍦', speech: 'I for Ice Cream', color: 'bg-pink-50 border-pink-300 text-pink-700' },
  { upper: 'J', lower: 'j', word: 'Juice', phonics: 'J is for Juice', emoji: '🧃', speech: 'J for Juice', color: 'bg-yellow-50 border-yellow-300 text-yellow-700' },
  { upper: 'K', lower: 'k', word: 'Kite', phonics: 'K is for Kite', emoji: '🪁', speech: 'K for Kite', color: 'bg-cyan-50 border-cyan-300 text-cyan-700' },
  { upper: 'L', lower: 'l', word: 'Lion', phonics: 'L is for Lion', emoji: '🦁', speech: 'L for Lion', color: 'bg-amber-50 border-amber-300 text-amber-700' },
  { upper: 'M', lower: 'm', word: 'Monkey', phonics: 'M is for Monkey', emoji: '🐵', speech: 'M for Monkey', color: 'bg-orange-50 border-orange-300 text-orange-700' },
  { upper: 'N', lower: 'n', word: 'Nest', phonics: 'N is for Nest', emoji: '🪺', speech: 'N for Nest', color: 'bg-lime-50 border-lime-300 text-lime-700' },
  { upper: 'O', lower: 'o', word: 'Orange', phonics: 'O is for Orange', emoji: '🍊', speech: 'O for Orange', color: 'bg-orange-50 border-orange-300 text-orange-700' },
  { upper: 'P', lower: 'p', word: 'Panda', phonics: 'P is for Panda', emoji: '🐼', speech: 'P for Panda', color: 'bg-teal-50 border-teal-300 text-teal-700' },
  { upper: 'Q', lower: 'q', word: 'Queen', phonics: 'Q is for Queen', emoji: '👑', speech: 'Q for Queen', color: 'bg-yellow-50 border-yellow-300 text-yellow-700' },
  { upper: 'R', lower: 'r', word: 'Rabbit', phonics: 'R is for Rabbit', emoji: '🐰', speech: 'R for Rabbit', color: 'bg-rose-50 border-rose-300 text-rose-700' },
  { upper: 'S', lower: 's', word: 'Sun', phonics: 'S is for Sun', emoji: '☀️', speech: 'S for Sun', color: 'bg-amber-50 border-amber-300 text-amber-700' },
  { upper: 'T', lower: 't', word: 'Tiger', phonics: 'T is for Tiger', emoji: '🐯', speech: 'T for Tiger', color: 'bg-orange-50 border-orange-300 text-orange-700' },
  { upper: 'U', lower: 'u', word: 'Umbrella', phonics: 'U is for Umbrella', emoji: '☂️', speech: 'U for Umbrella', color: 'bg-indigo-50 border-indigo-300 text-indigo-700' },
  { upper: 'V', lower: 'v', word: 'Violin', phonics: 'V is for Violin', emoji: '🎻', speech: 'V for Violin', color: 'bg-rose-50 border-rose-300 text-rose-700' },
  { upper: 'W', lower: 'w', word: 'Watermelon', phonics: 'W is for Watermelon', emoji: '🍉', speech: 'W for Watermelon', color: 'bg-emerald-50 border-emerald-300 text-emerald-700' },
  { upper: 'X', lower: 'x', word: 'X-Ray', phonics: 'X is for X-Ray', emoji: '🩻', speech: 'X for X Ray', color: 'bg-sky-50 border-sky-300 text-sky-700' },
  { upper: 'Y', lower: 'y', word: 'Yo-Yo', phonics: 'Y is for Yo-Yo', emoji: '🪀', speech: 'Y for Yo Yo', color: 'bg-lime-50 border-lime-300 text-lime-700' },
  { upper: 'Z', lower: 'z', word: 'Zebra', phonics: 'Z is for Zebra', emoji: '🦓', speech: 'Z for Zebra', color: 'bg-slate-50 border-slate-300 text-slate-700' },
];

export const ENGLISH_RHYMES: Rhyme[] = [
  {
    id: 'twinkle',
    title: 'Twinkle Twinkle Little Star',
    subtitle: 'Classic Nursery Rhyme',
    emojis: ['⭐', '🌟', '🌙'],
    accentColor: 'bg-sky-500',
    bgTint: 'bg-sky-50 border-sky-200',
    lang: 'en-US',
    lines: [
      'Twinkle, twinkle, little star,',
      'How I wonder what you are!',
      'Up above the world so high,',
      'Like a diamond in the sky.',
    ],
  },
  {
    id: 'johny',
    title: 'Johny Johny Yes Papa',
    subtitle: 'Playful Story Rhyme',
    emojis: ['👦', '🍬', '😄'],
    accentColor: 'bg-rose-500',
    bgTint: 'bg-rose-50 border-rose-200',
    lang: 'en-US',
    lines: [
      'Johny, Johny! Yes, Papa?',
      'Eating sugar? No, Papa!',
      'Telling lies? No, Papa!',
      'Open your mouth! Ha, ha, ha!',
    ],
  },
  {
    id: 'humpty',
    title: 'Humpty Dumpty',
    subtitle: 'Mother Goose Classic',
    emojis: ['🥚', '🧱', '🐎'],
    accentColor: 'bg-amber-500',
    bgTint: 'bg-amber-50 border-amber-200',
    lang: 'en-US',
    lines: [
      'Humpty Dumpty sat on a wall,',
      'Humpty Dumpty had a great fall.',
      "All the king's horses and all the king's men,",
      "Couldn't put Humpty together again.",
    ],
  },
];

export const MATH_NUMBERS = [
  { value: 1, bn: '১', bnWord: 'এক', enWord: 'One', emoji: '🍎' },
  { value: 2, bn: '২', bnWord: 'দুই', enWord: 'Two', emoji: '🍌' },
  { value: 3, bn: '৩', bnWord: 'তিন', enWord: 'Three', emoji: '🍊' },
  { value: 4, bn: '৪', bnWord: 'চার', enWord: 'Four', emoji: '🍓' },
  { value: 5, bn: '৫', bnWord: 'পাঁচ', enWord: 'Five', emoji: '🥭' },
  { value: 6, bn: '৬', bnWord: 'ছয়', enWord: 'Six', emoji: '🍇' },
  { value: 7, bn: '৭', bnWord: 'সাত', enWord: 'Seven', emoji: '🍉' },
  { value: 8, bn: '৮', bnWord: 'আট', enWord: 'Eight', emoji: '🍍' },
  { value: 9, bn: '৯', bnWord: 'নয়', enWord: 'Nine', emoji: '🍒' },
  { value: 10, bn: '১০', bnWord: 'দশ', enWord: 'Ten', emoji: '🥝' },
];

const BN_DIGIT_CHARS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBanglaDigits(n: number): string {
  return String(n)
    .split('')
    .map((ch) => BN_DIGIT_CHARS[Number(ch)] ?? ch)
    .join('');
}

const BN_NUMBER_WORDS_0_100 = [
  'শূন্য', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়', 'দশ',
  'এগারো', 'বারো', 'তেরো', 'চৌদ্দ', 'পনেরো', 'ষোলো', 'সতেরো', 'আঠারো', 'উনিশ', 'বিশ',
  'একুশ', 'বাইশ', 'তেইশ', 'চব্বিশ', 'পঁচিশ', 'ছাব্বিশ', 'সাতাশ', 'আটাশ', 'ঊনত্রিশ', 'ত্রিশ',
  'একত্রিশ', 'বত্রিশ', 'তেত্রিশ', 'চৌত্রিশ', 'পঁয়ত্রিশ', 'ছত্রিশ', 'সাঁইত্রিশ', 'আটত্রিশ', 'ঊনচল্লিশ', 'চল্লিশ',
  'একচল্লিশ', 'বিয়াল্লিশ', 'তেতাল্লিশ', 'চুয়াল্লিশ', 'পঁয়তাল্লিশ', 'ছেচল্লিশ', 'সাতচল্লিশ', 'আটচল্লিশ', 'ঊনপঞ্চাশ', 'পঞ্চাশ',
  'একান্ন', 'বায়ান্ন', 'তিপ্পান্ন', 'চুয়ান্ন', 'পঞ্চান্ন', 'ছাপ্পান্ন', 'সাতান্ন', 'আটান্ন', 'ঊনষাট', 'ষাট',
  'একষট্টি', 'বাষট্টি', 'তেষট্টি', 'চৌষট্টি', 'পঁয়ষট্টি', 'ছেষট্টি', 'সাতষট্টি', 'আটষট্টি', 'ঊনসত্তর', 'সত্তর',
  'একাত্তর', 'বাহাত্তর', 'তিয়াত্তর', 'চুয়াত্তর', 'পঁচাত্তর', 'ছিয়াত্তর', 'সাতাত্তর', 'আটাত্তর', 'ঊনআশি', 'আশি',
  'একাশি', 'বিরাশি', 'তিরাশি', 'চুরাশি', 'পঁচাশি', 'ছিয়াশি', 'সাতাশি', 'অষ্টাশি', 'ঊননব্বই', 'নব্বই',
  'একানব্বই', 'বিরানব্বই', 'তিরানব্বই', 'চুরানব্বই', 'পঁচানব্বই', 'ছিয়ানব্বই', 'সাতানব্বই', 'আটানব্বই', 'নিরানব্বই', 'একশো',
];

const EN_ONES_0_19 = [
  'Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
  'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen',
];

const EN_TENS = [
  '', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety',
];

function toEnglishNumberWord(n: number): string {
  if (n < 20) return EN_ONES_0_19[n];
  if (n === 100) return 'One Hundred';
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return ones === 0 ? EN_TENS[tens] : `${EN_TENS[tens]}-${EN_ONES_0_19[ones]}`;
}

export const NUMBER_DATA_0_TO_100 = Array.from({ length: 101 }, (_, value) => ({
  value,
  bn: toBanglaDigits(value),
  bnWord: BN_NUMBER_WORDS_0_100[value],
  enWord: toEnglishNumberWord(value),
}));

export const SHAPES: ShapeItem[] = [
  { id: 'circle', nameEn: 'Circle', nameBn: 'বৃত্ত' },
  { id: 'square', nameEn: 'Square', nameBn: 'বর্গ' },
  { id: 'triangle', nameEn: 'Triangle', nameBn: 'ত্রিভুজ' },
  { id: 'star', nameEn: 'Star', nameBn: 'তারা' },
  { id: 'heart', nameEn: 'Heart', nameBn: 'হৃদয়' },
  { id: 'rectangle', nameEn: 'Rectangle', nameBn: 'আয়তক্ষেত্র' },
];

export const COLORS: ColorItem[] = [
  { id: 'red', nameEn: 'Red', nameBn: 'লাল', hex: '#EF4444' },
  { id: 'blue', nameEn: 'Blue', nameBn: 'নীল', hex: '#0284C7' },
  { id: 'yellow', nameEn: 'Yellow', nameBn: 'হলুদ', hex: '#EAB308' },
  { id: 'green', nameEn: 'Green', nameBn: 'সবুজ', hex: '#16A34A' },
  { id: 'orange', nameEn: 'Orange', nameBn: 'কমলা', hex: '#F97316' },
  { id: 'purple', nameEn: 'Purple', nameBn: 'বেগুনি', hex: '#9333EA' },
  { id: 'pink', nameEn: 'Pink', nameBn: 'গোলাপি', hex: '#EC4899' },
];

export const ARABIC_LETTERS: ArabicLetter[] = [
  { letter: 'ا', nameBn: 'আলিফ', nameEn: 'Alif', speech: 'ألف', color: 'bg-emerald-50 border-emerald-300 text-emerald-800' },
  { letter: 'ب', nameBn: 'বা', nameEn: 'Ba', speech: 'باء', color: 'bg-teal-50 border-teal-300 text-teal-800' },
  { letter: 'ت', nameBn: 'তা', nameEn: 'Ta', speech: 'تاء', color: 'bg-sky-50 border-sky-300 text-sky-800' },
  { letter: 'ث', nameBn: 'ছা', nameEn: 'Tha', speech: 'ثاء', color: 'bg-amber-50 border-amber-300 text-amber-800' },
  { letter: 'ج', nameBn: 'জীম', nameEn: 'Jim', speech: 'جيم', color: 'bg-rose-50 border-rose-300 text-rose-800' },
  { letter: 'ح', nameBn: 'হা', nameEn: 'Ha', speech: 'حاء', color: 'bg-indigo-50 border-indigo-300 text-indigo-800' },
  { letter: 'خ', nameBn: 'খ', nameEn: 'Kha', speech: 'خاء', color: 'bg-orange-50 border-orange-300 text-orange-800' },
  { letter: 'د', nameBn: 'দাল', nameEn: 'Dal', speech: 'دال', color: 'bg-lime-50 border-lime-300 text-lime-800' },
  { letter: 'ذ', nameBn: 'যাল', nameEn: 'Dhal', speech: 'ذال', color: 'bg-cyan-50 border-cyan-300 text-cyan-800' },
  { letter: 'ر', nameBn: 'র', nameEn: 'Ra', speech: 'راء', color: 'bg-emerald-50 border-emerald-300 text-emerald-800' },
  { letter: 'ز', nameBn: 'যা', nameEn: 'Zay', speech: 'زاي', color: 'bg-violet-50 border-violet-300 text-violet-800' },
  { letter: 'س', nameBn: 'সীন', nameEn: 'Sin', speech: 'سين', color: 'bg-sky-50 border-sky-300 text-sky-800' },
  { letter: 'ش', nameBn: 'শীন', nameEn: 'Shin', speech: 'شين', color: 'bg-pink-50 border-pink-300 text-pink-800' },
  { letter: 'ص', nameBn: 'ছোয়াদ', nameEn: 'Sad', speech: 'صاد', color: 'bg-amber-50 border-amber-300 text-amber-800' },
  { letter: 'ض', nameBn: 'দোয়াদ', nameEn: 'Dad', speech: 'ضاد', color: 'bg-teal-50 border-teal-300 text-teal-800' },
  { letter: 'ط', nameBn: 'তোয়া', nameEn: 'Ta', speech: 'طاء', color: 'bg-orange-50 border-orange-300 text-orange-800' },
  { letter: 'ظ', nameBn: 'যোয়া', nameEn: 'Dha', speech: 'ظاء', color: 'bg-indigo-50 border-indigo-300 text-indigo-800' },
  { letter: 'ع', nameBn: 'আইন', nameEn: 'Ayn', speech: 'عين', color: 'bg-emerald-50 border-emerald-300 text-emerald-800' },
  { letter: 'غ', nameBn: 'গইন', nameEn: 'Ghayn', speech: 'غين', color: 'bg-rose-50 border-rose-300 text-rose-800' },
  { letter: 'ف', nameBn: 'ফা', nameEn: 'Fa', speech: 'فاء', color: 'bg-sky-50 border-sky-300 text-sky-800' },
  { letter: 'ق', nameBn: 'ক্বফ', nameEn: 'Qaf', speech: 'قاف', color: 'bg-lime-50 border-lime-300 text-lime-800' },
  { letter: 'ك', nameBn: 'কাফ', nameEn: 'Kaf', speech: 'كاف', color: 'bg-yellow-50 border-yellow-300 text-yellow-800' },
  { letter: 'ل', nameBn: 'লাম', nameEn: 'Lam', speech: 'لام', color: 'bg-teal-50 border-teal-300 text-teal-800' },
  { letter: 'م', nameBn: 'মীম', nameEn: 'Mim', speech: 'ميم', color: 'bg-cyan-50 border-cyan-300 text-cyan-800' },
  { letter: 'ن', nameBn: 'নূন', nameEn: 'Nun', speech: 'نون', color: 'bg-violet-50 border-violet-300 text-violet-800' },
  { letter: 'ه', nameBn: 'হা', nameEn: 'Ha', speech: 'هاء', color: 'bg-pink-50 border-pink-300 text-pink-800' },
  { letter: 'و', nameBn: 'ওয়াও', nameEn: 'Waw', speech: 'واو', color: 'bg-amber-50 border-amber-300 text-amber-800' },
  { letter: 'ي', nameBn: 'ইয়া', nameEn: 'Ya', speech: 'ياء', color: 'bg-emerald-50 border-emerald-300 text-emerald-800' },
];

export const ISLAMIC_DUAS: DuaItem[] = [
  {
    id: 'eating',
    titleBn: 'খাওয়ার শুরুতে দোয়া',
    titleEn: 'Before Eating',
    arabic: 'بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ',
    pronunciationBn: 'বিসমিল্লাহি ওয়া আলা বারাকাতিল্লাহ',
    meaningBn: 'আল্লাহর নামে ও তাঁর বরকতে শুরু করছি।',
    emoji: '🍽️',
    color: 'bg-emerald-50 border-emerald-200',
  },
  {
    id: 'sleeping',
    titleBn: 'ঘুমানোর দোয়া',
    titleEn: 'Before Sleeping',
    arabic: 'اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا',
    pronunciationBn: 'আল্লাহুম্মা বিসমিকা আমূতু ওয়া আহইয়া',
    meaningBn: 'হে আল্লাহ! আপনার নামেই আমি ঘুমাই এবং জেগে উঠি।',
    emoji: '🌙',
    color: 'bg-indigo-50 border-indigo-200',
  },
  {
    id: 'parents',
    titleBn: 'মা-বাবার জন্য দোয়া',
    titleEn: 'Dua for Parents',
    arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    pronunciationBn: 'রাব্বির হামহুমা কামা রাব্বাইয়ানী ছাগীরা',
    meaningBn: 'হে আমার রব! তাদের উভয়ের প্রতি দয়া করুন, যেমন তারা আমাকে শৈশবে লালন-পালন করেছেন।',
    emoji: '👨‍👩‍👦',
    color: 'bg-amber-50 border-amber-200',
  },
  {
    id: 'salam',
    titleBn: 'সালাম দেওয়া ও আদব',
    titleEn: 'Greeting with Salam',
    arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
    pronunciationBn: 'আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ',
    meaningBn: 'আপনার ওপর শান্তি ও আল্লাহর রহমত বর্ষিত হোক।',
    emoji: '🤝',
    color: 'bg-sky-50 border-sky-200',
  },
];

export const TRACING_GUIDES: TracingGuideItem[] = [
  ...BANGLA_SWARABARNA.map((item) => ({
    id: item.letter,
    label: `${item.letter} - ${item.word}`,
    category: 'bangla-swara' as const,
    fontClass: 'font-bangla' as const,
    speech: item.speech,
    lang: 'bn-BD' as const,
  })),
  ...BANGLA_BYANJANBARNA.map((item) => ({
    id: item.letter,
    label: `${item.letter} - ${item.word}`,
    category: 'bangla-byanjan' as const,
    fontClass: 'font-bangla' as const,
    speech: item.speech,
    lang: 'bn-BD' as const,
  })),
  ...ENGLISH_LETTERS.map((item) => ({
    id: item.upper,
    label: `${item.upper} - ${item.word}`,
    category: 'english-upper' as const,
    fontClass: 'font-cartoon' as const,
    speech: item.phonics,
    lang: 'en-US' as const,
  })),
  ...ENGLISH_LETTERS.map((item) => ({
    id: item.lower,
    label: `${item.lower} - ${item.word}`,
    category: 'english-lower' as const,
    fontClass: 'font-cartoon' as const,
    speech: item.phonics,
    lang: 'en-US' as const,
  })),
  ...NUMBER_DATA_0_TO_100.map((item) => ({
    id: item.bn,
    label: `${item.bn} - ${item.bnWord}`,
    category: 'math-bn' as const,
    fontClass: 'font-bangla' as const,
    speech: item.bnWord,
    lang: 'bn-BD' as const,
  })),
  ...NUMBER_DATA_0_TO_100.map((item) => ({
    id: String(item.value),
    label: `${item.value} - ${item.enWord}`,
    category: 'math-en' as const,
    fontClass: 'font-cartoon' as const,
    speech: item.enWord,
    lang: 'en-US' as const,
  })),
  ...ARABIC_LETTERS.map((item) => ({
    id: item.letter,
    label: `${item.letter} - ${item.nameBn} (${item.nameEn})`,
    category: 'arabic' as const,
    fontClass: 'font-arabic' as const,
    speech: item.speech,
    lang: 'ar-SA' as const,
  })),
  {
    id: '',
    label: 'ফ্রি ড্রয়িং (Free Draw)',
    category: 'free',
    fontClass: 'font-bangla',
  },
];
