import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import type { NavigateFn } from "../App";
import { CourseCard } from "../components/CourseCard";
import { courses } from "../data/courses";
import type { Difficulty, Subject } from "../data/courses";

interface CoursesPageProps {
  navigate: NavigateFn;
  completedLessons: Set<string>;
  bookmarked: Set<string>;
  onToggleBookmark: (courseId: string) => void;
  initialSubject?: Subject | null;
}

const SUBJECTS: Subject[] = [
  "Programming",
  "Math",
  "Science",
  "History",
  "Languages",
];
const DIFFICULTIES: Difficulty[] = ["Beginner", "Intermediate", "Advanced"];

export function CoursesPage({
  navigate,
  completedLessons,
  bookmarked,
  onToggleBookmark,
  initialSubject,
}: CoursesPageProps) {
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<Subject | "All">(
    initialSubject ?? "All",
  );
  const [selectedDifficulty, setSelectedDifficulty] = useState<
    Difficulty | "All"
  >("All");

  const getCompletedCount = (courseId: string) =>
    courses
      .find((c) => c.id === courseId)
      ?.lessons.filter((l) => completedLessons.has(l.id)).length ?? 0;

  const filtered = courses.filter((course) => {
    const matchesSearch =
      !search ||
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.subject.toLowerCase().includes(search.toLowerCase()) ||
      course.description.toLowerCase().includes(search.toLowerCase());
    const matchesSubject =
      selectedSubject === "All" || course.subject === selectedSubject;
    const matchesDifficulty =
      selectedDifficulty === "All" || course.difficulty === selectedDifficulty;
    return matchesSearch && matchesSubject && matchesDifficulty;
  });

  const clearFilters = () => {
    setSearch("");
    setSelectedSubject("All");
    setSelectedDifficulty("All");
  };

  const hasFilters =
    search || selectedSubject !== "All" || selectedDifficulty !== "All";

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">
          Browse Courses
        </h1>
        <p className="text-muted-foreground text-sm">
          {courses.length} courses across {SUBJECTS.length} subjects
        </p>
      </div>

      {/* Search & Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search courses..."
            className="pl-9 bg-card"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          {/* Subject pills */}
          <div className="flex gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setSelectedSubject("All")}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                selectedSubject === "All"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              All
            </button>
            {SUBJECTS.map((s) => (
              <button
                type="button"
                key={s}
                onClick={() =>
                  setSelectedSubject(s === selectedSubject ? "All" : s)
                }
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                  selectedSubject === s
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <Select
            value={selectedDifficulty}
            onValueChange={(v) =>
              setSelectedDifficulty(v as Difficulty | "All")
            }
          >
            <SelectTrigger className="w-36 h-7 text-xs bg-card">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Levels</SelectItem>
              {DIFFICULTIES.map((d) => (
                <SelectItem key={d} value={d}>
                  {d}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
            >
              <X className="h-3 w-3" />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((course) => (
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
      ) : (
        <div className="text-center py-16 bg-card border border-border rounded-xl">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">
            No courses found
          </h3>
          <p className="text-muted-foreground text-sm mb-4">
            Try adjusting your search or filters
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
