import React, { useState } from 'react';
import { X, Trash2, Lock, Unlock } from 'lucide-react';
import { ROOMS_CATALOG } from '../data/fall2026Timetable';
import {
  CourseSession,
  DAYS_OF_WEEK,
  DayOfWeek,
  TIME_SLOTS,
  TOTAL_SLOTS,
} from '../types/timetable';
import { slotToTime } from '../utils/time';

interface SessionEditorModalProps {
  session: CourseSession | null;
  isNew?: boolean;
  onClose: () => void;
  onSave: (updated: CourseSession) => void;
  onDelete?: (id: string) => void;
}

export const SessionEditorModal: React.FC<SessionEditorModalProps> = ({
  session,
  isNew = false,
  onClose,
  onSave,
  onDelete,
}) => {
  const [draft, setDraft] = useState<CourseSession>(() =>
    session ?? {
      id: `custom-${Date.now()}`,
      courseTitle: '',
      sectionLabel: '1st BSRAI Sec A',
      sections: ['1st BSRAI Sec A'],
      instructor: '',
      day: 'Monday',
      startSlot: 0,
      durationSlots: 3,
      room: 'ITC-303',
      isLab: false,
      isOnline: false,
      locked: false,
    }
  );

  const roomOptions = Array.from(
    new Set([...ROOMS_CATALOG.map((r) => r.id), draft.room])
  ).sort();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sections = draft.sectionLabel
      .split('+')
      .map((s) => s.trim())
      .filter(Boolean);
    onSave({
      ...draft,
      courseTitle: draft.courseTitle.trim() || 'Untitled Course',
      instructor: draft.instructor.trim() || 'TBA',
      sections: sections.length > 0 ? sections : [draft.sectionLabel.trim() || 'Sec A'],
      durationSlots: Math.min(draft.durationSlots, TOTAL_SLOTS - draft.startSlot),
      notedRoom: draft.notedRoom?.trim() || undefined,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <h3 className="panel-title">
            {isNew ? 'Add Course Session' : 'Inspect / Edit Session'}
            <span className="tag mono">{draft.id}</span>
          </h3>
          <button type="button" className="btn btn-sm" onClick={onClose}>
            <X size={14} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="panel-body">
          <div className="form-grid">
            <div className="field full">
              <label>Course Title</label>
              <input
                className="input"
                value={draft.courseTitle}
                onChange={(e) => setDraft({ ...draft, courseTitle: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label>Section(s) (use + for merged)</label>
              <input
                className="input"
                value={draft.sectionLabel}
                onChange={(e) => setDraft({ ...draft, sectionLabel: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label>Instructor</label>
              <input
                className="input"
                value={draft.instructor}
                onChange={(e) => setDraft({ ...draft, instructor: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label>Day</label>
              <select
                className="select"
                value={draft.day}
                onChange={(e) => setDraft({ ...draft, day: e.target.value as DayOfWeek })}
              >
                {DAYS_OF_WEEK.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label>Room</label>
              <select
                className="select"
                value={draft.room}
                onChange={(e) => setDraft({ ...draft, room: e.target.value })}
              >
                {roomOptions.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label>Start Time</label>
              <select
                className="select mono"
                value={draft.startSlot}
                onChange={(e) => setDraft({ ...draft, startSlot: Number(e.target.value) })}
              >
                {TIME_SLOTS.map((label, idx) => (
                  <option key={label} value={idx}>
                    {slotToTime(idx)} (slot {idx})
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label>Duration</label>
              <select
                className="select mono"
                value={draft.durationSlots}
                onChange={(e) => setDraft({ ...draft, durationSlots: Number(e.target.value) })}
              >
                {[1, 2, 3, 4, 5, 6].map((d) => (
                  <option key={d} value={d}>
                    {d * 0.5} hrs ({d} slots)
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label>Override Note Room (optional)</label>
              <input
                className="input"
                placeholder="e.g. E2-304"
                value={draft.notedRoom ?? ''}
                onChange={(e) => setDraft({ ...draft, notedRoom: e.target.value })}
              />
            </div>

            <div className="field">
              <label>Session Flags</label>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', paddingTop: 6 }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4, textTransform: 'none', color: 'var(--ink)' }}>
                  <input
                    type="checkbox"
                    checked={draft.isLab}
                    onChange={(e) => setDraft({ ...draft, isLab: e.target.checked })}
                  />
                  Lab
                </label>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4, textTransform: 'none', color: 'var(--ink)' }}>
                  <input
                    type="checkbox"
                    checked={draft.isOnline}
                    onChange={(e) => setDraft({ ...draft, isOnline: e.target.checked })}
                  />
                  Online
                </label>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setDraft({ ...draft, locked: !draft.locked })}
                >
                  {draft.locked ? <Lock size={12} /> : <Unlock size={12} />}
                  {draft.locked ? 'Locked' : 'Pin'}
                </button>
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 18,
              paddingTop: 14,
              borderTop: '1px solid var(--border)',
            }}
          >
            {!isNew && onDelete ? (
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => onDelete(draft.id)}
              >
                <Trash2 size={14} /> Delete
              </button>
            ) : (
              <span />
            )}

            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {isNew ? 'Add Session' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
