import { Toaster } from "@/components/ui/sonner";
import { useCallback, useState } from "react";
import { AppLayout } from "./components/AppLayout";
import type { Subject } from "./data/courses";
import { useBookmarks } from "./hooks/useBookmarks";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useNotes } from "./hooks/useNotes";
import { useProgress } from "./hooks/useProgress";
import { CourseDetailPage } from "./pages/CourseDetailPage";
import { CoursesPage } from "./pages/CoursesPage";
import { HomePage } from "./pages/HomePage";
import { LessonPage } from "./pages/LessonPage";
import { NotesPage } from "./pages/NotesPage";
import { ProgressPage } from "./pages/ProgressPage";

export type Page =
  | "home"
  | "courses"
  | "course-detail"
  | "lesson"
  | "progress"
  | "notes";

interface PageState {
  page: Page;
  courseId?: string;
  lessonId?: string;
  subject?: Subject;
}

export type NavigateFn = (
  page: Page,
  params?: { courseId?: string; lessonId?: string; subject?: Subject },
) => void;

export default function App() {
  const [pageState, setPageState] = useState<PageState>({ page: "home" });
  const [recentCourseId, setRecentCourseId] = useLocalStorage<string | null>(
    "recentCourseId",
    null,
  );

  const { completedLessons, markComplete, isComplete, streak, lastStudied } =
    useProgress();
  const { bookmarked, toggleBookmark, isBookmarked } = useBookmarks();
  const { getNoteForLesson, saveNoteForLesson, getAllNotes, notesMap } =
    useNotes();

  const navigate: NavigateFn = useCallback((page, params) => {
    setPageState({ page, ...params });
  }, []);

  const handleCourseAccess = useCallback(
    (courseId: string) => {
      setRecentCourseId(courseId);
    },
    [setRecentCourseId],
  );

  const notesCount = Object.keys(notesMap).length;

  const renderPage = () => {
    switch (pageState.page) {
      case "home":
        return (
          <HomePage
            navigate={navigate}
            completedLessons={completedLessons}
            streak={streak}
            bookmarked={bookmarked}
            onToggleBookmark={toggleBookmark}
            recentCourseId={recentCourseId}
          />
        );

      case "courses":
        return (
          <CoursesPage
            navigate={navigate}
            completedLessons={completedLessons}
            bookmarked={bookmarked}
            onToggleBookmark={toggleBookmark}
            initialSubject={pageState.subject ?? null}
          />
        );

      case "course-detail":
        return pageState.courseId ? (
          <CourseDetailPage
            courseId={pageState.courseId}
            navigate={navigate}
            completedLessons={completedLessons}
            isBookmarked={isBookmarked(pageState.courseId)}
            onToggleBookmark={toggleBookmark}
          />
        ) : (
          <CoursesPage
            navigate={navigate}
            completedLessons={completedLessons}
            bookmarked={bookmarked}
            onToggleBookmark={toggleBookmark}
          />
        );

      case "lesson":
        return pageState.lessonId && pageState.courseId ? (
          <LessonPage
            lessonId={pageState.lessonId}
            courseId={pageState.courseId}
            navigate={navigate}
            isComplete={isComplete}
            markComplete={markComplete}
            getNoteForLesson={getNoteForLesson}
            saveNoteForLesson={saveNoteForLesson}
            onCourseAccess={handleCourseAccess}
          />
        ) : (
          <CoursesPage
            navigate={navigate}
            completedLessons={completedLessons}
            bookmarked={bookmarked}
            onToggleBookmark={toggleBookmark}
          />
        );

      case "progress":
        return (
          <ProgressPage
            completedLessons={completedLessons}
            streak={streak}
            lastStudied={lastStudied}
          />
        );

      case "notes":
        return (
          <NotesPage
            navigate={navigate}
            getAllNotes={getAllNotes}
            saveNoteForLesson={saveNoteForLesson}
          />
        );

      default:
        return (
          <HomePage
            navigate={navigate}
            completedLessons={completedLessons}
            streak={streak}
            bookmarked={bookmarked}
            onToggleBookmark={toggleBookmark}
            recentCourseId={recentCourseId}
          />
        );
    }
  };

  return (
    <>
      <Toaster position="top-right" />
      <AppLayout
        currentPage={pageState.page}
        navigate={navigate}
        notesCount={notesCount}
      >
        {renderPage()}
      </AppLayout>
    </>
  );
}
