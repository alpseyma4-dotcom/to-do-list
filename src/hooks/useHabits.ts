import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Habit } from '../types/habit';

const STORAGE_KEY = '@deneme_habits_v1';

export function getTodayKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Manages daily habits and persists them to AsyncStorage.
 */
export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw && isMounted) {
          const parsed: Habit[] = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setHabits(parsed);
          }
        }
      } catch (err) {
        console.warn('Failed to load habits from storage:', err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  const persistHabits = useCallback(async (nextHabits: Habit[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextHabits));
    } catch (err) {
      console.warn('Failed to save habits to storage:', err);
    }
  }, []);

  const addHabit = useCallback(
    (title: string) => {
      const trimmed = title.trim();
      if (!trimmed) return;

      const newHabit: Habit = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        title: trimmed,
        completedDates: [],
        createdAt: Date.now(),
      };

      setHabits((prev) => {
        const next = [newHabit, ...prev];
        persistHabits(next);
        return next;
      });
    },
    [persistHabits]
  );

  const toggleHabitToday = useCallback(
    (id: string) => {
      const today = getTodayKey();
      setHabits((prev) => {
        const next = prev.map((habit) => {
          if (habit.id !== id) return habit;
          const exists = habit.completedDates.includes(today);
          const completedDates = exists
            ? habit.completedDates.filter((d) => d !== today)
            : [...habit.completedDates, today];
          return { ...habit, completedDates };
        });
        persistHabits(next);
        return next;
      });
    },
    [persistHabits]
  );

  const deleteHabit = useCallback(
    (id: string) => {
      setHabits((prev) => {
        const next = prev.filter((habit) => habit.id !== id);
        persistHabits(next);
        return next;
      });
    },
    [persistHabits]
  );

  return {
    habits,
    loading,
    addHabit,
    toggleHabitToday,
    deleteHabit,
  };
}
