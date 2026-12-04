import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Note } from '../types/note';

const STORAGE_KEY = '@deneme_notes_v1';

/**
 * Manages notes and persists them to AsyncStorage.
 */
export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw && isMounted) {
          const parsed: Note[] = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setNotes(parsed);
          }
        }
      } catch (err) {
        console.warn('Failed to load notes from storage:', err);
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

  const persistNotes = useCallback(async (nextNotes: Note[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextNotes));
    } catch (err) {
      console.warn('Failed to save notes to storage:', err);
    }
  }, []);

  const addNote = useCallback(
    (title: string, content: string) => {
      const trimmedTitle = title.trim();
      const trimmedContent = content.trim();
      if (!trimmedTitle && !trimmedContent) return;

      const newNote: Note = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        title: trimmedTitle || 'Başlıksız Not',
        content: trimmedContent,
        updatedAt: Date.now(),
      };

      setNotes((prev) => {
        const next = [newNote, ...prev];
        persistNotes(next);
        return next;
      });
    },
    [persistNotes]
  );

  const deleteNote = useCallback(
    (id: string) => {
      setNotes((prev) => {
        const next = prev.filter((note) => note.id !== id);
        persistNotes(next);
        return next;
      });
    },
    [persistNotes]
  );

  return {
    notes,
    loading,
    addNote,
    deleteNote,
  };
}
