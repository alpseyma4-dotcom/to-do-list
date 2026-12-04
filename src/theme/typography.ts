import { TextStyle } from 'react-native';

export const fonts = {
  regular: 'Nunito_400Regular',
  semiBold: 'Nunito_600SemiBold',
  bold: 'Nunito_700Bold',
} as const;

export const typography: Record<
  'pageTitle' | 'sectionTitle' | 'cardTitle' | 'body' | 'caption' | 'tabLabel',
  TextStyle
> = {
  pageTitle: {
    fontFamily: fonts.bold,
    fontSize: 28,
    letterSpacing: -0.6,
    lineHeight: 34,
    color: '#0F172A',
  },
  sectionTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    letterSpacing: -0.2,
    lineHeight: 22,
    color: '#1E293B',
  },
  cardTitle: {
    fontFamily: fonts.regular,
    fontSize: 16,
    letterSpacing: -0.1,
    lineHeight: 22,
    color: '#0F172A',
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 22,
    color: '#334155',
  },
  caption: {
    fontFamily: fonts.regular,
    fontSize: 13,
    letterSpacing: 0.1,
    lineHeight: 18,
    color: '#64748B',
  },
  tabLabel: {
    fontFamily: fonts.semiBold,
    fontSize: 11,
    letterSpacing: 0.2,
    lineHeight: 14,
  },
};
