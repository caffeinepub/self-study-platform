import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  Clock,
  Play,
} from "lucide-react";
import type { NavigateFn } from "../App";
import { SubjectIcon } from "../components/SubjectIcon";
import { getCourseById } from "../data/courses";
import {
  SUBJECT_BG_COLORS,
  SUBJECT_BORDER_COLORS,
  SUBJECT_PROGRESS_COLORS,
  SUBJECT_TEXT_COLORS,
} from "../data/courses";

interface CourseDetailPageProps {
  courseId: string;
  navigate: NavigateFn;
  completedLessons: Set<string>;
  isBookmarked: boolean;
  onToggleBookmark: (courseId: string) => void;
}

const DIFFICULTY_COLORS: Record<string, string> = {
  Beginner:
    "bg-green-100 text-green-700 border-green-200 dark:bg-green-950/40 dark:text-green-400 dark:border-green-800",
  Intermediate:
    "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800",
  Advanced:
    "bg-red-100 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-800",
};

export function CourseDetailPage({
  courseId,
  navigate,
  completedLessons,
  isBookmarked,
  onToggleBookmark,
}: CourseDetailPageProps) {
  const course = getCourseById(courseId);

  if (!course) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Course not found.</p>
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

  const completedCount = course.lessons.filter((l) =>
    completedLessons.has(l.id),
  ).length;
  const progressPct = Math.round(
    (completedCount / course.lessons.length) * 100,
  );
  const nextLesson = course.lessons.find((l) => !completedLessons.has(l.id));
  const isAllDone = completedCount === course.lessons.length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Back button */}
      <button
        type="button"
        onClick={() => navigate("courses")}
        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Courses
      </button>

      {/* Header */}
      <div className="rounded-2xl overflow-hidden border border-border shadow-card">
        <div
          className={`relative h-40 md:h-48 flex items-center justify-center ${course.thumbnailColor}`}
        >
          <div className="absolute inset-0 text-white/10 flex items-center justify-center">
            <SubjectIcon subject={course.subject} className="h-32 w-32" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40" />
          <div className="relative z-10 text-white text-center px-4">
            <h1 className="font-display text-2xl md:text-3xl font-bold drop-shadow">
              {course.title}
            </h1>
          </div>
        </div>

        <div className="bg-card p-5 space-y-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${SUBJECT_TEXT_COLORS[course.subject]} ${SUBJECT_BG_COLORS[course.subject]} ${SUBJECT_BORDER_COLORS[course.subject]}`}
            >
              <SubjectIcon subject={course.subject} className="h-3.5 w-3.5" />
              {course.subject}
            </span>
            <Badge
              variant="outline"
              className={`text-xs border ${DIFFICULTY_COLORS[course.difficulty]}`}
            >
              {course.difficulty}
            </Badge>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              {course.estimatedTime}
            </span>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <BookOpen className="h-3.5 w-3.5" />
              {course.lessons.length} lessons
            </span>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {course.description}
          </p>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span
                className={`font-semibold ${isAllDone ? "text-green-600 dark:text-green-400" : "text-foreground"}`}
              >
                {completedCount} / {course.lessons.length} lessons
                {isAllDone && " ✓"}
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full progress-bar-fill ${SUBJECT_PROGRESS_COLORS[course.subject]}`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-1">
            {nextLesson && (
              <Button
                onClick={() =>
                  navigate("lesson", {
                    lessonId: nextLesson.id,
                    courseId: course.id,
                  })
                }
                className="flex items-center gap-2"
              >
                <Play className="h-4 w-4" />
                {completedCount === 0 ? "Start Learning" : "Continue"}
              </Button>
            )}
            {isAllDone && (
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400 font-medium text-sm">
                <CheckCircle2 className="h-5 w-5" />
                Course Complete!
              </div>
            )}
            <Button
              variant="outline"
              size="icon"
              onClick={() => onToggleBookmark(course.id)}
              aria-label={isBookmarked ? "Remove bookmark" : "Bookmark course"}
            >
              {isBookmarked ? (
                <BookmarkCheck className="h-4 w-4 text-primary" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Lessons List */}
      <section>
        <h2 className="font-display text-lg font-semibold text-foreground mb-3">
          Lessons
        </h2>
        <div className="space-y-2">
          {course.lessons.map((lesson, index) => {
            const done = completedLessons.has(lesson.id);
            return (
              <button
                type="button"
                key={lesson.id}
                className={`w-full text-left p-4 rounded-xl border transition-all group ${
                  done
                    ? "bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-800"
                    : "bg-card border-border hover:border-primary/40 hover:bg-accent/30"
                }`}
                onClick={() =>
                  navigate("lesson", {
                    lessonId: lesson.id,
                    courseId: course.id,
                  })
                }
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                    ) : (
                      <div className="h-5 w-5 rounded-full border-2 border-muted-foreground/40 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-muted-foreground">
                          {index + 1}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-medium leading-tight ${done ? "text-foreground/70" : "text-foreground group-hover:text-primary transition-colors"}`}
                    >
                      {lesson.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      ~{lesson.estimatedMinutes} min
                      {lesson.videoUrl && " · Video"}
                    </p>
                  </div>
                  {!done && (
                    <Circle className="h-4 w-4 text-muted-foreground/30 flex-shrink-0 group-hover:text-primary/40 transition-colors" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
