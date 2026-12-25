export type Lang = 'ar' | 'en'
export type Theme = 'dark' | 'light'
export type LessonKind = 'youtube' | 'video' | 'link' | 'local'
/** How time spent watching a lesson should be counted. */
export type StudyMode = 'study' | 'leisure' | 'none'
export type ViewMode = 'grid' | 'list'
export type AlarmId = 'chime' | 'bell' | 'digital' | 'siren' | 'custom'
/** Minutes saved for each time mode. `none` is always zero. */
export type ModeMinutes = Record<StudyMode, number>

export interface Note {
  id: string
  text: string
  at: number
  createdAt: number
}

export interface Lesson {
  id: string
  title: string
  kind: LessonKind
  url?: string
  videoId?: string
  duration?: number
  thumbnail?: string
  author?: string
  completed: boolean
  completedAt?: number
  position: number
  watched: number
  notes: Note[]
  createdAt: number
}

export interface Course {
  id: string
  title: string
  description?: string
  emoji: string
  color: string
  lessons: Lesson[]
  /** True when this item is a folder that holds other courses/folders. */
  isFolder?: boolean
  /** Parent folder id. Undefined/null means a root course. */
  parentId?: string | null
  /** Position among siblings (smaller first). */
  order?: number
  /** Default time mode for lessons inside this course. */
  mode?: StudyMode
  /** Keep synced playlist lessons in reverse order. */
  reverseLessons?: boolean
  sourceUrl?: string
  /** Last time the source playlist was checked for new videos. */
  lastSyncedAt?: number
  /** Lesson keys seen in the playlist during the last sync (used to spot deletions). */
  playlistKeys?: string[]
  createdAt: number
  updatedAt: number
}

export interface Settings {
  name: string
  lang: Lang
  theme: Theme
  /** Id of the selected accent palette, or `custom` for a hand-picked color. */
  accentPalette: string
  /** Primary accent hex color used across the UI. */
  accentColor: string
  /** Secondary accent hex color used for gradients and highlights. */
  accentColor2: string
  /** Last 10 chosen accent colors, newest first (oldest unpinned one drops). */
  colorHistory: string[]
  /** Colors the user pinned so they are never dropped from the history. */
  pinnedColors: string[]
  apiKey: string
  /** True only after the saved key was confirmed working against the YouTube API. */
  apiKeyValid: boolean
  autoComplete: boolean
  autoResume: boolean
  pomodoroWork: number
  pomodoroBreak: number
  /** Saved pomodoro focus duration (minutes) for every time mode. */
  pomodoroModeMinutes: ModeMinutes
  dailyGoal: number
  onboarded: boolean
  sidebarCollapsed: boolean
  libraryView: ViewMode
  timerMinutes: number
  /** Time type used by the full timer page. */
  timerMode: StudyMode
  /** Saved full-timer duration (minutes) for every time mode. */
  timerModeMinutes: ModeMinutes
  timerAlarm: AlarmId
  timerVolume: number
  timerVideoUrl: string
  timerCustomAlarmName: string
  /** Sections hidden/collapsed by the user on the watch page. */
  watchHiddenSections: WatchSectionId[]
  watchCollapsedSections: WatchSectionId[]
  /** Sections hidden by the user on the timer page. */
  timerHiddenSections: TimerSectionId[]
  /** Where the side column sits relative to the timer stage. */
  timerSidePosition: TimerSidePosition
  autoNoteHidden: boolean
  /** Player width as a percentage of the watch column (50–100). */
  playerWidth: number
}

export type WatchSectionId = 'mode' | 'pomodoro' | 'today' | 'lessons' | 'autoNote'
export type TimerSectionId = 'side' | 'video' | 'alarm' | 'tips' | 'duration' | 'today'
export type TimerSidePosition = 'end' | 'start' | 'bottom'

/** Per-course, per-day time buckets. */
export type CourseDaily = Record<string, Record<string, { study: number; leisure: number }>>

export interface ToastAction {
  label: string
  onClick: () => void
}

export interface ToastItem {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
  action?: ToastAction
  /** Lifetime in milliseconds; shown as a countdown when an action exists. */
  duration?: number
}

export interface RemovedLesson {
  lesson: Lesson
  index: number
}

export type PlaylistChangeKind = 'added' | 'removed' | 'title' | 'duration'

export interface PlaylistChange {
  kind: PlaylistChangeKind
  title: string
  from?: string
  to?: string
}

export interface PlaylistSyncResult {
  added: number
  reordered: boolean
  changes: PlaylistChange[]
  removed: RemovedLesson[]
}

export interface PlaylistVideo {
  videoId: string
  title: string
  duration?: number
  thumbnail?: string
  author?: string
}

export interface PlaylistResult {
  title: string
  description?: string
  videos: PlaylistVideo[]
}
