export const OCCASIONS = ['Anniversary', 'Birthday', 'Valentine', 'Wedding', "Mother's Day", "Father's Day"] as const;

export type Occasion = (typeof OCCASIONS)[number];

// Gift card amounts in NPR
export const GIFT_CARD_MIN_AMOUNT = 500;
export const GIFT_CARD_MAX_AMOUNT = 500000;

// How the card preview looks for each occasion
export const OCCASION_THEMES: Record<
  Occasion,
  { greeting: string; background: string; accent: string; text: string; muted: string }
> = {
  Anniversary: {
    greeting: 'Happy Anniversary',
    background: 'linear-gradient(135deg, #4a1f2e 0%, #7a2e44 55%, #a8475f 100%)',
    accent: '#F3D6A4',
    text: '#FFFFFF',
    muted: 'rgba(255,255,255,0.72)',
  },
  Birthday: {
    greeting: 'Happy Birthday',
    background: 'linear-gradient(135deg, #f7b733 0%, #fc8a4a 55%, #f0567a 100%)',
    accent: '#FFFFFF',
    text: '#FFFFFF',
    muted: 'rgba(255,255,255,0.8)',
  },
  Valentine: {
    greeting: "Happy Valentine's Day",
    background: 'linear-gradient(135deg, #b3123a 0%, #d6335c 55%, #f06f8f 100%)',
    accent: '#FFE1E8',
    text: '#FFFFFF',
    muted: 'rgba(255,255,255,0.78)',
  },
  Wedding: {
    greeting: 'Congratulations on Your Wedding',
    background: 'linear-gradient(135deg, #fbf6ec 0%, #f1e6cf 55%, #e5d3ad 100%)',
    accent: '#9A7B3C',
    text: '#3B2F1A',
    muted: 'rgba(59,47,26,0.68)',
  },
  "Mother's Day": {
    greeting: "Happy Mother's Day",
    background: 'linear-gradient(135deg, #f6d6e4 0%, #e9b8d1 55%, #c99ac4 100%)',
    accent: '#7B2E5C',
    text: '#4A1E3A',
    muted: 'rgba(74,30,58,0.7)',
  },
  "Father's Day": {
    greeting: "Happy Father's Day",
    background: 'linear-gradient(135deg, #0f2a3f 0%, #1d4e6b 55%, #2f7a8c 100%)',
    accent: '#F2C46D',
    text: '#FFFFFF',
    muted: 'rgba(255,255,255,0.75)',
  },
};
