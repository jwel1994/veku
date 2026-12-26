/**
 * Centralized site configuration for baji replica.
 * Update DEFAULT_AUTH_URLS below or set VITE_LOGIN_URL / VITE_SIGNUP_URL
 * in your environment to point Log In and Sign Up to your live auth routes.
 */

export interface AuthUrlConfig {
  loginUrl: string;
  signupUrl: string;
  openInNewTab: boolean;
}

export const DEFAULT_AUTH_URLS: AuthUrlConfig = {
  loginUrl: import.meta.env.VITE_LOGIN_URL || '/login',
  signupUrl: import.meta.env.VITE_SIGNUP_URL || '/signup',
  openInNewTab: false,
};

export type CategoryId =
  | 'popular'
  | 'sports'
  | 'casino'
  | 'slots'
  | 'fishing'
  | 'table'
  | 'crash';

export interface CategoryTab {
  id: CategoryId;
  label: string;
  iconSrc?: string;
  svgType?: 'fishing' | 'table' | 'crash';
}

export const CATEGORY_TABS: CategoryTab[] = [
  { id: 'popular', label: 'Popular', iconSrc: '/assets/replica/icon_crown.png' },
  { id: 'sports', label: 'Sports', iconSrc: '/assets/replica/icon_sports.png' },
  { id: 'casino', label: 'Casino', iconSrc: '/assets/replica/icon_casino.png' },
  { id: 'slots', label: 'Slots', iconSrc: '/assets/replica/icon_slots.png' },
  { id: 'crash', label: 'Crash', svgType: 'crash' },
  { id: 'table', label: 'Table', svgType: 'table' },
  { id: 'fishing', label: 'Fishing', svgType: 'fishing' },
];

export interface HeroSlide {
  id: string;
  badge: string;
  headline: string;
  highlight: string;
  cta: string;
  imageSrc?: string;
  theme?: 'emerald' | 'crimson' | 'gold' | 'violet';
  description: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    badge: 'NEW LAUNCH',
    headline: 'DRAGON FORTUNE',
    highlight: 'UP TO 10,000X',
    cta: 'PLAY NOW',
    theme: 'crimson',
    description: 'Chase soaring multipliers in our newest arcade release.',
  },
  {
    id: 'slide-2',
    badge: 'WELCOME BONUS',
    headline: 'FIRST DEPOSIT',
    highlight: '100% BONUS MATCH',
    cta: 'CLAIM NOW',
    theme: 'emerald',
    description: 'Start strong with matched credits across slots and live tables.',
  },
  {
    id: 'slide-3',
    badge: 'CRICKET LEAGUE',
    headline: 'LIVE T20 ACTION',
    highlight: 'DAILY CASHBACK',
    cta: 'BET LIVE',
    theme: 'gold',
    description: 'Real-time match odds and instant settlement on every over.',
  },
  {
    id: 'slide-4',
    badge: 'WEEKLY DROP',
    headline: 'SLOT TOURNAMENT',
    highlight: '৳500,000 PRIZE POOL',
    cta: 'JOIN EVENT',
    theme: 'violet',
    description: 'Spin featured pragmatic titles to climb the live leaderboard.',
  },
  {
    id: 'slide-5',
    badge: 'VIP CLUB',
    headline: 'ELITE REWARDS',
    highlight: 'PRIORITY PAYOUTS',
    cta: 'EXPLORE VIP',
    theme: 'emerald',
    description: 'Unlock higher cashback tiers and dedicated account assistance.',
  },
  {
    id: 'slide-6',
    badge: 'INSTANT PLAY',
    headline: 'CRASH ARENA',
    highlight: 'MULTIPLY FAST',
    cta: 'LAUNCH NOW',
    theme: 'crimson',
    description: 'Aviator and fast-round crash games with real-time cash out.',
  },
  {
    id: 'slide-7',
    badge: 'REFER A FRIEND',
    headline: 'WANT INSANE',
    highlight: 'EASY MONEY?',
    cta: 'JOIN US!',
    imageSrc: '/assets/replica/hero_refer.jpg',
    description:
      'Invite friends and earn lifetime cash rewards on every eligible turnover. Track active downlines and claim bonuses anytime.',
  },
  {
    id: 'slide-8',
    badge: 'LIVE DEALERS',
    headline: 'ROULETTE NIGHTS',
    highlight: 'HD STUDIO STREAMS',
    cta: 'ENTER TABLE',
    theme: 'gold',
    description: 'Real dealers, low-latency video, and classic side bets.',
  },
  {
    id: 'slide-9',
    badge: 'APP EXCLUSIVE',
    headline: 'MOBILE REWARDS',
    highlight: 'FREE SPINS DAILY',
    cta: 'GET BONUS',
    theme: 'violet',
    description: 'Sign in on mobile every day for curated bonus spin drops.',
  },
  {
    id: 'slide-10',
    badge: 'SAFETY FIRST',
    headline: 'FAST WITHDRAWALS',
    highlight: '24/7 PROCESSING',
    cta: 'LEARN MORE',
    theme: 'emerald',
    description: 'Withdraw your money anytime, day or night—easily and securely.',
  },
];

export const MARQUEE_TEXT =
  'Withdraw your money anytime, day or night—easily, quickly, and securely!   •   Invite friends and earn lifetime referral cash rewards!   •   Live cricket exchange, casino tables, and top slots open 24/7!';

export interface GameItem {
  id: string;
  title: string;
  provider: string;
  categories: CategoryId[];
  imageSrc?: string;
  badgeText?: string;
  rtp: string;
  tag?: string;
  posterTheme?: {
    bg: string;
    accent: string;
    titleColor: string;
    symbol: 'plane' | 'cards' | 'bolt' | 'cricket' | 'roulette' | 'dice' | 'fish' | 'crown' | 'gem' | 'tiger' | 'wheel' | 'chip';
  };
}

export const GAMES_CATALOG: GameItem[] = [
  // First 6 games match the exact screenshot order
  {
    id: 'aviator',
    title: 'Aviator',
    provider: 'SPRIBE',
    categories: ['popular', 'crash'],
    imageSrc: '/assets/replica/game_aviator.jpg',
    rtp: '97.0%',
    tag: 'Hot',
  },
  {
    id: 'super-ace-plus',
    title: 'SuperAcePlus',
    provider: 'LUCKY365',
    categories: ['popular', 'slots', 'table'],
    imageSrc: '/assets/replica/game_superace.jpg',
    rtp: '96.8%',
    tag: '100x',
  },
  {
    id: 'gates-of-olympus',
    title: 'Gates of Olympus Super Scatter',
    provider: 'PRAGMATIC PLAY',
    categories: ['popular', 'slots'],
    imageSrc: '/assets/replica/game_olympus.jpg',
    rtp: '96.5%',
    tag: 'Top',
  },
  {
    id: 'clucking-rush-2',
    title: 'Clucking Rush 2',
    provider: 'JILI',
    categories: ['popular', 'slots'],
    imageSrc: '/assets/replica/game_clucking.jpg',
    rtp: '96.4%',
    tag: 'New',
  },
  {
    id: 'swerte-fiesta',
    title: 'Swerte Fiesta',
    provider: 'FA CHAI',
    categories: ['popular', 'slots'],
    imageSrc: '/assets/replica/game_swerte.jpg',
    rtp: '96.7%',
    tag: '5000X',
  },
  {
    id: 'queen-of-inca',
    title: 'Queen of Inca',
    provider: 'PG SOFT',
    categories: ['popular', 'slots'],
    imageSrc: '/assets/replica/game_inca.jpg',
    rtp: '96.9%',
    tag: 'Featured',
  },
  // Additional rich responsive cards for desktop Row 2 & other category tabs
  {
    id: 'cricket-exchange',
    title: 'Cricket Exchange',
    provider: 'BAJI SPORTS',
    categories: ['popular', 'sports'],
    rtp: 'Live',
    tag: 'Live',
    posterTheme: {
      bg: 'from-[#064E3B] via-[#0B3B2E] to-[#081A15]',
      accent: '#F5C451',
      titleColor: '#FFFFFF',
      symbol: 'cricket',
    },
  },
  {
    id: 'lightning-roulette',
    title: 'Lightning Roulette',
    provider: 'EVOLUTION',
    categories: ['popular', 'casino', 'table'],
    rtp: '97.3%',
    tag: 'Live',
    posterTheme: {
      bg: 'from-[#3B0A1A] via-[#1C0D16] to-[#0B0D10]',
      accent: '#F2B84B',
      titleColor: '#FFF4D6',
      symbol: 'roulette',
    },
  },
  {
    id: 'jet-x',
    title: 'JetX Turbo',
    provider: 'SMARTSOFT',
    categories: ['popular', 'crash'],
    rtp: '97.0%',
    tag: 'Fast',
    posterTheme: {
      bg: 'from-[#101C42] via-[#0B112B] to-[#070A18]',
      accent: '#FF4757',
      titleColor: '#FFFFFF',
      symbol: 'plane',
    },
  },
  {
    id: 'blackjack-vip',
    title: 'Blackjack VIP',
    provider: 'PRAGMATIC LIVE',
    categories: ['popular', 'casino', 'table'],
    rtp: '99.5%',
    tag: 'VIP',
    posterTheme: {
      bg: 'from-[#0F3528] via-[#0D211B] to-[#0A0E0C]',
      accent: '#00C48C',
      titleColor: '#FFFFFF',
      symbol: 'cards',
    },
  },
  {
    id: 'ocean-hunter',
    title: 'Ocean King',
    provider: 'JDB GAMING',
    categories: ['popular', 'fishing'],
    rtp: '96.6%',
    tag: 'Arcade',
    posterTheme: {
      bg: 'from-[#084B6E] via-[#062B47] to-[#041422]',
      accent: '#39D5FF',
      titleColor: '#FFFFFF',
      symbol: 'fish',
    },
  },
  {
    id: 'fortune-tiger',
    title: 'Fortune Tiger',
    provider: 'PG SOFT',
    categories: ['popular', 'slots'],
    rtp: '96.8%',
    tag: '2500X',
    posterTheme: {
      bg: 'from-[#7A1219] via-[#4C0D12] to-[#1D0608]',
      accent: '#FFC947',
      titleColor: '#FFE599',
      symbol: 'tiger',
    },
  },
  {
    id: 'mega-wheel',
    title: 'Mega Wheel',
    provider: 'PRAGMATIC LIVE',
    categories: ['casino'],
    rtp: '96.5%',
    tag: 'Live',
    posterTheme: {
      bg: 'from-[#4E1A6B] via-[#270E3B] to-[#11081B]',
      accent: '#F5B942',
      titleColor: '#FFFFFF',
      symbol: 'wheel',
    },
  },
  {
    id: 'kabaddi-pro',
    title: 'Football & Kabaddi',
    provider: 'BAJI SPORTS',
    categories: ['sports'],
    rtp: 'Live',
    tag: 'Odds+',
    posterTheme: {
      bg: 'from-[#0F4C5C] via-[#092B36] to-[#07151C]',
      accent: '#2CE09B',
      titleColor: '#FFFFFF',
      symbol: 'chip',
    },
  },
  {
    id: 'teen-patti',
    title: 'Teen Patti Gold',
    provider: 'EZUGI',
    categories: ['table', 'casino'],
    rtp: '97.4%',
    tag: 'Table',
    posterTheme: {
      bg: 'from-[#5C1A0B] via-[#31110A] to-[#160806]',
      accent: '#F7C948',
      titleColor: '#FFF5DB',
      symbol: 'cards',
    },
  },
  {
    id: 'dragon-fishing',
    title: 'Dragon Fishing',
    provider: 'KA GAMING',
    categories: ['fishing'],
    rtp: '96.2%',
    tag: 'Boss',
    posterTheme: {
      bg: 'from-[#0A5A4F] via-[#083530] to-[#051816]',
      accent: '#FF9F43',
      titleColor: '#FFFFFF',
      symbol: 'fish',
    },
  },
  {
    id: 'spaceman',
    title: 'Spaceman',
    provider: 'PRAGMATIC PLAY',
    categories: ['crash'],
    rtp: '96.5%',
    tag: '5000X',
    posterTheme: {
      bg: 'from-[#1F1A58] via-[#120F33] to-[#070618]',
      accent: '#FF6B6B',
      titleColor: '#FFFFFF',
      symbol: 'bolt',
    },
  },
  {
    id: 'sic-bo',
    title: 'Super Sic Bo',
    provider: 'EVOLUTION',
    categories: ['table', 'casino'],
    rtp: '97.2%',
    tag: 'Dice',
    posterTheme: {
      bg: 'from-[#1D3557] via-[#111E33] to-[#090F1A]',
      accent: '#E9C46A',
      titleColor: '#FFFFFF',
      symbol: 'dice',
    },
  },
];

export interface PromotionItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  reward: string;
  imageSrc?: string;
}

export const PROMOTIONS: PromotionItem[] = [
  {
    id: 'refer-friend',
    tag: 'Unlimited',
    title: 'Refer a Friend — Earn Lifetime Rewards',
    description:
      'Share your personal link and collect recurring cash rewards whenever your invited friends play.',
    reward: 'Up to 35%',
    imageSrc: '/assets/replica/hero_refer.jpg',
  },
  {
    id: 'welcome-bonus',
    tag: 'New Members',
    title: '100% First Deposit Welcome Match',
    description:
      'Make your first deposit and receive matching bonus credits usable across featured slots and live tables.',
    reward: '100% Match',
  },
  {
    id: 'weekly-cashback',
    tag: 'Weekly',
    title: 'Cricket & Live Casino Cashback',
    description:
      'Automatic Monday rebate calculated on eligible weekly turnover with no manual claim needed.',
    reward: 'Up to ৳25,000',
  },
];

export const LOCALES = [
  { code: 'en', label: 'English', currency: 'BDT' },
  { code: 'bn', label: 'বাংলা', currency: 'BDT' },
  { code: 'hi', label: 'हिन्दी', currency: 'INR' },
] as const;

export function isExternalHttpUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}

export function isSafeHref(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '#';
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('../') ||
    /^https?:\/\//i.test(trimmed)
  ) {
    return trimmed;
  }
  return '#';
}
