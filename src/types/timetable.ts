export type DayOfWeek =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export const DAYS_OF_WEEK: DayOfWeek[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

/** 20 half-hour slots from 08:00 (index 0) to 18:00 (end of index 19). */
export const TIME_SLOTS: string[] = [
  '08:00-08:30',
  '08:30-09:00',
  '09:00-09:30',
  '09:30-10:00',
  '10:00-10:30',
  '10:30-11:00',
  '11:00-11:30',
  '11:30-12:00',
  '12:00-12:30',
  '12:30-13:00',
  '13:00-13:30',
  '13:30-14:00',
  '14:00-14:30',
  '14:30-15:00',
  '15:00-15:30',
  '15:30-16:00',
  '16:00-16:30',
  '16:30-17:00',
  '17:00-17:30',
  '17:30-18:00',
];

export const TOTAL_SLOTS = TIME_SLOTS.length;

export type RoomKind = 'lecture' | 'lab' | 'online';

export interface RoomInfo {
  id: string;
  label: string;
  kind: RoomKind;
  aliases: string[];
}

export interface CourseSession {
  id: string;
  courseTitle: string;
  sections: string[];
  sectionLabel: string;
  instructor: string;
  day: DayOfWeek;
  startSlot: number;
  durationSlots: number;
  room: string;
  notedRoom?: string;
  isLab: boolean;
  isOnline: boolean;
  locked?: boolean;
}

export type ConflictType =
  | 'room'
  | 'instructor'
  | 'section'
  | 'room_override'
  | 'jummah_break';

export type ConflictSeverity = 'hard' | 'soft';

export interface Conflict {
  id: string;
  type: ConflictType;
  severity: ConflictSeverity;
  day: DayOfWeek;
  overlapStartSlot: number;
  overlapEndSlot: number;
  sessionIds: string[];
  resource: string;
  description: string;
}

export type SolverAlgorithm =
  | 'csp-backtracking'
  | 'min-conflicts'
  | 'simulated-annealing';

export interface SolverOptions {
  algorithm: SolverAlgorithm;
  allowCrossDay: boolean;
  respectJummahBreak: boolean;
  preferOriginalRoom: boolean;
  maxIterations: number;
}

export interface SolverMove {
  sessionId: string;
  courseTitle: string;
  sectionLabel: string;
  instructor: string;
  fromDay: DayOfWeek;
  fromStartSlot: number;
  fromRoom: string;
  toDay: DayOfWeek;
  toStartSlot: number;
  toRoom: string;
  durationSlots: number;
  reason: string;
}

export interface SolverTraceStep {
  step: number;
  phase: 'propagate' | 'select-var' | 'assign' | 'backtrack' | 'local-step' | 'anneal';
  variable: string;
  detail: string;
  hardConflicts: number;
  softPenalty: number;
}

export interface EnergyPoint {
  step: number;
  hard: number;
  soft: number;
  total: number;
}

export interface SolverResult {
  algorithm: SolverAlgorithm;
  solved: boolean;
  initialHardConflicts: number;
  finalHardConflicts: number;
  initialSoftPenalty: number;
  finalSoftPenalty: number;
  moves: SolverMove[];
  trace: SolverTraceStep[];
  energyHistory: EnergyPoint[];
  elapsedMs: number;
  nodesExplored: number;
  prunedDomains: number;
  updatedSessions: CourseSession[];
  remainingConflicts: Conflict[];
}

export interface StudentCourseRequest {
  courseTitle: string;
  preferredSection?: string;
}

export interface StudentScheduleCandidate {
  rank: number;
  sessions: CourseSession[];
  totalIdleSlots: number;
  activeDays: number;
  earliestStartSlot: number;
  latestEndSlot: number;
  score: number;
}
