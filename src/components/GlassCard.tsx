import React from 'react';
import { View, ViewStyle, StyleSheet, Platform } from 'react-native';
import { colors } from '../theme/colors';
import { radius } from '../theme/layout';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  strong?: boolean;
}

export function GlassCard({ children, style, strong = false }: GlassCardProps) {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: strong ? colors.surfaceStrong : colors.surface },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    shadowColor: colors.lavender,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 3,
    ...(Platform.OS === 'web'
      ? ({ backdropFilter: 'blur(18px)' } as unknown as ViewStyle)
      : {}),
  },
});
