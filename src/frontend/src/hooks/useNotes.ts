import { useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";

export function useNotes() {
  const [notesMap, setNotesMap] = useLocalStorage<Record<string, string>>(
    "lessonNotes",
    {},
  );

  const getNoteForLesson = useCallback(
    (lessonId: string): string => {
      return notesMap[lessonId] ?? "";
    },
    [notesMap],
  );

  const saveNoteForLesson = useCallback(
    (lessonId: string, text: string) => {
      setNotesMap((prev) => {
        if (!text.trim()) {
          // Remove empty notes
          const next = { ...prev };
          delete next[lessonId];
          return next;
        }
        return { ...prev, [lessonId]: text };
      });
    },
    [setNotesMap],
  );

  const getAllNotes = useCallback((): Array<{
    lessonId: string;
    text: string;
  }> => {
    return Object.entries(notesMap).map(([lessonId, text]) => ({
      lessonId,
      text,
    }));
  }, [notesMap]);

  return { getNoteForLesson, saveNoteForLesson, getAllNotes, notesMap };
}
