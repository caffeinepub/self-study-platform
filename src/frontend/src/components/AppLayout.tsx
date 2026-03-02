import {
  BarChart3,
  BookOpen,
  Calculator,
  ChevronRight,
  Code2,
  FileText,
  FlaskConical,
  Globe,
  GraduationCap,
  Home,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { NavigateFn, Page } from "../App";
import type { Subject } from "../data/courses";

interface AppLayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  navigate: NavigateFn;
  notesCount: number;
}

interface NavItem {
  id: Page;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "progress", label: "My Progress", icon: BarChart3 },
  { id: "notes", label: "Notes", icon: FileText },
];

const SUBJECTS: Array<{
  name: Subject;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { name: "Math", icon: Calculator },
  { name: "Science", icon: FlaskConical },
  { name: "History", icon: BookOpen },
  { name: "Languages", icon: Globe },
  { name: "Programming", icon: Code2 },
];

const SUBJECT_ACCENT: Record<Subject, string> = {
  Math: "text-blue-400",
  Science: "text-green-400",
  History: "text-amber-400",
  Languages: "text-purple-400",
  Programming: "text-indigo-400",
};

export function AppLayout({
  children,
  currentPage,
  navigate,
  notesCount,
}: AppLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    if (typeof window !== "undefined") {
      return (
        localStorage.getItem("theme") === "dark" ||
        (!localStorage.getItem("theme") &&
          window.matchMedia("(prefers-color-scheme: dark)").matches)
      );
    }
    return false;
  });

  useEffect(() => {
    const html = document.documentElement;
    if (dark) {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  const handleNavigate: NavigateFn = (page, params) => {
    navigate(page, params);
    setMobileOpen(false);
  };

  const SidebarContent = () => (
    <aside className="flex flex-col h-full bg-sidebar text-sidebar-foreground">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-sidebar-border">
        <div className="h-8 w-8 rounded-lg bg-sidebar-primary/20 flex items-center justify-center">
          <GraduationCap className="h-5 w-5 text-sidebar-primary" />
        </div>
        <div>
          <p className="font-display font-bold text-sm text-sidebar-foreground leading-tight">
            StudyPath
          </p>
          <p className="text-xs text-sidebar-foreground/50">
            Self-Study Platform
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <p className="text-xs font-semibold text-sidebar-foreground/40 uppercase tracking-widest px-2 mb-3">
          Navigation
        </p>
        {NAV_ITEMS.map((item) => {
          const isActive =
            currentPage === item.id ||
            (item.id === "courses" &&
              (currentPage === "course-detail" || currentPage === "lesson"));
          const Icon = item.icon;
          return (
            <button
              type="button"
              key={item.id}
              onClick={() => handleNavigate(item.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              }`}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.id === "notes" && notesCount > 0 && (
                <span className="text-xs bg-primary/20 text-sidebar-primary rounded-full px-1.5 py-0.5 font-medium">
                  {notesCount}
                </span>
              )}
              {isActive && <ChevronRight className="h-3.5 w-3.5 opacity-60" />}
            </button>
          );
        })}

        {/* Subject Categories */}
        <div className="pt-4">
          <p className="text-xs font-semibold text-sidebar-foreground/40 uppercase tracking-widest px-2 mb-3">
            Subjects
          </p>
          <div className="space-y-1">
            {SUBJECTS.map(({ name, icon: Icon }) => (
              <button
                type="button"
                key={name}
                onClick={() => {
                  handleNavigate("courses", { subject: name });
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/60 hover:bg-sidebar-accent/40 hover:text-sidebar-foreground transition-all"
              >
                <Icon
                  className={`h-4 w-4 flex-shrink-0 ${SUBJECT_ACCENT[name]}`}
                />
                {name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Dark mode toggle */}
      <div className="px-5 py-4 border-t border-sidebar-border">
        <button
          type="button"
          onClick={() => setDark((d) => !d)}
          className="flex items-center gap-2.5 text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors w-full"
          aria-label="Toggle dark mode"
        >
          {dark ? (
            <>
              <Sun className="h-4 w-4" />
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="h-4 w-4" />
              <span>Dark Mode</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-64 flex-shrink-0 shadow-sidebar">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setMobileOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setMobileOpen(false)}
          role="button"
          tabIndex={-1}
          aria-label="Close sidebar"
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 shadow-sidebar sidebar-transition md:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 border-b border-border bg-card flex-shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-primary" />
            <span className="font-display font-bold text-sm">StudyPath</span>
          </div>
          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </header>

        {/* Mobile close sidebar button */}
        {mobileOpen && (
          <button
            type="button"
            className="fixed top-4 right-4 z-[60] p-2 rounded-lg bg-sidebar-accent text-sidebar-foreground md:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-4 py-6 md:px-6 md:py-8">
            {children}
          </div>
          {/* Footer */}
          <footer className="border-t border-border mt-8 px-4 py-4 text-center">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()}. Built with ♥ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
