import React from 'react';
import { AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';
import { Conflict, ConflictType, DayOfWeek } from '../types/timetable';
import { formatSlotRange } from '../utils/time';

interface ConflictLedgerProps {
  conflicts: Conflict[];
  selectedDay: DayOfWeek;
  onJumpToDay: (day: DayOfWeek) => void;
  onOpenSolver: () => void;
}

const TYPE_LABELS: Record<ConflictType, string> = {
  room: 'ROOM CLASH',
  room_override: 'OVERRIDE CLASH',
  instructor: 'FACULTY CLASH',
  section: 'SECTION CLASH',
  jummah_break: 'JUMMAH BREAK',
};

export const ConflictLedger: React.FC<ConflictLedgerProps> = ({
  conflicts,
  selectedDay,
  onJumpToDay,
  onOpenSolver,
}) => {
  return (
    <aside className="panel">
      <div className="panel-header">
        <h2 className="panel-title">
          {conflicts.length > 0 ? (
            <AlertTriangle size={16} color="var(--danger)" />
          ) : (
            <CheckCircle2 size={16} color="var(--ok)" />
          )}
          Conflict Ledger
          <span className={`tag ${conflicts.length > 0 ? 'danger' : 'ok'}`}>
            {conflicts.length}
          </span>
        </h2>
        {conflicts.length > 0 && (
          <button type="button" className="btn btn-accent btn-sm" onClick={onOpenSolver}>
            Resolve with AI <ArrowRight size={13} />
          </button>
        )}
      </div>

      {conflicts.length === 0 ? (
        <div className="panel-body" style={{ color: 'var(--ok)', fontSize: '13px' }}>
          All constraints satisfied. Zero room, faculty, section, or Jummah break clashes remain.
        </div>
      ) : (
        <div className="conflict-list">
          {conflicts.map((c) => (
            <div key={c.id} className="conflict-item">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                <span className={`tag ${c.type === 'room_override' ? 'warn' : 'danger'}`}>
                  {TYPE_LABELS[c.type]}
                </span>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onJumpToDay(c.day)}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    borderColor: c.day === selectedDay ? 'var(--ink)' : undefined,
                  }}
                >
                  {c.day.slice(0, 3)} {formatSlotRange(c.overlapStartSlot, c.overlapEndSlot - c.overlapStartSlot)}
                </button>
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--ink)' }}>{c.description}</div>
              <div className="mono" style={{ fontSize: '11px', color: 'var(--ink-muted)' }}>
                Resource: {c.resource}
              </div>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
};
