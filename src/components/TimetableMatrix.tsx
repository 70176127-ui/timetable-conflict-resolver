import React from 'react';
import { Lock } from 'lucide-react';
import {
  CourseSession,
  DayOfWeek,
  TIME_SLOTS,
  TOTAL_SLOTS,
} from '../types/timetable';
import { formatSlotRange } from '../utils/time';

interface TimetableMatrixProps {
  day: DayOfWeek;
  sessions: CourseSession[];
  conflictedSessionIds: Set<string>;
  movedSessionIds: Set<string>;
  searchQuery: string;
  conflictsOnly: boolean;
  onSelectSession: (session: CourseSession) => void;
}

export const TimetableMatrix: React.FC<TimetableMatrixProps> = ({
  day,
  sessions,
  conflictedSessionIds,
  movedSessionIds,
  searchQuery,
  conflictsOnly,
  onSelectSession,
}) => {
  const q = searchQuery.trim().toLowerCase();

  const daySessions = sessions.filter((s) => {
    if (s.day !== day) return false;
    if (conflictsOnly && !conflictedSessionIds.has(s.id)) return false;
    if (!q) return true;
    return (
      s.courseTitle.toLowerCase().includes(q) ||
      s.sectionLabel.toLowerCase().includes(q) ||
      s.instructor.toLowerCase().includes(q) ||
      s.room.toLowerCase().includes(q) ||
      (s.notedRoom?.toLowerCase().includes(q) ?? false)
    );
  });

  const roomMap = new Map<string, CourseSession[]>();
  for (const s of daySessions) {
    const arr = roomMap.get(s.room);
    if (arr) arr.push(s);
    else roomMap.set(s.room, [s]);
  }

  const rooms = Array.from(roomMap.keys()).sort((a, b) => a.localeCompare(b));

  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">
          {day} Room × Time Matrix
          <span className="tag">{daySessions.length} sessions</span>
          <span className="tag">{rooms.length} active rooms</span>
        </h2>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', fontSize: '11.5px' }}>
          <span className="tag danger">Crimson border = Conflict</span>
          <span className="tag ok">Green = AI Relocated</span>
          <span className="tag warn">Amber bar = Room override note</span>
        </div>
      </div>

      {rooms.length === 0 ? (
        <div className="panel-body" style={{ color: 'var(--ink-muted)', textAlign: 'center', padding: '40px 16px' }}>
          No sessions match the current filters on {day}.
        </div>
      ) : (
        <div className="matrix-scroll">
          <table className="matrix-table">
            <thead>
              <tr>
                <th className="room-col">Room / Lab</th>
                {TIME_SLOTS.map((slot) => (
                  <th key={slot}>{slot.replace('-', '\n')}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => {
                const rowSessions = roomMap.get(room) ?? [];
                const sample = rowSessions[0];
                const kindLabel = sample?.isOnline
                  ? 'ONLINE'
                  : sample?.isLab
                    ? 'LAB'
                    : 'LECTURE';

                return (
                  <tr key={room}>
                    <th className="room-cell">
                      {room}
                      <span className="room-kind-tag">{kindLabel}</span>
                    </th>
                    <td colSpan={TOTAL_SLOTS}>
                      <div
                        className={`matrix-row-track ${
                          day === 'Friday' ? 'jummah-band' : ''
                        }`}
                      >
                        {rowSessions.map((s) => {
                          const leftPct = (s.startSlot / TOTAL_SLOTS) * 100;
                          const widthPct = (s.durationSlots / TOTAL_SLOTS) * 100;
                          const isConflicted = conflictedSessionIds.has(s.id);
                          const isMoved = movedSessionIds.has(s.id);

                          const classes = [
                            'session-block',
                            s.isOnline ? 'online' : s.isLab ? 'lab' : '',
                            isConflicted ? 'conflicted' : '',
                            !isConflicted && isMoved ? 'moved' : '',
                            s.notedRoom ? 'has-note' : '',
                          ]
                            .filter(Boolean)
                            .join(' ');

                          return (
                            <button
                              key={s.id}
                              type="button"
                              className={classes}
                              style={{
                                left: `calc(${leftPct}% + 2px)`,
                                width: `calc(${widthPct}% - 4px)`,
                              }}
                              onClick={() => onSelectSession(s)}
                              title={`${s.courseTitle} | ${s.sectionLabel} | ${s.instructor} | ${formatSlotRange(s.startSlot, s.durationSlots)}${s.notedRoom ? ` | Note: ${s.notedRoom}` : ''}`}
                            >
                              <div className="session-title">
                                {s.locked && (
                                  <Lock
                                    size={10}
                                    style={{ display: 'inline', marginRight: 3, verticalAlign: 'middle' }}
                                  />
                                )}
                                {s.courseTitle}
                              </div>
                              <div className="session-meta">
                                {s.sectionLabel} · {s.instructor.replace(/^(Mr\.|Ms\.|Dr\.|Col\.|Hafiz)\s+/, '')}
                                {s.notedRoom ? ` · (${s.notedRoom})` : ''}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
