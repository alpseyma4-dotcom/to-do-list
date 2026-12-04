import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PlannerItem } from '../types/planner';

const STORAGE_KEY = '@deneme_planner_v1';

/**
 * Manages calendar planner items and persists them to AsyncStorage.
 */
export function usePlanner() {
  const [items, setItems] = useState<PlannerItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw && isMounted) {
          const parsed: PlannerItem[] = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setItems(parsed);
          }
        }
      } catch (err) {
        console.warn('Failed to load planner items:', err);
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

  const persist = useCallback(async (nextItems: PlannerItem[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextItems));
    } catch (err) {
      console.warn('Failed to save planner items:', err);
    }
  }, []);

  const addItem = useCallback(
    (date: string, title: string, time?: string) => {
      const trimmed = title.trim();
      if (!trimmed) return;

      const newItem: PlannerItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        date,
        time: time?.trim() || undefined,
        title: trimmed,
        completed: false,
        createdAt: Date.now(),
      };

      setItems((prev) => {
        const next = [newItem, ...prev];
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const toggleItem = useCallback(
    (id: string) => {
      setItems((prev) => {
        const next = prev.map((item) =>
          item.id === id ? { ...item, completed: !item.completed } : item
        );
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const deleteItem = useCallback(
    (id: string) => {
      setItems((prev) => {
        const next = prev.filter((item) => item.id !== id);
        persist(next);
        return next;
      });
    },
    [persist]
  );

  return {
    items,
    loading,
    addItem,
    toggleItem,
    deleteItem,
  };
}
