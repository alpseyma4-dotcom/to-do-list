import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useHabits, getTodayKey } from '../hooks/useHabits';
import { usePlanner } from '../hooks/usePlanner';

interface StatsViewProps {
  totalTodos: number;
  activeTodos: number;
  completedTodos: number;
}

function ProgressBar({ percent, color }: { percent: number; color: string }) {
  return (
    <View style={styles.progressTrack}>
      <View
        style={[
          styles.progressFill,
          { width: `${Math.min(100, Math.max(0, percent))}%`, backgroundColor: color },
        ]}
      />
    </View>
  );
}

export function StatsView({
  totalTodos,
  activeTodos,
  completedTodos,
}: StatsViewProps) {
  const { habits } = useHabits();
  const { items: plannerItems } = usePlanner();
  const today = getTodayKey();

  const todoPercent =
    totalTodos > 0 ? Math.round((completedTodos / totalTodos) * 100) : 0;

  const habitsDoneToday = habits.filter((h) =>
    h.completedDates.includes(today)
  ).length;
  const habitPercent =
    habits.length > 0 ? Math.round((habitsDoneToday / habits.length) * 100) : 0;
  const totalHabitCheckIns = habits.reduce(
    (sum, h) => sum + h.completedDates.length,
    0
  );

  const todayPlans = plannerItems.filter((p) => p.date === today);
  const todayPlansDone = todayPlans.filter((p) => p.completed).length;
  const planPercent =
    todayPlans.length > 0
      ? Math.round((todayPlansDone / todayPlans.length) * 100)
      : 0;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>İstatistikler & İlerleme</Text>

      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Görev İlerlemesi</Text>
          <Text style={styles.percentText}>%{todoPercent}</Text>
        </View>
        <ProgressBar percent={todoPercent} color="#4F46E5" />
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{totalTodos}</Text>
            <Text style={styles.statLabel}>Toplam</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: '#4F46E5' }]}>
              {activeTodos}
            </Text>
            <Text style={styles.statLabel}>Aktif</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: '#10B981' }]}>
              {completedTodos}
            </Text>
            <Text style={styles.statLabel}>Tamamlanan</Text>
          </View>
        </View>
      </View>

      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Bugünkü Alışkanlıklar</Text>
          <Text style={styles.percentText}>%{habitPercent}</Text>
        </View>
        <ProgressBar percent={habitPercent} color="#10B981" />
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{habits.length}</Text>
            <Text style={styles.statLabel}>Alışkanlık</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: '#10B981' }]}>
              {habitsDoneToday}
            </Text>
            <Text style={styles.statLabel}>Bugün</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: '#F59E0B' }]}>
              {totalHabitCheckIns}
            </Text>
            <Text style={styles.statLabel}>Toplam Gün</Text>
          </View>
        </View>
      </View>

      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Bugünkü Plan</Text>
          <Text style={styles.percentText}>%{planPercent}</Text>
        </View>
        <ProgressBar percent={planPercent} color="#0EA5E9" />
        <View style={styles.statsGrid}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{todayPlans.length}</Text>
            <Text style={styles.statLabel}>Bugün</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: '#0EA5E9' }]}>
              {todayPlansDone}
            </Text>
            <Text style={styles.statLabel}>Tamamlanan</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{plannerItems.length}</Text>
            <Text style={styles.statLabel}>Tüm Planlar</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  percentText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#374151',
  },
  progressTrack: {
    height: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 999,
    overflow: 'hidden',
    marginBottom: 14,
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
  },
});
