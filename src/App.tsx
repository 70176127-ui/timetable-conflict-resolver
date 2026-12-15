import { useMemo, useState } from 'react';
import {
  Calendar,
  Cpu,
  GraduationCap,
  Database,
  Plus,
  RotateCcw,
  AlertTriangle,
  Search,
} from 'lucide-react';
import { ConflictLedger } from './components/ConflictLedger';
import { DataManagerView } from './components/DataManagerView';
import { SessionEditorModal } from './components/SessionEditorModal';
import { SolverWorkbench } from './components/SolverWorkbench';
import { StudentScheduleBuilder } from './components/StudentScheduleBuilder';
import { TimetableMatrix } from './components/TimetableMatrix';
import { FALL_2026_METADATA, FALL_2026_SESSIONS } from './data/fall2026Timetable';
import { detectConflicts } from './engine/conflictDetector';
import { CourseSession, DAYS_OF_WEEK, DayOfWeek } from './types/timetable';

type TabId = 'matrix' | 'solver' | 'student' | 'data';

export function App() {
  const [sessions, setSessions] = useState<CourseSession[]>(() =>
    FALL_2026_SESSIONS.map((s) => ({ ...s }))
  );
  const [movedIds, setMovedIds] = useState<Set<string>>(() => new Set());
  const [activeTab, setActiveTab] = useState<TabId>('matrix');
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('Monday');
  const [searchQuery, setSearchQuery] = useState('');
  const [conflictsOnly, setConflictsOnly] = useState(false);

  const [editingSession, setEditingSession] = useState<CourseSession | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const summary = useMemo(() => detectConflicts(sessions, true), [sessions]);

  const conflictsByDay = useMemo(() => {
    const map = new Map<DayOfWeek, number>();
    for (const d of DAYS_OF_WEEK) map.set(d, 0);
    for (const c of summary.conflicts) {
      map.set(c.day, (map.get(c.day) ?? 0) + 1);
    }
    return map;
  }, [summary.conflicts]);

  const stats = useMemo(() => {
    const instructors = new Set(sessions.map((s) => s.instructor));
    const rooms = new Set(sessions.map((s) => s.room));
    const sections = new Set(sessions.flatMap((s) => s.sections));
    return {
      instructors: instructors.size,
      rooms: rooms.size,
      sections: sections.size,
    };
  }, [sessions]);

  const handleSaveSession = (updated: CourseSession) => {
    setSessions((prev) => {
      const exists = prev.some((s) => s.id === updated.id);
      if (exists) {
        return prev.map((s) => (s.id === updated.id ? updated : s));
      }
      return [...prev, updated];
    });
    setEditingSession(null);
    setIsCreatingNew(false);
  };

  const handleDeleteSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    setEditingSession(null);
  };

  const handleApplySolution = (updated: CourseSession[], newlyMoved: string[]) => {
    setSessions(updated);
    setMovedIds(new Set(newlyMoved));
  };

  const handleResetOriginal = () => {
    setSessions(FALL_2026_SESSIONS.map((s) => ({ ...s })));
    setMovedIds(new Set());
  };

  const handleInjectStressConflicts = () => {
    const injected: CourseSession[] = [
      {
        id: `stress-1-${Date.now()}`,
        courseTitle: 'Deep Learning Seminar (Stress Test)',
        sectionLabel: '5th BSRAI Sec A',
        sections: ['5th BSRAI Sec A'],
        instructor: 'Dr. Muhammad Awais',
        day: 'Monday',
        startSlot: 0,
        durationSlots: 3,
        room: 'ITC-303', // clashes with Khalid Arif's Linear Algebra in ITC-303
        isLab: false,
        isOnline: false,
      },
      {
        id: `stress-2-${Date.now()}`,
        courseTitle: 'Reinforcement Learning Lab (Stress Test)',
        sectionLabel: '7th BSES Sec A',
        sections: ['7th BSES Sec A'],
        instructor: 'Mr. Fasih Ullah', // clashes with AI-Driven Security Ops Mon 08:00-11:00
        day: 'Monday',
        startSlot: 1,
        durationSlots: 4,
        room: 'ITLAB E1-307', // clashes with Umaira Ahmad Sial's OOD
        isLab: true,
        isOnline: false,
      },
      {
        id: `stress-3-${Date.now()}`,
        courseTitle: 'Autonomous Systems Workshop (Stress Test)',
        sectionLabel: '3rd BSRAI Sec B',
        sections: ['3rd BSRAI Sec B'],
        instructor: 'Dr. Zafar Iqbal',
        day: 'Friday',
        startSlot: 9,
        durationSlots: 3, // Overlaps Jummah break 13:00-14:00 (slots 10-11)
        room: 'E2-321',
        isLab: false,
        isOnline: false,
      },
    ];
    setSessions((prev) => [...prev, ...injected]);
    setSelectedDay('Monday');
    setActiveTab('matrix');
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <h1 className="brand-title">Chronos CSP</h1>
          <span className="brand-meta">
            {FALL_2026_METADATA.department} · {FALL_2026_METADATA.version}
          </span>
        </div>

        <nav className="nav-tabs" aria-label="Primary Views">
          <button
            type="button"
            className={`nav-tab ${activeTab === 'matrix' ? 'active' : ''}`}
            onClick={() => setActiveTab('matrix')}
          >
            <Calendar size={14} /> Master Timetable
            <span className={`tab-badge ${summary.hardCount === 0 ? 'ok' : ''}`}>
              {summary.hardCount}
            </span>
          </button>

          <button
            type="button"
            className={`nav-tab ${activeTab === 'solver' ? 'active' : ''}`}
            onClick={() => setActiveTab('solver')}
          >
            <Cpu size={14} /> Constraint Solver
          </button>

          <button
            type="button"
            className={`nav-tab ${activeTab === 'student' ? 'active' : ''}`}
            onClick={() => setActiveTab('student')}
          >
            <GraduationCap size={14} /> Student Builder
          </button>

          <button
            type="button"
            className={`nav-tab ${activeTab === 'data' ? 'active' : ''}`}
            onClick={() => setActiveTab('data')}
          >
            <Database size={14} /> Data & Export
          </button>
        </nav>
      </header>

      <main className="main-content">
        {/* Compact KPI Strip */}
        <section className="kpi-grid" aria-label="Schedule Health Metrics">
          <div className={`kpi-card ${summary.hardCount > 0 ? 'danger' : 'ok'}`}>
            <span className="kpi-label">Hard Conflicts</span>
            <span className="kpi-value">{summary.hardCount}</span>
            <span className="kpi-sub">
              {summary.hardCount === 0
                ? 'Schedule is arc-consistent'
                : `${summary.conflictedSessionIds.size} sessions impacted`}
            </span>
          </div>

          <div className="kpi-card">
            <span className="kpi-label">Room & Override Clashes</span>
            <span className="kpi-value">
              {summary.byType.room + summary.byType.room_override}
            </span>
            <span className="kpi-sub">
              {summary.byType.room} direct · {summary.byType.room_override} room-note
            </span>
          </div>

          <div className="kpi-card">
            <span className="kpi-label">Faculty & Section Clashes</span>
            <span className="kpi-value">
              {summary.byType.instructor + summary.byType.section}
            </span>
            <span className="kpi-sub">
              {summary.byType.instructor} faculty · {summary.byType.section} cohort
            </span>
          </div>

          <div className="kpi-card">
            <span className="kpi-label">Soft Penalty Score</span>
            <span className="kpi-value">{summary.softPenalty}</span>
            <span className="kpi-sub">
              {summary.byType.jummah_break} Jummah · late/gap load
            </span>
          </div>

          <div className="kpi-card">
            <span className="kpi-label">Active Entities</span>
            <span className="kpi-value">{sessions.length}</span>
            <span className="kpi-sub">
              {stats.sections} sections · {stats.instructors} faculty · {stats.rooms} rooms
            </span>
          </div>
        </section>

        {activeTab === 'matrix' && (
          <>
            <div className="toolbar no-print">
              <div className="day-pills" role="tablist" aria-label="Day of Week">
                {DAYS_OF_WEEK.map((day) => {
                  const count = conflictsByDay.get(day) ?? 0;
                  return (
                    <button
                      key={day}
                      type="button"
                      className={`day-pill ${selectedDay === day ? 'active' : ''}`}
                      onClick={() => setSelectedDay(day)}
                    >
                      {day}
                      {count > 0 && <span className="day-clash-dot" title={`${count} conflicts`} />}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
                  <Search
                    size={13}
                    style={{ position: 'absolute', left: 9, color: 'var(--ink-faint)' }}
                  />
                  <input
                    className="input"
                    style={{ paddingLeft: 28, width: 230 }}
                    placeholder="Filter course, section, faculty, room..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontSize: 12.5,
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={conflictsOnly}
                    onChange={(e) => setConflictsOnly(e.target.checked)}
                  />
                  Conflicts only
                </label>

                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    setEditingSession(null);
                    setIsCreatingNew(true);
                  }}
                >
                  <Plus size={13} /> Add
                </button>

                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={handleInjectStressConflicts}
                  title="Inject 3 multi-resource conflicts to test the constraint solver"
                >
                  <AlertTriangle size={13} /> Test Clashes
                </button>

                {movedIds.size > 0 && (
                  <button type="button" className="btn btn-sm" onClick={handleResetOriginal}>
                    <RotateCcw size={13} /> Reset v1.9
                  </button>
                )}
              </div>
            </div>

            <div className="master-layout">
              <TimetableMatrix
                day={selectedDay}
                sessions={sessions}
                conflictedSessionIds={summary.conflictedSessionIds}
                movedSessionIds={movedIds}
                searchQuery={searchQuery}
                conflictsOnly={conflictsOnly}
                onSelectSession={(s) => {
                  setIsCreatingNew(false);
                  setEditingSession(s);
                }}
              />

              <ConflictLedger
                conflicts={summary.conflicts}
                selectedDay={selectedDay}
                onJumpToDay={(d) => setSelectedDay(d)}
                onOpenSolver={() => setActiveTab('solver')}
              />
            </div>
          </>
        )}

        {activeTab === 'solver' && (
          <SolverWorkbench
            sessions={sessions}
            onApplySolution={handleApplySolution}
            onResetOriginal={handleResetOriginal}
          />
        )}

        {activeTab === 'student' && <StudentScheduleBuilder sessions={sessions} />}

        {activeTab === 'data' && (
          <DataManagerView
            sessions={sessions}
            onReplaceSessions={(next) => {
              setSessions(next);
              setMovedIds(new Set());
            }}
            onInjectStressConflicts={handleInjectStressConflicts}
            onResetOriginal={handleResetOriginal}
            onOpenNewSession={() => {
              setEditingSession(null);
              setIsCreatingNew(true);
            }}
          />
        )}
      </main>

      {(editingSession || isCreatingNew) && (
        <SessionEditorModal
          session={editingSession}
          isNew={isCreatingNew}
          onClose={() => {
            setEditingSession(null);
            setIsCreatingNew(false);
          }}
          onSave={handleSaveSession}
          onDelete={handleDeleteSession}
        />
      )}
    </div>
  );
}

export default App;
