export const colors = {
  background: '#F6F6F8',
  surface: '#FFFFFF',
  ink: '#15151A',
  inkSoft: '#3A3A44',
  muted: '#5E5E6A',
  border: '#E2E2E8',
  borderStrong: '#D4D4DC',
  subtle: '#F0F0F4',
  yes: '#B8F04A',
  no: '#FF7A6B',
  accent: '#5B3FD0',
  accentInk: '#4A30B8',
  accentSoft: '#EDE8FD',
  accentDashed: '#B9A8F5',
  accentWash: '#F4F1FE',
  warningSoft: '#FFF1D6',
  warningInk: '#7A4B00',
  error: '#E0533F',
  errorInk: '#A33222',
  danger: '#B42318',
  white: '#FFFFFF',
} as const;

export const fonts = {
  display: 'SpaceGrotesk_700Bold',
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

export const radius = { sm: 12, md: 18, lg: 20, xl: 24, xxl: 28, pill: 999 } as const;

/** Minimum touch target required by Android accessibility guidelines. */
export const TOUCH = 44;
