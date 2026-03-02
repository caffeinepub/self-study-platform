import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Circle,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { NavigateFn } from "../App";
import { getCourseById, getLessonById } from "../data/courses";

interface LessonPageProps {
  lessonId: string;
  courseId: string;
  navigate: NavigateFn;
  isComplete: (lessonId: string) => boolean;
  markComplete: (lessonId: string) => void;
  getNoteForLesson: (lessonId: string) => string;
  saveNoteForLesson: (lessonId: string, text: string) => void;
  onCourseAccess: (courseId: string) => void;
}

export function LessonPage({
  lessonId,
  courseId,
  navigate,
  isComplete,
  markComplete,
  getNoteForLesson,
  saveNoteForLesson,
  onCourseAccess,
}: LessonPageProps) {
  const lessonData = getLessonById(lessonId);
  const course = getCourseById(courseId);
  const [noteText, setNoteText] = useState("");

  useEffect(() => {
    if (lessonId) {
      setNoteText(getNoteForLesson(lessonId));
    }
  }, [lessonId, getNoteForLesson]);

  useEffect(() => {
    if (course) {
      onCourseAccess(course.id);
    }
  }, [course, onCourseAccess]);

  if (!lessonData || !course) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Lesson not found.</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => navigate("courses")}
        >
          Back to Courses
        </Button>
      </div>
    );
  }

  const { lesson } = lessonData;
  const done = isComplete(lessonId);

  const currentIndex = course.lessons.findIndex((l) => l.id === lessonId);
  const prevLesson = currentIndex > 0 ? course.lessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex < course.lessons.length - 1
      ? course.lessons[currentIndex + 1]
      : null;

  const handleMarkComplete = () => {
    if (!done) {
      markComplete(lessonId);
    }
  };

  const handleNoteBlur = () => {
    saveNoteForLesson(lessonId, noteText);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <button
          type="button"
          onClick={() => navigate("courses")}
          className="hover:text-foreground transition-colors"
        >
          Courses
        </button>
        <ChevronRight className="h-3.5 w-3.5" />
        <button
          type="button"
          onClick={() => navigate("course-detail", { courseId: course.id })}
          className="hover:text-foreground transition-colors truncate max-w-[150px] sm:max-w-none"
        >
          {course.title}
        </button>
        <ChevronRight className="h-3.5 w-3.5 flex-shrink-0" />
        <span className="text-foreground font-medium truncate">
          {lesson.title}
        </span>
      </nav>

      {/* Lesson header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
            Lesson {currentIndex + 1} of {course.lessons.length}
          </span>
          {done && (
            <span className="text-xs text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30 px-2 py-0.5 rounded-full flex items-center gap-1 border border-green-200 dark:border-green-800">
              <CheckCircle2 className="h-3 w-3" />
              Completed
            </span>
          )}
        </div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
          {lesson.title}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          ~{lesson.estimatedMinutes} min read
        </p>
      </div>

      {/* Video Embed */}
      {lesson.videoUrl && (
        <div className="rounded-xl overflow-hidden border border-border bg-black aspect-video shadow-card">
          <iframe
            src={lesson.videoUrl}
            title={`Video for ${lesson.title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      )}

      {/* Lesson Content */}
      <article className="bg-card border border-border rounded-xl p-6 shadow-card">
        <div className="lesson-content prose prose-sm max-w-none dark:prose-invert">
          {lesson.content.split("\n\n").map((para) => (
            <p
              key={para.slice(0, 40)}
              className="mb-4 leading-relaxed text-foreground/90 text-base"
            >
              {para}
            </p>
          ))}
        </div>
      </article>

      {/* Mark Complete */}
      <div className="flex items-center gap-3">
        <Button
          onClick={handleMarkComplete}
          disabled={done}
          className={`flex items-center gap-2 transition-all ${
            done
              ? "bg-green-600 hover:bg-green-600 text-white cursor-default"
              : ""
          }`}
        >
          {done ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Completed
            </>
          ) : (
            <>
              <Circle className="h-4 w-4" />
              Mark as Complete
            </>
          )}
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <Button
          variant="outline"
          onClick={() =>
            prevLesson &&
            navigate("lesson", { lessonId: prevLesson.id, courseId: course.id })
          }
          disabled={!prevLesson}
          className="flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Previous</span>
        </Button>

        <button
          type="button"
          onClick={() => navigate("course-detail", { courseId: course.id })}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Course overview
        </button>

        <Button
          variant="outline"
          onClick={() =>
            nextLesson &&
            navigate("lesson", { lessonId: nextLesson.id, courseId: course.id })
          }
          disabled={!nextLesson}
          className="flex items-center gap-2"
        >
          <span className="hidden sm:inline">Next</span>
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Notes Panel */}
      <section className="bg-card border border-border rounded-xl p-5 shadow-card">
        <h3 className="font-display text-base font-semibold text-foreground mb-3 flex items-center gap-2">
          📝 My Notes
          <span className="text-xs font-normal text-muted-foreground">
            (auto-saves on blur)
          </span>
        </h3>
        <Textarea
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          onBlur={handleNoteBlur}
          placeholder={`Jot down key points from "${lesson.title}"...`}
          className="min-h-28 text-sm resize-none bg-background"
        />
      </section>
    </div>
  );
}
