import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { typography } from '../theme/typography';
import { useHabits, getTodayKey } from '../hooks/useHabits';

export function HabitTracker() {
  const [text, setText] = useState('');
  const { habits, loading, addHabit, toggleHabitToday, deleteHabit } =
    useHabits();
  const today = getTodayKey();

  const handleAdd = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    addHabit(trimmed);
    setText('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Alışkanlıklar</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Yeni alışkanlık ekle..."
          placeholderTextColor="#9CA3AF"
          value={text}
          onChangeText={setText}
          onSubmitEditing={handleAdd}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={[styles.addBtn, !text.trim() && styles.addBtnDisabled]}
          onPress={handleAdd}
          disabled={!text.trim()}
          accessibilityLabel="Alışkanlık ekle"
        >
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#4F46E5" />
        </View>
      ) : (
        <FlatList
          data={habits}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const doneToday = item.completedDates.includes(today);
            return (
              <View style={styles.card}>
                <TouchableOpacity
                  style={styles.cardContent}
                  onPress={() => toggleHabitToday(item.id)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: doneToday }}
                >
                  <Ionicons
                    name={doneToday ? 'checkmark-circle' : 'ellipse-outline'}
                    size={24}
                    color={doneToday ? '#10B981' : '#9CA3AF'}
                  />
                  <View style={styles.cardTextGroup}>
                    <Text
                      style={[
                        styles.habitTitle,
                        doneToday && styles.habitTitleDone,
                      ]}
                    >
                      {item.title}
                    </Text>
                    <Text style={styles.streakText}>
                      Toplam: {item.completedDates.length} gün
                    </Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => deleteHabit(item.id)}
                  accessibilityLabel="Alışkanlığı sil"
                >
                  <Ionicons name="trash-outline" size={20} color="#EF4444" />
                </TouchableOpacity>
              </View>
            );
          }}
          contentContainerStyle={
            habits.length === 0 ? styles.emptyList : styles.listContent
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyText}>
                Henüz alışkanlık eklenmedi.
              </Text>
            </View>
          }
          keyboardShouldPersistTaps="handled"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    ...typography.pageTitle,
    marginBottom: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    height: 48,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#111827',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  addBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnDisabled: {
    backgroundColor: '#A5B4FC',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  cardContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardTextGroup: {
    flex: 1,
  },
  habitTitle: {
    ...typography.cardTitle,
  },
  habitTitleDone: {
    color: '#10B981',
  },
  streakText: {
    ...typography.caption,
    fontSize: 12,
    marginTop: 2,
  },
  deleteBtn: {
    padding: 6,
    marginLeft: 8,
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
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
