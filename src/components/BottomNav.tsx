import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { typography } from '../theme/typography';
import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/layout';

export type NavTab = 'tasks' | 'habits' | 'planner' | 'notes' | 'pomodoro' | 'stats';

interface BottomNavProps {
  activeTab: NavTab;
  onChange: (tab: NavTab) => void;
}

const ITEMS: {
  key: NavTab;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    key: 'tasks',
    label: 'Görevler',
    icon: 'checkbox-outline',
    activeIcon: 'checkbox',
  },
  {
    key: 'habits',
    label: 'Alışkanlıklar',
    icon: 'repeat-outline',
    activeIcon: 'repeat',
  },
  {
    key: 'planner',
    label: 'Takvim',
    icon: 'calendar-outline',
    activeIcon: 'calendar',
  },
  {
    key: 'notes',
    label: 'Notlar',
    icon: 'document-text-outline',
    activeIcon: 'document-text',
  },
  {
    key: 'pomodoro',
    label: 'Pomodoro',
    icon: 'timer-outline',
    activeIcon: 'timer',
  },
  {
    key: 'stats',
    label: 'Özet',
    icon: 'pie-chart-outline',
    activeIcon: 'pie-chart',
  },
];

export function BottomNav({ activeTab, onChange }: BottomNavProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {ITEMS.map((item) => {
          const isActive = activeTab === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              style={[styles.tab, isActive && styles.activeTab]}
              onPress={() => onChange(item.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
            >
              <Ionicons
                name={isActive ? item.activeIcon : item.icon}
                size={20}
                color={isActive ? colors.lavender : colors.textSecondary}
              />
              <Text
                style={[styles.label, isActive && styles.activeLabel]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: spacing.md,
    paddingBottom: Platform.OS === 'android' ? 32 : 20,
    paddingTop: 6,
    backgroundColor: 'transparent',
  },
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceStrong,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    paddingVertical: 8,
    paddingHorizontal: 6,
    shadowColor: colors.lavender,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    borderRadius: radius.lg,
    gap: 3,
  },
  activeTab: {
    backgroundColor: colors.lilacSoft,
  },
  label: {
    ...typography.tabLabel,
    fontSize: 10,
    color: colors.textSecondary,
  },
  activeLabel: {
    color: colors.lavender,
    fontWeight: '600',
  },
});
