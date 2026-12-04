import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo, FilterType } from '../types/todo';

const STORAGE_KEY = '@deneme_todos_v1';

/**
 * Manages todo items, active filter state, and persistence via AsyncStorage.
 */
export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw && isMounted) {
          const parsed: Todo[] = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setTodos(parsed);
          }
        }
      } catch (err) {
        console.warn('Failed to load todos from storage:', err);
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

  const persistTodos = useCallback(async (nextTodos: Todo[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextTodos));
    } catch (err) {
      console.warn('Failed to save todos to storage:', err);
    }
  }, []);

  const addTodo = useCallback(
    (title: string) => {
      const trimmed = title.trim();
      if (!trimmed) return;

      const newTodo: Todo = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        title: trimmed,
        completed: false,
        createdAt: Date.now(),
      };

      setTodos((prev) => {
        const next = [newTodo, ...prev];
        persistTodos(next);
        return next;
      });
    },
    [persistTodos]
  );

  const toggleTodo = useCallback(
    (id: string) => {
      setTodos((prev) => {
        const next = prev.map((item) =>
          item.id === id ? { ...item, completed: !item.completed } : item
        );
        persistTodos(next);
        return next;
      });
    },
    [persistTodos]
  );

  const deleteTodo = useCallback(
    (id: string) => {
      setTodos((prev) => {
        const next = prev.filter((item) => item.id !== id);
        persistTodos(next);
        return next;
      });
    },
    [persistTodos]
  );

  const clearCompleted = useCallback(() => {
    setTodos((prev) => {
      const next = prev.filter((item) => !item.completed);
      persistTodos(next);
      return next;
    });
  }, [persistTodos]);

  const filteredTodos = todos.filter((item) => {
    if (filter === 'active') return !item.completed;
    if (filter === 'completed') return item.completed;
    return true;
  });

  const activeCount = todos.filter((item) => !item.completed).length;
  const completedCount = todos.length - activeCount;

  return {
    todos: filteredTodos,
    totalCount: todos.length,
    activeCount,
    completedCount,
    filter,
    setFilter,
    loading,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  };
}
