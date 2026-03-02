import { Textarea } from "@/components/ui/textarea";
import { ChevronDown, ChevronUp, FileText } from "lucide-react";
import { useState } from "react";
import type { NavigateFn } from "../App";
import { SubjectIcon } from "../components/SubjectIcon";
import { getLessonById } from "../data/courses";
import {
  SUBJECT_BG_COLORS,
  SUBJECT_BORDER_COLORS,
  SUBJECT_TEXT_COLORS,
} from "../data/courses";

interface NotesPageProps {
  navigate: NavigateFn;
  getAllNotes: () => Array<{ lessonId: string; text: string }>;
  saveNoteForLesson: (lessonId: string, text: string) => void;
}

export function NotesPage({
  navigate,
  getAllNotes,
  saveNoteForLesson,
}: NotesPageProps) {
  const allNotes = getAllNotes();
  const [expandedId, setExpandedId] = useState<string | null>(
    allNotes.length === 1 ? allNotes[0].lessonId : null,
  );
  const [editValues, setEditValues] = useState<Record<string, string>>({});

  if (allNotes.length === 0) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-1">
            My Notes
          </h1>
          <p className="text-muted-foreground text-sm">
            Notes you take during lessons appear here
          </p>
        </div>
        <div className="text-center py-16 bg-card border border-border rounded-xl">
          <div className="text-5xl mb-4">📝</div>
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">
            No notes yet
          </h3>
          <p className="text-muted-foreground text-sm mb-4 max-w-xs mx-auto">
            Start taking notes while studying a lesson — they'll appear here for
            easy review.
          </p>
          <button
            type="button"
            onClick={() => navigate("courses")}
            className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Browse Courses →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">
          My Notes
        </h1>
        <p className="text-muted-foreground text-sm">
          {allNotes.length} lesson{allNotes.length !== 1 ? "s" : ""} with notes
        </p>
      </div>

      <div className="space-y-3">
        {allNotes.map(({ lessonId, text }) => {
          const lessonData = getLessonById(lessonId);
          if (!lessonData) return null;
          const { lesson, course } = lessonData;
          const isExpanded = expandedId === lessonId;
          const editVal = editValues[lessonId] ?? text;

          return (
            <div
              key={lessonId}
              className="bg-card border border-border rounded-xl shadow-card overflow-hidden"
            >
              <button
                type="button"
                className="w-full text-left p-4 flex items-center gap-3 hover:bg-accent/20 transition-colors"
                onClick={() => setExpandedId(isExpanded ? null : lessonId)}
              >
                <div className="flex-shrink-0 p-2 rounded-lg bg-muted">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground leading-tight truncate">
                    {lesson.title}
                  </p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-medium px-1.5 py-0.5 rounded-full border ${SUBJECT_TEXT_COLORS[course.subject]} ${SUBJECT_BG_COLORS[course.subject]} ${SUBJECT_BORDER_COLORS[course.subject]}`}
                    >
                      <SubjectIcon
                        subject={course.subject}
                        className="h-2.5 w-2.5"
                      />
                      {course.subject}
                    </span>
                    <span className="text-xs text-muted-foreground truncate">
                      {course.title}
                    </span>
                  </div>
                  {!isExpanded && (
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                      {text}
                    </p>
                  )}
                </div>
                <div className="flex-shrink-0 ml-2">
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 border-t border-border pt-3 space-y-3">
                  <Textarea
                    value={editVal}
                    onChange={(e) =>
                      setEditValues((prev) => ({
                        ...prev,
                        [lessonId]: e.target.value,
                      }))
                    }
                    onBlur={() => saveNoteForLesson(lessonId, editVal)}
                    className="min-h-28 text-sm resize-none bg-background"
                    placeholder="Your notes..."
                  />
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">
                      Auto-saves on blur
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        navigate("lesson", { lessonId, courseId: course.id })
                      }
                      className="text-xs text-primary hover:text-primary/80 font-medium transition-colors"
                    >
                      Go to lesson →
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
