export type Accent = 'yellow' | 'coral' | 'mint' | 'blue' | 'violet' | 'pink';
export const accentBg: Record<Accent, string> = {
  yellow: 'bg-nb-yellow',
  coral: 'bg-nb-coral',
  mint: 'bg-nb-mint',
  blue: 'bg-nb-blue',
  violet: 'bg-nb-violet',
  pink: 'bg-nb-pink',
};
export const accentCycle: Accent[] = ['yellow', 'mint', 'coral', 'blue', 'violet', 'pink'];
