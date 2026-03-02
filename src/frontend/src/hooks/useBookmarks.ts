import { useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";

export function useBookmarks() {
  const [bookmarkedList, setBookmarkedList] = useLocalStorage<string[]>(
    "bookmarkedCourses",
    [],
  );

  const bookmarked = useMemo(() => new Set(bookmarkedList), [bookmarkedList]);

  const toggleBookmark = (courseId: string) => {
    setBookmarkedList((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId],
    );
  };

  const isBookmarked = (courseId: string) => bookmarked.has(courseId);

  return { bookmarked, toggleBookmark, isBookmarked };
}
