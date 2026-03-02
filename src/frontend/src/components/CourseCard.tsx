import { Badge } from "@/components/ui/badge";
import { Bookmark, BookmarkCheck, ChevronRight, Clock } from "lucide-react";
import type { Course } from "../data/courses";
import {
  SUBJECT_BG_COLORS,
  SUBJECT_BORDER_COLORS,
  SUBJECT_PROGRESS_COLORS,
  SUBJECT_TEXT_COLORS,
} from "../data/courses";
import { SubjectIcon } from "./SubjectIcon";

interface CourseCardProps {
  course: Course;
  completedCount: number;
  isBookmarked: boolean;
  onToggleBookmark: (courseId: string) => void;
  onClick: () => void;
}

const DIFFICULTY_COLORS: Record<string, string> = {
  Beginner:
    "bg-green-100 text-green-700 border-green-200 dark:bg-green-950/40 dark:text-green-400 dark:border-green-800",
  Intermediate:
    "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800",
  Advanced:
    "bg-red-100 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-400 dark:border-red-800",
};

export function CourseCard({
  course,
  completedCount,
  isBookmarked,
  onToggleBookmark,
  onClick,
}: CourseCardProps) {
  const totalLessons = course.lessons.length;
  const progressPct =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <button
      type="button"
      className="group relative bg-card border border-border rounded-xl overflow-hidden cursor-pointer card-hover shadow-card w-full text-left"
      onClick={onClick}
      aria-label={`Open course: ${course.title}`}
    >
      {/* Thumbnail */}
      <div
        className={`relative h-36 flex items-center justify-center ${course.thumbnailColor}`}
      >
        <div className="text-white/20 absolute inset-0 flex items-center justify-center">
          <SubjectIcon subject={course.subject} className="h-20 w-20" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/30" />

        {/* Bookmark button */}
        <button
          type="button"
          className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/30 hover:bg-black/50 text-white transition-colors focus-visible:ring-2 focus-visible:ring-white"
          onClick={(e) => {
            e.stopPropagation();
            onToggleBookmark(course.id);
          }}
          aria-label={isBookmarked ? "Remove bookmark" : "Add bookmark"}
        >
          {isBookmarked ? (
            <BookmarkCheck className="h-4 w-4" />
          ) : (
            <Bookmark className="h-4 w-4" />
          )}
        </button>

        {/* Progress indicator overlay */}
        {progressPct > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
            <div
              className="h-full bg-white/80 progress-bar-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-semibold text-base text-card-foreground leading-tight group-hover:text-primary transition-colors line-clamp-2">
            {course.title}
          </h3>
          <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5 group-hover:translate-x-0.5 transition-transform" />
        </div>

        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span
            className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${SUBJECT_TEXT_COLORS[course.subject]} ${SUBJECT_BG_COLORS[course.subject]} ${SUBJECT_BORDER_COLORS[course.subject]}`}
          >
            <SubjectIcon subject={course.subject} className="h-3 w-3" />
            {course.subject}
          </span>
          <Badge
            variant="outline"
            className={`text-xs border ${DIFFICULTY_COLORS[course.difficulty]}`}
          >
            {course.difficulty}
          </Badge>
        </div>

        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
          <Clock className="h-3 w-3" />
          <span>{course.estimatedTime}</span>
          <span className="mx-1">·</span>
          <span>{totalLessons} lessons</span>
        </div>

        {/* Progress bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Progress</span>
            <span
              className={`font-medium ${progressPct === 100 ? "text-green-600 dark:text-green-400" : "text-foreground"}`}
            >
              {completedCount}/{totalLessons}
            </span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full progress-bar-fill ${SUBJECT_PROGRESS_COLORS[course.subject]}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </button>
  );
}
