export type Accent = 'electric' | 'sky' | 'cyan' | 'ice' | 'periwinkle' | 'cobalt';
// Clases .bg-* de global.css: fijan fondo y color de texto (--nb-on-accent).
export const accentBg: Record<Accent, string> = {
  electric: 'bg-electric',
  sky: 'bg-sky',
  cyan: 'bg-cyan',
  ice: 'bg-ice',
  periwinkle: 'bg-periwinkle',
  cobalt: 'bg-cobalt',
};
export const accentCycle: Accent[] = ['electric', 'cyan', 'sky', 'cobalt', 'periwinkle', 'ice'];
