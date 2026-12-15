import {
  Conflict,
  CourseSession,
} from '../types/timetable';
import {
  formatSlotRange,
  getOverlapRange,
  overlapsJummahBreak,
  sessionsOverlap,
} from '../utils/time';

export interface ConflictSummary {
  conflicts: Conflict[];
  hardCount: number;
  softCount: number;
  softPenalty: number;
  byType: Record<Conflict['type'], number>;
  conflictedSessionIds: Set<string>;
}

export function detectConflicts(
  sessions: CourseSession[],
  respectJummahBreak = true
): ConflictSummary {
  const conflicts: Conflict[] = [];
  const conflictedSessionIds = new Set<string>();
  const byType: Record<Conflict['type'], number> = {
    room: 0,
    instructor: 0,
    section: 0,
    room_override: 0,
    jummah_break: 0,
  };

  // Group by day first to keep pairwise checks fast
  const byDay = new Map<string, CourseSession[]>();
  for (const s of sessions) {
    const arr = byDay.get(s.day);
    if (arr) arr.push(s);
    else byDay.set(s.day, [s]);
  }

  let cid = 1;

  for (const [day, daySessions] of byDay.entries()) {
    // Check single-session Jummah Break violations
    for (const s of daySessions) {
      if (respectJummahBreak && overlapsJummahBreak(s.day, s.startSlot, s.durationSlots)) {
        conflicts.push({
          id: `c-${cid++}`,
          type: 'jummah_break',
          severity: 'hard',
          day: s.day,
          overlapStartSlot: Math.max(10, s.startSlot),
          overlapEndSlot: Math.min(12, s.startSlot + s.durationSlots),
          sessionIds: [s.id],
          resource: 'Jummah Break (13:00–14:00)',
          description: `${s.courseTitle} (${s.sectionLabel}) overlaps Friday Jummah Break (${formatSlotRange(s.startSlot, s.durationSlots)}).`,
        });
        byType.jummah_break++;
        conflictedSessionIds.add(s.id);
      }
    }

    // Pairwise checks within the same day
    for (let i = 0; i < daySessions.length; i++) {
      for (let j = i + 1; j < daySessions.length; j++) {
        const a = daySessions[i];
        const b = daySessions[j];
        if (!sessionsOverlap(a, b)) continue;

        const { start, end } = getOverlapRange(a, b);
        const timeStr = formatSlotRange(start, end - start);

        // 1. Direct Room Double-Booking
        if (!a.isOnline && !b.isOnline && a.room === b.room) {
          conflicts.push({
            id: `c-${cid++}`,
            type: 'room',
            severity: 'hard',
            day: day as CourseSession['day'],
            overlapStartSlot: start,
            overlapEndSlot: end,
            sessionIds: [a.id, b.id],
            resource: a.room,
            description: `Room ${a.room} double-booked on ${day} (${timeStr}): "${a.courseTitle}" (${a.sectionLabel}) vs "${b.courseTitle}" (${b.sectionLabel}).`,
          });
          byType.room++;
          conflictedSessionIds.add(a.id);
          conflictedSessionIds.add(b.id);
        }

        // 2. Room Override Note Clash (e.g., cell is in E2-303 but notes "(E2-304)" while E2-304 is busy)
        const aTarget = a.notedRoom;
        const bTarget = b.notedRoom;
        if (aTarget && !b.isOnline && aTarget === b.room && aTarget !== a.room) {
          conflicts.push({
            id: `c-${cid++}`,
            type: 'room_override',
            severity: 'hard',
            day: day as CourseSession['day'],
            overlapStartSlot: start,
            overlapEndSlot: end,
            sessionIds: [a.id, b.id],
            resource: aTarget,
            description: `Room note "(${aTarget})" on "${a.courseTitle}" (${a.sectionLabel}) clashes with "${b.courseTitle}" (${b.sectionLabel}) scheduled in ${b.room} on ${day} (${timeStr}).`,
          });
          byType.room_override++;
          conflictedSessionIds.add(a.id);
          conflictedSessionIds.add(b.id);
        } else if (bTarget && !a.isOnline && bTarget === a.room && bTarget !== b.room) {
          conflicts.push({
            id: `c-${cid++}`,
            type: 'room_override',
            severity: 'hard',
            day: day as CourseSession['day'],
            overlapStartSlot: start,
            overlapEndSlot: end,
            sessionIds: [a.id, b.id],
            resource: bTarget,
            description: `Room note "(${bTarget})" on "${b.courseTitle}" (${b.sectionLabel}) clashes with "${a.courseTitle}" (${a.sectionLabel}) scheduled in ${a.room} on ${day} (${timeStr}).`,
          });
          byType.room_override++;
          conflictedSessionIds.add(a.id);
          conflictedSessionIds.add(b.id);
        }

        // 3. Instructor Double-Booking
        if (a.instructor === b.instructor) {
          conflicts.push({
            id: `c-${cid++}`,
            type: 'instructor',
            severity: 'hard',
            day: day as CourseSession['day'],
            overlapStartSlot: start,
            overlapEndSlot: end,
            sessionIds: [a.id, b.id],
            resource: a.instructor,
            description: `Instructor ${a.instructor} double-booked on ${day} (${timeStr}): "${a.courseTitle}" (${a.sectionLabel}, ${a.room}) vs "${b.courseTitle}" (${b.sectionLabel}, ${b.room}).`,
          });
          byType.instructor++;
          conflictedSessionIds.add(a.id);
          conflictedSessionIds.add(b.id);
        }

        // 4. Section / Cohort Overlap
        const sharedSections = a.sections.filter((sec) => b.sections.includes(sec));
        if (sharedSections.length > 0) {
          conflicts.push({
            id: `c-${cid++}`,
            type: 'section',
            severity: 'hard',
            day: day as CourseSession['day'],
            overlapStartSlot: start,
            overlapEndSlot: end,
            sessionIds: [a.id, b.id],
            resource: sharedSections.join(', '),
            description: `Section ${sharedSections.join(', ')} scheduled simultaneously on ${day} (${timeStr}): "${a.courseTitle}" (${a.room}) vs "${b.courseTitle}" (${b.room}).`,
          });
          byType.section++;
          conflictedSessionIds.add(a.id);
          conflictedSessionIds.add(b.id);
        }
      }
    }
  }

  // Soft penalty calculation: late evening classes (>17:00) + weekend load + idle gaps > 2h for sections
  let softPenalty = 0;
  const sectionDayMap = new Map<string, CourseSession[]>();

  for (const s of sessions) {
    if (s.startSlot + s.durationSlots > 18) {
      softPenalty += 2;
    }
    if (s.day === 'Sunday') {
      softPenalty += 1;
    }
    for (const sec of s.sections) {
      const key = `${sec}::${s.day}`;
      const list = sectionDayMap.get(key);
      if (list) list.push(s);
      else sectionDayMap.set(key, [s]);
    }
  }

  for (const list of sectionDayMap.values()) {
    if (list.length < 2) continue;
    const sorted = [...list].sort((a, b) => a.startSlot - b.startSlot);
    for (let i = 1; i < sorted.length; i++) {
      const prevEnd = sorted[i - 1].startSlot + sorted[i - 1].durationSlots;
      const gap = sorted[i].startSlot - prevEnd;
      if (gap > 4) {
        softPenalty += 1;
      }
    }
  }

  const hardCount = conflicts.filter((c) => c.severity === 'hard').length;
  const softCount = conflicts.filter((c) => c.severity === 'soft').length;

  return {
    conflicts,
    hardCount,
    softCount,
    softPenalty,
    byType,
    conflictedSessionIds,
  };
}
