import React, { useMemo, useState } from 'react';
import { Plus, Trash2, CalendarCheck } from 'lucide-react';
import { getCourseOptionsMap, solveStudentSchedule } from '../engine/studentOptimizer';
import {
  CourseSession,
  DAYS_OF_WEEK,
  StudentCourseRequest,
  StudentScheduleCandidate,
} from '../types/timetable';
import { formatSlotRange } from '../utils/time';

interface StudentScheduleBuilderProps {
  sessions: CourseSession[];
}

export const StudentScheduleBuilder: React.FC<StudentScheduleBuilderProps> = ({
  sessions,
}) => {
  const optionsMap = useMemo(() => getCourseOptionsMap(sessions), [sessions]);
  const courseNames = useMemo(
    () => Array.from(optionsMap.keys()).sort((a, b) => a.localeCompare(b)),
    [optionsMap]
  );

  const [requests, setRequests] = useState<StudentCourseRequest[]>(() => [
    { courseTitle: 'Introduction of Artificial Intelligence' },
    { courseTitle: 'Robotic Elements Design' },
    { courseTitle: 'Embedded Software Systems' },
    { courseTitle: 'Object Oriented Design' },
  ]);

  const [candidates, setCandidates] = useState<StudentScheduleCandidate[] | null>(null);
  const [selectedRank, setSelectedRank] = useState(1);

  const handleAddCourse = () => {
    const unused = courseNames.find(
      (c) => !requests.some((r) => r.courseTitle === c)
    );
    if (!unused) return;
    setRequests([...requests, { courseTitle: unused }]);
  };

  const handleSolve = () => {
    const res = solveStudentSchedule(sessions, requests, 8);
    setCandidates(res);
    setSelectedRank(1);
  };

  const activeCandidate =
    candidates?.find((c) => c.rank === selectedRank) ?? candidates?.[0] ?? null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">
            Cross-Section / Retake Student Schedule Resolver
            <span className="tag">Backtracking CSP</span>
          </h2>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-sm" onClick={handleAddCourse}>
              <Plus size={13} /> Add Course
            </button>
            <button
              type="button"
              className="btn btn-accent btn-sm"
              onClick={handleSolve}
              disabled={requests.length === 0}
            >
              <CalendarCheck size={13} /> Find Clash-Free Schedules
            </button>
          </div>
        </div>

        <div className="panel-body">
          <p style={{ marginTop: 0, color: 'var(--ink-muted)', fontSize: 13 }}>
            Select your enrolled and retake courses below. The CSP solver searches across all
            available sections in the Fall 2026 schedule to produce clash-free weekly timetables
            ranked by fewest idle gaps and campus days.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {requests.map((req, idx) => {
              const secMap = optionsMap.get(req.courseTitle);
              const availableSections = secMap ? Array.from(secMap.keys()).sort() : [];

              return (
                <div
                  key={`${req.courseTitle}-${idx}`}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(220px, 1fr) 220px auto',
                    gap: 8,
                    alignItems: 'center',
                  }}
                >
                  <select
                    className="select"
                    value={req.courseTitle}
                    onChange={(e) => {
                      const next = [...requests];
                      next[idx] = { courseTitle: e.target.value };
                      setRequests(next);
                    }}
                  >
                    {courseNames.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>

                  <select
                    className="select"
                    value={req.preferredSection ?? ''}
                    onChange={(e) => {
                      const next = [...requests];
                      next[idx] = {
                        ...req,
                        preferredSection: e.target.value || undefined,
                      };
                      setRequests(next);
                    }}
                  >
                    <option value="">Any Section ({availableSections.length})</option>
                    {availableSections.map((sec) => (
                      <option key={sec} value={sec}>
                        {sec}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => setRequests(requests.filter((_, i) => i !== idx))}
                    aria-label="Remove course"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {candidates !== null && (
        <div className="panel">
          <div className="panel-header">
            <h2 className="panel-title">
              Ranked Clash-Free Solutions
              <span className={`tag ${candidates.length > 0 ? 'ok' : 'danger'}`}>
                {candidates.length} found
              </span>
            </h2>

            {candidates.length > 0 && (
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                {candidates.map((c) => (
                  <button
                    key={c.rank}
                    type="button"
                    className={`day-pill ${c.rank === selectedRank ? 'active' : ''}`}
                    onClick={() => setSelectedRank(c.rank)}
                  >
                    Option #{c.rank} ({c.activeDays}d · {(c.totalIdleSlots * 0.5).toFixed(1)}h gap)
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="panel-body">
            {candidates.length === 0 ? (
              <div style={{ color: 'var(--danger)' }}>
                No clash-free combination exists for these exact course & section constraints. Try
                setting one or more courses to &ldquo;Any Section&rdquo;.
              </div>
            ) : (
              activeCandidate && (
                <div className="week-grid">
                  {DAYS_OF_WEEK.map((day) => {
                    const dayItems = activeCandidate.sessions.filter((s) => s.day === day);
                    return (
                      <div key={day} className="week-col">
                        <div className="week-col-header">
                          {day} ({dayItems.length})
                        </div>
                        <div className="week-col-body">
                          {dayItems.length === 0 ? (
                            <span style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>
                              No classes
                            </span>
                          ) : (
                            dayItems.map((s) => (
                              <div key={s.id} className="student-slot-card">
                                <span
                                  className="mono"
                                  style={{ fontSize: 10.5, color: 'var(--accent)', fontWeight: 600 }}
                                >
                                  {formatSlotRange(s.startSlot, s.durationSlots)}
                                </span>
                                <span style={{ fontSize: 12, fontWeight: 600 }}>
                                  {s.courseTitle}
                                </span>
                                <span
                                  className="mono"
                                  style={{ fontSize: 10.5, color: 'var(--ink-muted)' }}
                                >
                                  {s.sectionLabel} · {s.room}
                                </span>
                                <span style={{ fontSize: 11, color: 'var(--ink-faint)' }}>
                                  {s.instructor}
                                </span>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
};
