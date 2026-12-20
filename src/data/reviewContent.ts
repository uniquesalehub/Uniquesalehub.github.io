export interface WhatIsItItem {
  id: string;
  title: string;
  description: string;
  icon: 'quiz' | 'sketch' | 'delivery';
}

export interface AudiencePoint {
  id: string;
  lead: string;
  description: string;
  icon: 'heart' | 'compass' | 'info';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface QuizAnswers {
  firstName: string;
  birthDate: string;
  preference: string;
  coreValue: string;
  weekendEnergy: string;
}

export const WHAT_IS_IT_ITEMS: WhatIsItItem[] = [
  {
    id: 'short-quiz',
    title: 'Short Quiz',
    description:
      'You answer five brief questions about your birth details, values, and relationship preferences.',
    icon: 'quiz',
  },
  {
    id: 'custom-sketch',
    title: 'Custom Sketch',
    description:
      'An artist creates a digital charcoal-style portrait alongside a written personality summary.',
    icon: 'sketch',
  },
  {
    id: 'private-delivery',
    title: 'Private Delivery',
    description:
      'Your portrait and notes are delivered straight to your email within 24 hours—no app required.',
    icon: 'delivery',
  },
];

export const PROS_LIST: string[] = [
  'Fast 24-hour email delivery',
  'No ongoing subscription fees',
  'Thoughtful written profile',
  '60-day refund policy',
];

export const CONS_LIST: string[] = [
  'Digital file only, no print',
  'Optional add-ons at checkout',
  'Not a dating or match service',
  'Entertainment value only',
];

export const AUDIENCE_POINTS: AudiencePoint[] = [
  {
    id: 'curious-singles',
    lead: 'Curious singles starting a new chapter:',
    description:
      'A gentle, private way to reflect on the qualities you value in a partner.',
    icon: 'heart',
  },
  {
    id: 'symbolism-fans',
    lead: 'Fans of intuition and symbolism:',
    description:
      'Ideal if you appreciate tarot, birth-chart readings, or personalized art.',
    icon: 'compass',
  },
  {
    id: 'skip-it',
    lead: 'Who should skip it:',
    description:
      'Anyone looking for scientific matchmaking, verified introductions, or guaranteed real-world outcomes.',
    icon: 'info',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'delivery-time',
    question: 'How long does it take to receive the sketch?',
    answer:
      'Most orders are delivered to your email inbox within 24 hours. During peak weekends, delivery can occasionally take up to 48 hours.',
  },
  {
    id: 'not-dating-site',
    question: 'Is Soulmate Sketch a dating site or matchmaking service?',
    answer:
      'No. It does not create a public profile, connect you with other members, or send messages. It is a one-time digital portrait and written reading meant purely for entertainment.',
  },
  {
    id: 'quiz-info',
    question: 'What information do I need to provide in the quiz?',
    answer:
      'The quiz asks for your first name, birth date, gender preference, and a few simple personality prompts. You do not need to upload any photos or share sensitive personal details.',
  },
  {
    id: 'privacy',
    question: 'Is my personal information kept private?',
    answer:
      'Yes. Your quiz answers and resulting sketch are sent privately to the email address you provide and are never published or shared on a public directory.',
  },
  {
    id: 'refund',
    question: 'What if I am not satisfied with my reading?',
    answer:
      'Orders are backed by a 60-day money-back guarantee through the checkout provider, so you can request a full refund if the portrait or reading does not meet your expectations.',
  },
];

export const PREFERENCE_OPTIONS = ['Women', 'Men', 'Open to anyone'];

export const VALUE_OPTIONS = [
  {
    id: 'warmth',
    label: 'Warmth & emotional steadiness',
    trait: 'grounded reassurance and quiet devotion',
    archetype: 'The Steadfast Companion',
  },
  {
    id: 'curiosity',
    label: 'Curiosity & shared conversation',
    trait: 'lively dialogue and genuine intellectual curiosity',
    archetype: 'The Thoughtful Conversationalist',
  },
  {
    id: 'humor',
    label: 'Kindness & easy humor',
    trait: 'gentle laughter and unhurried grace',
    archetype: 'The Lighthearted Confidant',
  },
  {
    id: 'independence',
    label: 'Honesty & mutual independence',
    trait: 'clear communication and deep respect for personal space',
    archetype: 'The Balanced Partner',
  },
];

export const WEEKEND_OPTIONS = [
  {
    id: 'slow-morning',
    label: 'A quiet morning walk and coffee',
    setting: 'an unhurried neighborhood cafe or sunlit park path',
  },
  {
    id: 'bookshop',
    label: 'Exploring a bookshop or gallery',
    setting: 'a calm gallery opening, library corner, or weekend market',
  },
  {
    id: 'coastal-drive',
    label: 'A scenic drive or short getaway',
    setting: 'a coastal overlook or small-town retreat outside the city',
  },
  {
    id: 'home-dinner',
    label: 'Cooking a relaxed dinner at home',
    setting: 'a warm gathering with close friends or a shared kitchen table',
  },
];

export const LEGAL_DOCUMENTS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: March 2026',
    paragraphs: [
      'This independent editorial review page is designed to be read without creating an account or submitting personal information to our servers.',
      'If you choose to explore the interactive five-question preview quiz on this page, all responses stay strictly inside your browser session and are cleared when you close or reset the quiz. Nothing is transmitted, stored in a database, sold, or shared with third parties.',
      'Standard hosting providers may log basic, non-identifying technical metadata (such as browser type and request timestamps) to maintain page availability and security. External links you choose to follow outside this review are governed by the respective destination site’s privacy policy.',
    ],
  },
  disclaimer: {
    title: 'Editorial & Affiliate Disclaimer',
    updated: 'Last updated: March 2026',
    paragraphs: [
      'This page contains affiliate links. If you choose to purchase a product or service through a link on this site, the publisher may earn a commission at no extra cost to you. Affiliate relationships do not change the pros, cons, or limitations highlighted in this review.',
      'All content on this site—including the review commentary and the interactive preview quiz—is provided strictly for entertainment and general informational purposes only.',
      'Soulmate Sketch is not a dating service, matchmaking platform, or predictive science. No outcome, relationship, or real-world introduction is guaranteed. Always review the official checkout terms and 60-day refund policy before placing an order.',
    ],
  },
} as const;

export type LegalDocKey = keyof typeof LEGAL_DOCUMENTS;
