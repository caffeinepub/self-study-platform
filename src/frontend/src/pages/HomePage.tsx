import {
  ArrowRight,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Flame,
  Play,
  Quote,
} from "lucide-react";
import type { NavigateFn } from "../App";
import { CourseCard } from "../components/CourseCard";
import { courses } from "../data/courses";
import { getDailyQuote } from "../data/quotes";

interface HomePageProps {
  navigate: NavigateFn;
  completedLessons: Set<string>;
  streak: number;
  bookmarked: Set<string>;
  onToggleBookmark: (courseId: string) => void;
  recentCourseId?: string | null;
}

export function HomePage({
  navigate,
  completedLessons,
  streak,
  bookmarked,
  onToggleBookmark,
  recentCourseId,
}: HomePageProps) {
  const quote = getDailyQuote();
  const recentCourse = recentCourseId
    ? courses.find((c) => c.id === recentCourseId)
    : null;
  const featuredCourses = courses.slice(0, 4);
  const totalCompleted = completedLessons.size;
  const totalLessons = courses.reduce((sum, c) => sum + c.lessons.length, 0);

  const getCompletedCount = (courseId: string) =>
    courses
      .find((c) => c.id === courseId)
      ?.lessons.filter((l) => completedLessons.has(l.id)).length ?? 0;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/90 to-primary/70 p-6 md:p-8 text-primary-foreground shadow-lg">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-2 right-6 text-[8rem] font-display font-black select-none">
            ✦
          </div>
        </div>
        <div className="relative">
          <p className="text-primary-foreground/70 text-sm font-medium mb-1 uppercase tracking-widest">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
            Welcome back, Learner!
          </h1>
          <p className="text-primary-foreground/80 text-base max-w-lg">
            Every lesson you complete brings you closer to mastery. Keep the
            momentum going.
          </p>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-4 text-center space-y-1 shadow-card">
          <div className="flex items-center justify-center gap-1.5 text-amber-500">
            <Flame className="h-5 w-5" />
            <span className="text-2xl font-display font-bold text-foreground">
              {streak}
            </span>
          </div>
          <p className="text-xs text-muted-foreground font-medium">
            Day Streak
          </p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 text-center space-y-1 shadow-card">
          <div className="flex items-center justify-center gap-1.5">
            <CheckCircle2 className="h-5 w-5 text-green-500" />
            <span className="text-2xl font-display font-bold text-foreground">
              {totalCompleted}
            </span>
          </div>
          <p className="text-xs text-muted-foreground font-medium">
            Lessons Done
          </p>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 text-center space-y-1 shadow-card">
          <div className="flex items-center justify-center gap-1.5">
            <Bookmark className="h-5 w-5 text-purple-500" />
            <span className="text-2xl font-display font-bold text-foreground">
              {bookmarked.size}
            </span>
          </div>
          <p className="text-xs text-muted-foreground font-medium">Saved</p>
        </div>
      </section>

      {/* Continue Learning */}
      {recentCourse && (
        <section>
          <h2 className="font-display text-xl font-semibold text-foreground mb-3 flex items-center gap-2">
            <Play className="h-5 w-5 text-primary" />
            Continue Learning
          </h2>
          <button
            type="button"
            className="w-full bg-card border border-border rounded-xl p-5 flex items-center gap-4 cursor-pointer card-hover shadow-card text-left"
            onClick={() =>
              navigate("course-detail", { courseId: recentCourse.id })
            }
          >
            <div
              className={`w-14 h-14 rounded-lg ${recentCourse.thumbnailColor} flex items-center justify-center flex-shrink-0`}
            >
              <BookOpen className="h-7 w-7 text-white/80" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground text-sm">
                {recentCourse.title}
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {getCompletedCount(recentCourse.id)}/
                {recentCourse.lessons.length} lessons complete
              </p>
              <div className="h-1.5 bg-muted rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full progress-bar-fill"
                  style={{
                    width: `${Math.round((getCompletedCount(recentCourse.id) / recentCourse.lessons.length) * 100)}%`,
                  }}
                />
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground flex-shrink-0" />
          </button>
        </section>
      )}

      {/* Daily Quote */}
      <section className="bg-accent/30 border border-accent rounded-xl p-5">
        <div className="flex gap-3">
          <Quote className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-foreground italic leading-relaxed">
              "{quote.quote}"
            </p>
            <p className="text-xs text-muted-foreground mt-2 font-medium">
              — {quote.author}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-semibold text-foreground">
            Featured Courses
          </h2>
          <button
            type="button"
            onClick={() => navigate("courses")}
            className="text-sm text-primary hover:text-primary/80 font-medium flex items-center gap-1 transition-colors"
          >
            View all
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {featuredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              completedCount={getCompletedCount(course.id)}
              isBookmarked={bookmarked.has(course.id)}
              onToggleBookmark={onToggleBookmark}
              onClick={() => navigate("course-detail", { courseId: course.id })}
            />
          ))}
        </div>
      </section>

      {/* Learning progress summary */}
      <section className="bg-card border border-border rounded-xl p-5 shadow-card">
        <h2 className="font-display text-base font-semibold text-foreground mb-3">
          Overall Progress
        </h2>
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-muted-foreground">Lessons completed</span>
          <span className="font-semibold text-foreground">
            {totalCompleted} / {totalLessons}
          </span>
        </div>
        <div className="h-2.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full progress-bar-fill"
            style={{
              width: `${totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0}%`,
            }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          {Math.round((totalCompleted / totalLessons) * 100)}% of the total
          curriculum complete
        </p>
      </section>
    </div>
  );
}
