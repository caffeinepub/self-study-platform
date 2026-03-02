import { CheckCircle2, Flame, Lock, Trophy } from "lucide-react";
import { SubjectIcon } from "../components/SubjectIcon";
import { courses } from "../data/courses";
import type { Subject } from "../data/courses";
import {
  SUBJECT_BG_COLORS,
  SUBJECT_BORDER_COLORS,
  SUBJECT_PROGRESS_COLORS,
  SUBJECT_TEXT_COLORS,
} from "../data/courses";

interface ProgressPageProps {
  completedLessons: Set<string>;
  streak: number;
  lastStudied: string | null;
}

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

function getBadges(completedLessons: Set<string>): Badge[] {
  const completedCount = completedLessons.size;

  const allLessons = courses.flatMap((c) =>
    c.lessons.map((l) => ({ ...l, courseId: c.id, subject: c.subject })),
  );
  const completedCourseIds = courses
    .filter((c) => c.lessons.every((l) => completedLessons.has(l.id)))
    .map((c) => c.id);
  const hasCompletedSubject = (subject: string) =>
    courses.some(
      (c) =>
        c.subject === subject &&
        c.lessons.every((l) => completedLessons.has(l.id)),
    );

  const completedLanguageLesson = allLessons.some(
    (l) => l.subject === "Languages" && completedLessons.has(l.id),
  );
  const completedProgLesson = allLessons.some(
    (l) => l.subject === "Programming" && completedLessons.has(l.id),
  );

  return [
    {
      id: "first-lesson",
      name: "First Step",
      description: "Complete your first lesson",
      icon: "🎯",
      unlocked: completedCount >= 1,
    },
    {
      id: "five-lessons",
      name: "On a Roll",
      description: "Complete 5 lessons",
      icon: "⚡",
      unlocked: completedCount >= 5,
    },
    {
      id: "ten-lessons",
      name: "Bookworm",
      description: "Complete 10 lessons",
      icon: "📚",
      unlocked: completedCount >= 10,
    },
    {
      id: "fifteen-lessons",
      name: "Knowledge Seeker",
      description: "Complete 15 lessons",
      icon: "🔭",
      unlocked: completedCount >= 15,
    },
    {
      id: "all-lessons",
      name: "Grand Scholar",
      description: "Complete all lessons",
      icon: "🏆",
      unlocked:
        completedCount >= courses.reduce((s, c) => s + c.lessons.length, 0),
    },
    {
      id: "polyglot",
      name: "Polyglot",
      description: "Complete a Languages lesson",
      icon: "🌍",
      unlocked: completedLanguageLesson,
    },
    {
      id: "coder",
      name: "Coder",
      description: "Complete a Programming lesson",
      icon: "💻",
      unlocked: completedProgLesson,
    },
    {
      id: "course-complete",
      name: "Graduate",
      description: "Complete an entire course",
      icon: "🎓",
      unlocked: completedCourseIds.length >= 1,
    },
    {
      id: "polyglot-master",
      name: "Polyglot Master",
      description: "Complete a full Languages course",
      icon: "🗣️",
      unlocked: hasCompletedSubject("Languages"),
    },
    {
      id: "programmer",
      name: "Programmer",
      description: "Complete a full Programming course",
      icon: "⚙️",
      unlocked: hasCompletedSubject("Programming"),
    },
  ];
}

export function ProgressPage({
  completedLessons,
  streak,
  lastStudied,
}: ProgressPageProps) {
  const badges = getBadges(completedLessons);
  const totalLessons = courses.reduce((s, c) => s + c.lessons.length, 0);
  const totalCompleted = completedLessons.size;
  const overallPct = Math.round((totalCompleted / totalLessons) * 100);

  const subjects = [...new Set(courses.map((c) => c.subject))] as Subject[];

  const subjectStats = subjects.map((subject) => {
    const subjectLessons = courses
      .filter((c) => c.subject === subject)
      .flatMap((c) => c.lessons);
    const completed = subjectLessons.filter((l) =>
      completedLessons.has(l.id),
    ).length;
    return { subject, total: subjectLessons.length, completed };
  });

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">
          My Progress
        </h1>
        <p className="text-muted-foreground text-sm">
          Track your learning journey
        </p>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-xl p-4 shadow-card col-span-2 md:col-span-1 flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-amber-100 dark:bg-amber-950/40 flex items-center justify-center flex-shrink-0">
            <Flame className="h-6 w-6 text-amber-500" />
          </div>
          <div>
            <p className="text-2xl font-display font-bold text-foreground">
              {streak}
            </p>
            <p className="text-xs text-muted-foreground">Day Streak</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-card flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-green-100 dark:bg-green-950/40 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="h-6 w-6 text-green-500" />
          </div>
          <div>
            <p className="text-2xl font-display font-bold text-foreground">
              {totalCompleted}
            </p>
            <p className="text-xs text-muted-foreground">Lessons Done</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-card flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
            <span className="text-xl">{overallPct}%</span>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">of curriculum</p>
            <p className="text-xs text-muted-foreground">complete</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-4 shadow-card flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-yellow-100 dark:bg-yellow-950/40 flex items-center justify-center flex-shrink-0">
            <Trophy className="h-6 w-6 text-yellow-500" />
          </div>
          <div>
            <p className="text-2xl font-display font-bold text-foreground">
              {unlockedCount}
            </p>
            <p className="text-xs text-muted-foreground">Badges</p>
          </div>
        </div>
      </div>

      {lastStudied && (
        <p className="text-xs text-muted-foreground">
          Last studied:{" "}
          {new Date(`${lastStudied}T00:00:00`).toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
      )}

      {/* Subject Progress */}
      <section>
        <h2 className="font-display text-lg font-semibold text-foreground mb-4">
          Progress by Subject
        </h2>
        <div className="space-y-4">
          {subjectStats.map(({ subject, total, completed }) => {
            const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
            return (
              <div
                key={subject}
                className="bg-card border border-border rounded-xl p-4 shadow-card"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${SUBJECT_TEXT_COLORS[subject]} ${SUBJECT_BG_COLORS[subject]} ${SUBJECT_BORDER_COLORS[subject]}`}
                    >
                      <SubjectIcon subject={subject} className="h-3.5 w-3.5" />
                      {subject}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    {completed}/{total}{" "}
                    <span className="font-normal text-muted-foreground text-xs">
                      lessons
                    </span>
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full progress-bar-fill ${SUBJECT_PROGRESS_COLORS[subject]}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1.5">
                  {pct}% complete
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Badges */}
      <section>
        <h2 className="font-display text-lg font-semibold text-foreground mb-1">
          Achievements
        </h2>
        <p className="text-sm text-muted-foreground mb-4">
          {unlockedCount} of {badges.length} badges earned
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`relative rounded-xl border p-4 text-center transition-all ${
                badge.unlocked
                  ? "bg-card border-border shadow-card"
                  : "bg-muted/30 border-border/50 opacity-50 grayscale"
              }`}
              title={badge.description}
            >
              <div className="text-3xl mb-2">{badge.icon}</div>
              <p className="text-xs font-semibold text-foreground leading-tight">
                {badge.name}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5 leading-tight">
                {badge.description}
              </p>
              {!badge.unlocked && (
                <div className="absolute top-2 right-2">
                  <Lock className="h-3 w-3 text-muted-foreground" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
