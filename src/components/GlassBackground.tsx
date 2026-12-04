import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

interface GlassBackgroundProps {
  children: React.ReactNode;
}

/**
 * Ambient soft-aura background that gives depth to translucent glass cards.
 */
export function GlassBackground({ children }: GlassBackgroundProps) {
  return (
    <View style={styles.root}>
      <View style={[styles.orb, styles.orbTopLeft]} />
      <View style={[styles.orb, styles.orbTopRight]} />
      <View style={[styles.orb, styles.orbBottomCenter]} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
    overflow: 'hidden',
  },
  orb: {
    position: 'absolute',
    borderRadius: 999,
  },
  orbTopLeft: {
    width: 280,
    height: 280,
    top: -80,
    left: -70,
    backgroundColor: colors.orbLavender,
  },
  orbTopRight: {
    width: 260,
    height: 260,
    top: 90,
    right: -90,
    backgroundColor: colors.orbBlue,
  },
  orbBottomCenter: {
    width: 320,
    height: 320,
    bottom: -90,
    left: '15%',
    backgroundColor: colors.orbLilac,
  },
});
