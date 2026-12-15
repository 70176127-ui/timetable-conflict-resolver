import {
  CourseSession,
  DAYS_OF_WEEK,
  StudentCourseRequest,
  StudentScheduleCandidate,
} from '../types/timetable';
import { sessionsOverlap } from '../utils/time';

/**
 * Groups sessions by (courseTitle, sectionLabel) so a student picking a course+section
 * takes all weekly meetings (e.g., Monday lecture + Wednesday lab) of that section together.
 */
export function getCourseOptionsMap(
  sessions: CourseSession[]
): Map<string, Map<string, CourseSession[]>> {
  const map = new Map<string, Map<string, CourseSession[]>>();

  for (const s of sessions) {
    let secMap = map.get(s.courseTitle);
    if (!secMap) {
      secMap = new Map<string, CourseSession[]>();
      map.set(s.courseTitle, secMap);
    }
    const list = secMap.get(s.sectionLabel);
    if (list) list.push(s);
    else secMap.set(s.sectionLabel, [s]);
  }

  return map;
}

function evaluateSchedule(sessions: CourseSession[]): Omit<StudentScheduleCandidate, 'rank'> {
  const byDay = new Map<string, CourseSession[]>();
  let earliest = 20;
  let latest = 0;

  for (const s of sessions) {
    if (s.startSlot < earliest) earliest = s.startSlot;
    if (s.startSlot + s.durationSlots > latest) latest = s.startSlot + s.durationSlots;
    const list = byDay.get(s.day);
    if (list) list.push(s);
    else byDay.set(s.day, [s]);
  }

  let totalIdleSlots = 0;
  for (const daySessions of byDay.values()) {
    const sorted = [...daySessions].sort((a, b) => a.startSlot - b.startSlot);
    for (let i = 1; i < sorted.length; i++) {
      const prevEnd = sorted[i - 1].startSlot + sorted[i - 1].durationSlots;
      const gap = sorted[i].startSlot - prevEnd;
      if (gap > 0) totalIdleSlots += gap;
    }
  }

  const activeDays = byDay.size;
  const score = Math.max(0, 100 - totalIdleSlots * 2 - activeDays * 4);

  return {
    sessions: [...sessions].sort((a, b) => {
      const d = DAYS_OF_WEEK.indexOf(a.day) - DAYS_OF_WEEK.indexOf(b.day);
      return d !== 0 ? d : a.startSlot - b.startSlot;
    }),
    totalIdleSlots,
    activeDays,
    earliestStartSlot: earliest === 20 ? 0 : earliest,
    latestEndSlot: latest,
    score,
  };
}

/**
 * Backtracking CSP solver for Student Cross-Section / Retake Course Clash Resolution.
 * Finds up to `maxResults` clash-free schedules ranked by fewest idle gaps & active days.
 */
export function solveStudentSchedule(
  allSessions: CourseSession[],
  requests: StudentCourseRequest[],
  maxResults = 8
): StudentScheduleCandidate[] {
  if (requests.length === 0) return [];

  const optionsMap = getCourseOptionsMap(allSessions);
  const domains: CourseSession[][][] = [];

  for (const req of requests) {
    const secMap = optionsMap.get(req.courseTitle);
    if (!secMap) return [];

    let sectionBundles = Array.from(secMap.entries());
    if (req.preferredSection) {
      const filtered = sectionBundles.filter(([sec]) => sec === req.preferredSection);
      if (filtered.length > 0) sectionBundles = filtered;
    }

    // Also make sure a bundle itself has no internal overlap
    const validBundles = sectionBundles
      .map(([, list]) => list)
      .filter((bundle) => {
        for (let i = 0; i < bundle.length; i++) {
          for (let j = i + 1; j < bundle.length; j++) {
            if (sessionsOverlap(bundle[i], bundle[j])) return false;
          }
        }
        return true;
      });

    if (validBundles.length === 0) return [];
    domains.push(validBundles);
  }

  // MRV: sort courses with fewest section choices first
  const orderedDomains = [...domains].sort((a, b) => a.length - b.length);
  const results: Omit<StudentScheduleCandidate, 'rank'>[] = [];
  const chosen: CourseSession[] = [];

  function backtrack(idx: number) {
    if (results.length >= 60) return;
    if (idx === orderedDomains.length) {
      results.push(evaluateSchedule(chosen));
      return;
    }

    for (const bundle of orderedDomains[idx]) {
      const clashes = bundle.some((s) => chosen.some((c) => sessionsOverlap(s, c)));
      if (clashes) continue;

      chosen.push(...bundle);
      backtrack(idx + 1);
      chosen.length -= bundle.length;
    }
  }

  backtrack(0);

  results.sort((a, b) => {
    if (a.totalIdleSlots !== b.totalIdleSlots) return a.totalIdleSlots - b.totalIdleSlots;
    if (a.activeDays !== b.activeDays) return a.activeDays - b.activeDays;
    return a.latestEndSlot - b.latestEndSlot;
  });

  return results.slice(0, maxResults).map((r, i) => ({ ...r, rank: i + 1 }));
}
