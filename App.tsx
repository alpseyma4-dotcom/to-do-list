import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import {
  useFonts,
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
} from '@expo-google-fonts/nunito';
import { typography, fonts } from './src/theme/typography';
import { spacing } from './src/theme/layout';
import { colors } from './src/theme/colors';
import { useTodos } from './src/hooks/useTodos';
import { TodoInput } from './src/components/TodoInput';
import { FilterTabs } from './src/components/FilterTabs';
import { TodoItem } from './src/components/TodoItem';
import { BottomNav, NavTab } from './src/components/BottomNav';
import { PomodoroTimer } from './src/components/PomodoroTimer';
import { HabitTracker } from './src/components/HabitTracker';
import { CalendarPlanner } from './src/components/CalendarPlanner';
import { StatsView } from './src/components/StatsView';
import { NotesView } from './src/components/NotesView';
import { GlassBackground } from './src/components/GlassBackground';

export default function App() {
  const [fontsLoaded] = useFonts({
    Nunito_400Regular,
    Nunito_600SemiBold,
    Nunito_700Bold,
  });
  const [activeTab, setActiveTab] = useState<NavTab>('tasks');
  const {
    todos,
    totalCount,
    activeCount,
    completedCount,
    filter,
    setFilter,
    loading,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  } = useTodos();

  if (!fontsLoaded) {
    return (
      <GlassBackground>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.lavender} />
        </View>
      </GlassBackground>
    );
  }

  return (
    <GlassBackground>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {activeTab === 'tasks' ? (
          <>
            <View style={styles.header}>
              <Text style={styles.title}>Yapılacaklar</Text>
              <View style={styles.headerMeta}>
                <Text style={styles.subtitle}>{activeCount} aktif görev</Text>
                {completedCount > 0 && (
                  <TouchableOpacity onPress={clearCompleted}>
                    <Text style={styles.clearText}>Tamamlananları Temizle</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            <TodoInput onAdd={addTodo} />
            <FilterTabs filter={filter} onChange={setFilter} />

            {loading ? (
              <View style={styles.center}>
                <ActivityIndicator size="large" color="#4F46E5" />
              </View>
            ) : (
              <FlatList
                data={todos}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <TodoItem
                    todo={item}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                  />
                )}
                contentContainerStyle={
                  todos.length === 0 ? styles.emptyList : styles.listContent
                }
                ListEmptyComponent={
                  <View style={styles.center}>
                    <Text style={styles.emptyText}>
                      {filter === 'all'
                        ? 'Henüz görev eklenmedi.'
                        : filter === 'active'
                          ? 'Aktif görev bulunmuyor.'
                          : 'Tamamlanan görev bulunmuyor.'}
                    </Text>
                  </View>
                }
                keyboardShouldPersistTaps="handled"
              />
            )}
          </>
        ) : activeTab === 'habits' ? (
          <HabitTracker />
        ) : activeTab === 'planner' ? (
          <CalendarPlanner />
        ) : activeTab === 'notes' ? (
          <NotesView />
        ) : activeTab === 'pomodoro' ? (
          <PomodoroTimer />
        ) : (
          <StatsView
            totalTodos={totalCount}
            activeTodos={activeCount}
            completedTodos={completedCount}
          />
        )}
      </KeyboardAvoidingView>
      <BottomNav activeTab={activeTab} onChange={setActiveTab} />
      </SafeAreaView>
    </GlassBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: Platform.OS === 'android' ? 40 : spacing.md,
  },
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.pageTitle,
    marginBottom: 6,
  },
  headerMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subtitle: {
    ...typography.caption,
  },
  clearText: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.danger,
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    ...typography.body,
    color: '#94A3B8',
    textAlign: 'center',
  },
  statsContainer: {
    flex: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: '#6B7280',
  },
});
