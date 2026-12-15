import { ROOMS_CATALOG } from '../data/fall2026Timetable';
import {
  CourseSession,
  DAYS_OF_WEEK,
  DayOfWeek,
  EnergyPoint,
  SolverMove,
  SolverOptions,
  SolverResult,
  SolverTraceStep,
  TOTAL_SLOTS,
} from '../types/timetable';
import { formatSlotRange, overlapsJummahBreak, sessionsOverlap } from '../utils/time';
import { detectConflicts } from './conflictDetector';

interface CandidatePlacement {
  day: DayOfWeek;
  startSlot: number;
  room: string;
  cost: number;
}

function getEligibleRooms(session: CourseSession, allSessions: CourseSession[]): string[] {
  if (session.isOnline) return ['Online (Zoom)'];
  const catalogRooms = ROOMS_CATALOG.filter((r) =>
    session.isLab ? r.kind === 'lab' : r.kind === 'lecture'
  ).map((r) => r.id);

  // Include any custom rooms already present in the dataset matching kind
  const extraRooms = Array.from(
    new Set(
      allSessions
        .filter((s) => s.isLab === session.isLab && !s.isOnline)
        .map((s) => s.room)
    )
  );
  const combined = Array.from(new Set([session.room, ...catalogRooms, ...extraRooms]));
  return combined;
}

function hasDirectConflictWithOthers(
  candidate: CourseSession,
  others: CourseSession[],
  respectJummahBreak: boolean
): boolean {
  if (
    respectJummahBreak &&
    overlapsJummahBreak(candidate.day, candidate.startSlot, candidate.durationSlots)
  ) {
    return true;
  }

  for (const o of others) {
    if (o.id === candidate.id) continue;
    if (!sessionsOverlap(candidate, o)) continue;

    if (!candidate.isOnline && !o.isOnline && candidate.room === o.room) {
      return true;
    }
    if (o.notedRoom && !candidate.isOnline && o.notedRoom === candidate.room && o.notedRoom !== o.room) {
      return true;
    }
    if (candidate.instructor === o.instructor) {
      return true;
    }
    for (const sec of candidate.sections) {
      if (o.sections.includes(sec)) return true;
    }
  }
  return false;
}

function placementPerturbationCost(
  original: CourseSession,
  day: DayOfWeek,
  startSlot: number,
  room: string,
  preferOriginalRoom: boolean
): number {
  let cost = 0;
  if (day !== original.day) {
    const origIdx = DAYS_OF_WEEK.indexOf(original.day);
    const newIdx = DAYS_OF_WEEK.indexOf(day);
    cost += 20 + Math.abs(origIdx - newIdx) * 3;
  }
  cost += Math.abs(startSlot - original.startSlot) * 1.5;
  if (room !== original.room) {
    cost += preferOriginalRoom ? 12 : 4;
  }
  if (startSlot + original.durationSlots > 18) {
    cost += 15; // Avoid pushing classes after 17:00 unless required
  }
  if (day === 'Sunday') {
    cost += 18; // Avoid weekend overflow unless needed
  }
  return cost;
}

function generateDomain(
  session: CourseSession,
  fixedSessions: CourseSession[],
  allSessions: CourseSession[],
  options: SolverOptions
): CandidatePlacement[] {
  const days = options.allowCrossDay
    ? DAYS_OF_WEEK
    : [session.day];
  const rooms = getEligibleRooms(session, allSessions);
  const candidates: CandidatePlacement[] = [];

  for (const day of days) {
    const fixedOnDay = fixedSessions.filter((s) => s.day === day);
    for (let startSlot = 0; startSlot <= TOTAL_SLOTS - session.durationSlots; startSlot++) {
      if (
        options.respectJummahBreak &&
        overlapsJummahBreak(day, startSlot, session.durationSlots)
      ) {
        continue;
      }

      for (const room of rooms) {
        const probe: CourseSession = {
          ...session,
          day,
          startSlot,
          room,
          notedRoom: undefined,
        };
        if (!hasDirectConflictWithOthers(probe, fixedOnDay, options.respectJummahBreak)) {
          candidates.push({
            day,
            startSlot,
            room,
            cost: placementPerturbationCost(
              session,
              day,
              startSlot,
              room,
              options.preferOriginalRoom
            ),
          });
        }
      }
    }
  }

  candidates.sort((a, b) => a.cost - b.cost);
  return candidates;
}

function selectSessionsToResolve(
  sessions: CourseSession[],
  respectJummahBreak: boolean
): CourseSession[] {
  const summary = detectConflicts(sessions, respectJummahBreak);
  const toResolve = new Set<string>();

  for (const c of summary.conflicts) {
    if (c.sessionIds.length === 1) {
      toResolve.add(c.sessionIds[0]);
      continue;
    }

    const [idA, idB] = c.sessionIds;
    const a = sessions.find((s) => s.id === idA);
    const b = sessions.find((s) => s.id === idB);
    if (!a || !b) continue;

    if (c.type === 'room_override') {
      // Prefer moving the session carrying the conflicting override note
      if (a.notedRoom && a.notedRoom !== a.room && !a.locked) {
        toResolve.add(a.id);
      } else if (b.notedRoom && b.notedRoom !== b.room && !b.locked) {
        toResolve.add(b.id);
      }
      continue;
    }

    // For two-way clashes, move whichever isn't locked (prefer shorter or unnoted session, or second session)
    if (a.locked && !b.locked) {
      toResolve.add(b.id);
    } else if (b.locked && !a.locked) {
      toResolve.add(a.id);
    } else if (!b.locked) {
      // Move the session with fewer affected sections or later id
      if (a.sections.length > b.sections.length) toResolve.add(b.id);
      else if (b.sections.length > a.sections.length) toResolve.add(a.id);
      else toResolve.add(b.id);
    }
  }

  return sessions.filter((s) => toResolve.has(s.id));
}

function buildMoves(
  originals: CourseSession[],
  updated: CourseSession[],
  summaryReasons: Map<string, string>
): SolverMove[] {
  const origMap = new Map(originals.map((s) => [s.id, s]));
  const moves: SolverMove[] = [];

  for (const s of updated) {
    const orig = origMap.get(s.id);
    if (!orig) continue;
    const changed =
      orig.day !== s.day ||
      orig.startSlot !== s.startSlot ||
      orig.room !== s.room ||
      Boolean(orig.notedRoom && !s.notedRoom);
    if (!changed) continue;

    moves.push({
      sessionId: s.id,
      courseTitle: s.courseTitle,
      sectionLabel: s.sectionLabel,
      instructor: s.instructor,
      fromDay: orig.day,
      fromStartSlot: orig.startSlot,
      fromRoom: orig.notedRoom ? `${orig.room} (note: ${orig.notedRoom})` : orig.room,
      toDay: s.day,
      toStartSlot: s.startSlot,
      toRoom: s.room,
      durationSlots: s.durationSlots,
      reason: summaryReasons.get(s.id) || 'Reassigned to eliminate resource/faculty/cohort clash',
    });
  }
  return moves;
}

export function solveTimetable(
  sessions: CourseSession[],
  options: SolverOptions
): SolverResult {
  const t0 = performance.now();
  const initialSummary = detectConflicts(sessions, options.respectJummahBreak);

  if (initialSummary.hardCount === 0) {
    return {
      algorithm: options.algorithm,
      solved: true,
      initialHardConflicts: 0,
      finalHardConflicts: 0,
      initialSoftPenalty: initialSummary.softPenalty,
      finalSoftPenalty: initialSummary.softPenalty,
      moves: [],
      trace: [
        {
          step: 1,
          phase: 'propagate',
          variable: 'ALL',
          detail: 'Zero hard conflicts detected. Timetable is already arc-consistent.',
          hardConflicts: 0,
          softPenalty: initialSummary.softPenalty,
        },
      ],
      energyHistory: [
        {
          step: 0,
          hard: 0,
          soft: initialSummary.softPenalty,
          total: initialSummary.softPenalty,
        },
      ],
      elapsedMs: Number((performance.now() - t0).toFixed(2)),
      nodesExplored: 0,
      prunedDomains: 0,
      updatedSessions: sessions.map((s) => ({ ...s })),
      remainingConflicts: [],
    };
  }

  if (options.algorithm === 'csp-backtracking') {
    return runCspBacktracking(sessions, initialSummary, options, t0);
  }
  if (options.algorithm === 'min-conflicts') {
    return runMinConflicts(sessions, initialSummary, options, t0);
  }
  return runSimulatedAnnealing(sessions, initialSummary, options, t0);
}

function runCspBacktracking(
  sessions: CourseSession[],
  initialSummary: ReturnType<typeof detectConflicts>,
  options: SolverOptions,
  t0: number
): SolverResult {
  const trace: SolverTraceStep[] = [];
  const energyHistory: EnergyPoint[] = [
    {
      step: 0,
      hard: initialSummary.hardCount,
      soft: initialSummary.softPenalty,
      total: initialSummary.hardCount * 100 + initialSummary.softPenalty,
    },
  ];
  const reasons = new Map<string, string>();
  const variables = selectSessionsToResolve(sessions, options.respectJummahBreak);
  const variableIds = new Set(variables.map((v) => v.id));
  const fixedSessions = sessions.filter((s) => !variableIds.has(s.id));

  // Build initial domains against fixed sessions (AC-3 / Node Consistency)
  const domains = new Map<string, CandidatePlacement[]>();
  let prunedDomains = 0;

  for (const v of variables) {
    const dom = generateDomain(v, fixedSessions, sessions, options);
    const totalRaw =
      (options.allowCrossDay ? DAYS_OF_WEEK.length : 1) *
      (TOTAL_SLOTS - v.durationSlots + 1) *
      getEligibleRooms(v, sessions).length;
    prunedDomains += Math.max(0, totalRaw - dom.length);
    domains.set(v.id, dom);
  }

  // MRV ordering: fewest domain options first
  const orderedVars = [...variables].sort(
    (a, b) => (domains.get(a.id)?.length ?? 0) - (domains.get(b.id)?.length ?? 0)
  );

  trace.push({
    step: 1,
    phase: 'propagate',
    variable: `${orderedVars.length} variables`,
    detail: `Pruned ${prunedDomains} inconsistent (day, slot, room) assignments via node consistency against ${fixedSessions.length} fixed classes.`,
    hardConflicts: initialSummary.hardCount,
    softPenalty: initialSummary.softPenalty,
  });

  const assigned = new Map<string, CourseSession>();
  let nodesExplored = 0;
  let stepCounter = 2;

  function backtrack(idx: number): boolean {
    if (nodesExplored > options.maxIterations * 8) return false;
    if (idx >= orderedVars.length) return true;

    // MRV dynamic pick among remaining unassigned variables (domains already exclude fixedSessions)
    let bestIdx = idx;
    let bestCount = Infinity;
    const assignedList = Array.from(assigned.values());

    for (let k = idx; k < orderedVars.length; k++) {
      const candidateVar = orderedVars[k];
      let validCount = 0;
      for (const p of domains.get(candidateVar.id) ?? []) {
        const probe: CourseSession = {
          ...candidateVar,
          day: p.day,
          startSlot: p.startSlot,
          room: p.room,
          notedRoom: undefined,
        };
        if (!hasDirectConflictWithOthers(probe, assignedList, options.respectJummahBreak)) {
          validCount++;
        }
      }
      if (validCount < bestCount) {
        bestCount = validCount;
        bestIdx = k;
      }
    }

    if (bestIdx !== idx) {
      const tmp = orderedVars[idx];
      orderedVars[idx] = orderedVars[bestIdx];
      orderedVars[bestIdx] = tmp;
    }

    const variable = orderedVars[idx];
    const dom = domains.get(variable.id) ?? [];

    trace.push({
      step: stepCounter++,
      phase: 'select-var',
      variable: `${variable.courseTitle} (${variable.sectionLabel})`,
      detail: `MRV selected with ${bestCount} clash-free candidate slots.`,
      hardConflicts: orderedVars.length - idx,
      softPenalty: initialSummary.softPenalty,
    });

    for (const choice of dom) {
      nodesExplored++;
      const probe: CourseSession = {
        ...variable,
        day: choice.day,
        startSlot: choice.startSlot,
        room: choice.room,
        notedRoom: undefined,
      };

      if (hasDirectConflictWithOthers(probe, assignedList, options.respectJummahBreak)) {
        continue;
      }

      // Forward Checking: ensure no remaining unassigned variable drops to 0 options
      let forwardOk = true;
      const nextAssigned = [...assignedList, probe];
      for (let k = idx + 1; k < orderedVars.length; k++) {
        const rem = orderedVars[k];
        const remDom = domains.get(rem.id) ?? [];
        const hasAny = remDom.some((p) =>
          !hasDirectConflictWithOthers(
            { ...rem, day: p.day, startSlot: p.startSlot, room: p.room, notedRoom: undefined },
            nextAssigned,
            options.respectJummahBreak
          )
        );
        if (!hasAny) {
          forwardOk = false;
          prunedDomains++;
          break;
        }
      }

      if (!forwardOk) continue;

      assigned.set(variable.id, probe);
      reasons.set(
        variable.id,
        `CSP Backtracking (MRV+LCV): moved from ${variable.day} ${formatSlotRange(
          variable.startSlot,
          variable.durationSlots
        )} (${variable.room}) to ${choice.day} ${formatSlotRange(
          choice.startSlot,
          variable.durationSlots
        )} (${choice.room}).`
      );

      trace.push({
        step: stepCounter++,
        phase: 'assign',
        variable: `${variable.courseTitle} (${variable.sectionLabel})`,
        detail: `Assigned ${choice.day} ${formatSlotRange(choice.startSlot, variable.durationSlots)} in ${choice.room} (perturbation cost ${choice.cost.toFixed(1)}).`,
        hardConflicts: Math.max(0, orderedVars.length - idx - 1),
        softPenalty: initialSummary.softPenalty,
      });

      energyHistory.push({
        step: energyHistory.length,
        hard: Math.max(0, orderedVars.length - idx - 1),
        soft: initialSummary.softPenalty,
        total: Math.max(0, orderedVars.length - idx - 1) * 100 + initialSummary.softPenalty,
      });

      if (backtrack(idx + 1)) return true;

      assigned.delete(variable.id);
      trace.push({
        step: stepCounter++,
        phase: 'backtrack',
        variable: `${variable.courseTitle} (${variable.sectionLabel})`,
        detail: `Backtracked from ${choice.day} ${formatSlotRange(choice.startSlot, variable.durationSlots)} (${choice.room}).`,
        hardConflicts: orderedVars.length - idx,
        softPenalty: initialSummary.softPenalty,
      });
    }

    return false;
  }

  backtrack(0);

  // If backtracking stopped early on a single unresolvable variable, keep greedy best for unassigned
  const updatedSessions = sessions.map((s) => {
    const found = assigned.get(s.id);
    if (found) return found;
    if (variableIds.has(s.id)) {
      const dom = domains.get(s.id) ?? [];
      if (dom.length > 0) {
        const best = dom[0];
        return { ...s, day: best.day, startSlot: best.startSlot, room: best.room, notedRoom: undefined };
      }
    }
    return { ...s };
  });

  const finalSummary = detectConflicts(updatedSessions, options.respectJummahBreak);
  energyHistory.push({
    step: energyHistory.length,
    hard: finalSummary.hardCount,
    soft: finalSummary.softPenalty,
    total: finalSummary.hardCount * 100 + finalSummary.softPenalty,
  });

  return {
    algorithm: 'csp-backtracking',
    solved: finalSummary.hardCount === 0,
    initialHardConflicts: initialSummary.hardCount,
    finalHardConflicts: finalSummary.hardCount,
    initialSoftPenalty: initialSummary.softPenalty,
    finalSoftPenalty: finalSummary.softPenalty,
    moves: buildMoves(sessions, updatedSessions, reasons),
    trace: trace.slice(0, 80),
    energyHistory,
    elapsedMs: Number((performance.now() - t0).toFixed(2)),
    nodesExplored,
    prunedDomains,
    updatedSessions,
    remainingConflicts: finalSummary.conflicts,
  };
}

function runMinConflicts(
  sessions: CourseSession[],
  initialSummary: ReturnType<typeof detectConflicts>,
  options: SolverOptions,
  t0: number
): SolverResult {
  const working = sessions.map((s) => ({ ...s }));
  const trace: SolverTraceStep[] = [];
  const energyHistory: EnergyPoint[] = [
    {
      step: 0,
      hard: initialSummary.hardCount,
      soft: initialSummary.softPenalty,
      total: initialSummary.hardCount * 100 + initialSummary.softPenalty,
    },
  ];
  const reasons = new Map<string, string>();
  let nodesExplored = 0;
  let prunedDomains = 0;

  for (let iter = 1; iter <= options.maxIterations; iter++) {
    const summary = detectConflicts(working, options.respectJummahBreak);
    if (summary.hardCount === 0) break;

    const conflictedIds = Array.from(summary.conflictedSessionIds);
    // Prefer conflicted sessions that carry a notedRoom override or aren't locked
    const movable = working.filter((s) => conflictedIds.includes(s.id) && !s.locked);
    if (movable.length === 0) break;

    // Prioritize room_override note sessions first, otherwise pick deterministically/cyclically
    const prioritized = movable.sort((a, b) => {
      const aNote = a.notedRoom && a.notedRoom !== a.room ? 0 : 1;
      const bNote = b.notedRoom && b.notedRoom !== b.room ? 0 : 1;
      return aNote - bNote;
    });
    const chosen = prioritized[(iter - 1) % Math.min(prioritized.length, 3)];
    const chosenIdx = working.findIndex((s) => s.id === chosen.id);

    const others = working.filter((s) => s.id !== chosen.id);
    const days = options.allowCrossDay ? DAYS_OF_WEEK : [chosen.day];
    const rooms = getEligibleRooms(chosen, working);

    let bestPlacement: CandidatePlacement | null = null;
    let bestScore = Infinity;

    for (const day of days) {
      for (let startSlot = 0; startSlot <= TOTAL_SLOTS - chosen.durationSlots; startSlot++) {
        if (
          options.respectJummahBreak &&
          overlapsJummahBreak(day, startSlot, chosen.durationSlots)
        ) {
          prunedDomains++;
          continue;
        }
        for (const room of rooms) {
          nodesExplored++;
          const probe: CourseSession = {
            ...chosen,
            day,
            startSlot,
            room,
            notedRoom: undefined,
          };
          const conflictHit = hasDirectConflictWithOthers(
            probe,
            others,
            options.respectJummahBreak
          );
          const perturb = placementPerturbationCost(
            sessions.find((s) => s.id === chosen.id) ?? chosen,
            day,
            startSlot,
            room,
            options.preferOriginalRoom
          );
          const score = (conflictHit ? 1000 : 0) + perturb;
          if (score < bestScore) {
            bestScore = score;
            bestPlacement = { day, startSlot, room, cost: perturb };
          }
        }
      }
    }

    if (bestPlacement) {
      working[chosenIdx] = {
        ...chosen,
        day: bestPlacement.day,
        startSlot: bestPlacement.startSlot,
        room: bestPlacement.room,
        notedRoom: undefined,
      };
      const orig = sessions.find((s) => s.id === chosen.id) ?? chosen;
      reasons.set(
        chosen.id,
        `Min-Conflicts iteration ${iter}: relocated from ${orig.day} ${formatSlotRange(
          orig.startSlot,
          orig.durationSlots
        )} (${orig.room}) to ${bestPlacement.day} ${formatSlotRange(
          bestPlacement.startSlot,
          chosen.durationSlots
        )} (${bestPlacement.room}).`
      );

      const post = detectConflicts(working, options.respectJummahBreak);
      trace.push({
        step: iter,
        phase: 'local-step',
        variable: `${chosen.courseTitle} (${chosen.sectionLabel})`,
        detail: `Moved to ${bestPlacement.day} ${formatSlotRange(
          bestPlacement.startSlot,
          chosen.durationSlots
        )} in ${bestPlacement.room}. Remaining hard conflicts: ${post.hardCount}.`,
        hardConflicts: post.hardCount,
        softPenalty: post.softPenalty,
      });
      energyHistory.push({
        step: iter,
        hard: post.hardCount,
        soft: post.softPenalty,
        total: post.hardCount * 100 + post.softPenalty,
      });
    }
  }

  const finalSummary = detectConflicts(working, options.respectJummahBreak);
  return {
    algorithm: 'min-conflicts',
    solved: finalSummary.hardCount === 0,
    initialHardConflicts: initialSummary.hardCount,
    finalHardConflicts: finalSummary.hardCount,
    initialSoftPenalty: initialSummary.softPenalty,
    finalSoftPenalty: finalSummary.softPenalty,
    moves: buildMoves(sessions, working, reasons),
    trace: trace.slice(0, 80),
    energyHistory,
    elapsedMs: Number((performance.now() - t0).toFixed(2)),
    nodesExplored,
    prunedDomains,
    updatedSessions: working,
    remainingConflicts: finalSummary.conflicts,
  };
}

function runSimulatedAnnealing(
  sessions: CourseSession[],
  initialSummary: ReturnType<typeof detectConflicts>,
  options: SolverOptions,
  t0: number
): SolverResult {
  let working = sessions.map((s) => ({ ...s }));
  let bestState = working.map((s) => ({ ...s }));
  let currentSummary = initialSummary;
  let bestEnergy = initialSummary.hardCount * 100 + initialSummary.softPenalty;
  let currentEnergy = bestEnergy;

  const trace: SolverTraceStep[] = [];
  const energyHistory: EnergyPoint[] = [
    {
      step: 0,
      hard: initialSummary.hardCount,
      soft: initialSummary.softPenalty,
      total: bestEnergy,
    },
  ];
  const reasons = new Map<string, string>();

  // Deterministic pseudo-random generator for reproducible runs
  let seed = 421337;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  let temp = 120;
  const cooling = 0.94;
  let nodesExplored = 0;

  for (let step = 1; step <= options.maxIterations; step++) {
    if (currentSummary.hardCount === 0 && step > 12) break;

    const conflictedIds = Array.from(currentSummary.conflictedSessionIds);
    const pool =
      conflictedIds.length > 0
        ? working.filter((s) => conflictedIds.includes(s.id) && !s.locked)
        : working.filter((s) => !s.locked);

    if (pool.length === 0) break;

    const target = pool[Math.floor(rand() * pool.length)];
    const targetIdx = working.findIndex((s) => s.id === target.id);
    const orig = sessions.find((s) => s.id === target.id) ?? target;

    const days = options.allowCrossDay ? DAYS_OF_WEEK : [target.day];
    const rooms = getEligibleRooms(target, working);

    // Sample 8 neighbor candidates and pick best or stochastic proposal
    let chosenCandidate: CandidatePlacement | null = null;
    let bestCandScore = Infinity;

    for (let k = 0; k < 10; k++) {
      const day = days[Math.floor(rand() * days.length)];
      const startSlot = Math.floor(rand() * (TOTAL_SLOTS - target.durationSlots + 1));
      if (
        options.respectJummahBreak &&
        overlapsJummahBreak(day, startSlot, target.durationSlots)
      ) {
        continue;
      }
      const room = rooms[Math.floor(rand() * rooms.length)];
      nodesExplored++;

      const probe: CourseSession = { ...target, day, startSlot, room, notedRoom: undefined };
      const clash = hasDirectConflictWithOthers(
        probe,
        working.filter((s) => s.id !== target.id),
        options.respectJummahBreak
      );
      const cost =
        (clash ? 120 : 0) +
        placementPerturbationCost(orig, day, startSlot, room, options.preferOriginalRoom);
      if (cost < bestCandScore) {
        bestCandScore = cost;
        chosenCandidate = { day, startSlot, room, cost };
      }
    }

    if (!chosenCandidate) continue;

    const candidateList = working.map((s, idx) =>
      idx === targetIdx
        ? {
            ...target,
            day: chosenCandidate.day,
            startSlot: chosenCandidate.startSlot,
            room: chosenCandidate.room,
            notedRoom: undefined,
          }
        : s
    );

    const nextSummary = detectConflicts(candidateList, options.respectJummahBreak);
    const perturbTotal = candidateList.reduce((acc, cur, idx) => {
      const o = sessions[idx];
      if (!o || (o.day === cur.day && o.startSlot === cur.startSlot && o.room === cur.room)) {
        return acc;
      }
      return acc + 2;
    }, 0);
    const nextEnergy = nextSummary.hardCount * 100 + nextSummary.softPenalty + perturbTotal;
    const delta = nextEnergy - currentEnergy;

    if (delta <= 0 || rand() < Math.exp(-delta / Math.max(temp, 0.5))) {
      working = candidateList;
      currentSummary = nextSummary;
      currentEnergy = nextEnergy;

      reasons.set(
        target.id,
        `Simulated Annealing (T=${temp.toFixed(1)}): reassigned to ${chosenCandidate.day} ${formatSlotRange(
          chosenCandidate.startSlot,
          target.durationSlots
        )} in ${chosenCandidate.room}.`
      );

      if (nextSummary.hardCount * 100 + nextSummary.softPenalty < bestEnergy) {
        bestEnergy = nextSummary.hardCount * 100 + nextSummary.softPenalty;
        bestState = working.map((s) => ({ ...s }));
      }

      trace.push({
        step,
        phase: 'anneal',
        variable: `${target.courseTitle} (${target.sectionLabel})`,
        detail: `T=${temp.toFixed(1)} → ΔE=${delta.toFixed(0)} | ${chosenCandidate.day} ${formatSlotRange(
          chosenCandidate.startSlot,
          target.durationSlots
        )} (${chosenCandidate.room})`,
        hardConflicts: nextSummary.hardCount,
        softPenalty: nextSummary.softPenalty,
      });
    }

    energyHistory.push({
      step,
      hard: currentSummary.hardCount,
      soft: currentSummary.softPenalty,
      total: currentEnergy,
    });
    temp *= cooling;
  }

  const finalSummary = detectConflicts(bestState, options.respectJummahBreak);
  return {
    algorithm: 'simulated-annealing',
    solved: finalSummary.hardCount === 0,
    initialHardConflicts: initialSummary.hardCount,
    finalHardConflicts: finalSummary.hardCount,
    initialSoftPenalty: initialSummary.softPenalty,
    finalSoftPenalty: finalSummary.softPenalty,
    moves: buildMoves(sessions, bestState, reasons),
    trace: trace.slice(0, 80),
    energyHistory,
    elapsedMs: Number((performance.now() - t0).toFixed(2)),
    nodesExplored,
    prunedDomains: 0,
    updatedSessions: bestState,
    remainingConflicts: finalSummary.conflicts,
  };
}
