# Self Study Platform

## Current State
New project with no existing code.

## Requested Changes (Diff)

### Add
- Home/Dashboard page with welcome banner, featured courses, progress overview, and motivational quote of the day
- Courses page with browse, search, and filter by subject/category and difficulty
- Course Detail page with overview, lessons list, progress tracker, start/continue button
- Lesson View page with reading/video-embed area, prev/next navigation, mark as complete button
- My Progress page with visual progress bars per subject, streak tracker, completed lessons count, badges/achievements
- Notes page with note-taking area tied to individual lessons
- Sidebar navigation with subject category links and light/dark mode toggle
- At least 6 sample courses (Introduction to Python, World History 101, Basic Algebra, etc.) each with multiple lessons
- Progress tracking persisted in localStorage (completed lessons, streak, bookmarks, notes)
- Search bar for courses
- Filter by difficulty (Beginner, Intermediate, Advanced)
- Bookmarking courses
- Estimated time to complete per course
- Streak counter (days studied)

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Define sample data: 6+ courses across Math, Science, History, Languages, Programming categories, each with 3-5 lessons
2. Create localStorage utility hooks: useProgress (completed lessons, streak), useBookmarks, useNotes
3. Build layout shell: Sidebar with nav links, subject categories, dark mode toggle; responsive mobile drawer
4. Home/Dashboard: welcome banner, featured courses grid, progress summary, daily quote
5. Courses page: course cards with thumbnail, title, subject tag, difficulty badge, estimated time, progress bar; search + filter UI
6. Course Detail page: overview header, lessons list with completion status, progress bar, start/continue button
7. Lesson View: content area (text + optional YouTube embed), prev/next navigation, mark-complete button
8. My Progress page: per-subject progress bars, streak display, total completed count, achievement badges
9. Notes page: lesson-linked note editor with save to localStorage
10. Wire routing (React Router or state-based routing) across all pages
