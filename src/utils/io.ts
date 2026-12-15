import { CourseSession, DAYS_OF_WEEK, DayOfWeek } from '../types/timetable';
import { formatSlotRange, normalizeInstructor, normalizeRoomName } from './time';

export function exportSessionsToCSV(sessions: CourseSession[]): string {
  const header = [
    'ID',
    'Day',
    'Time',
    'StartSlot',
    'DurationSlots',
    'Room',
    'NotedRoom',
    'CourseTitle',
    'SectionLabel',
    'Instructor',
    'Type',
  ].join(',');

  const escape = (val: string) => `"${val.replace(/"/g, '""')}"`;

  const rows = sessions.map((s) =>
    [
      escape(s.id),
      escape(s.day),
      escape(formatSlotRange(s.startSlot, s.durationSlots)),
      s.startSlot,
      s.durationSlots,
      escape(s.room),
      escape(s.notedRoom ?? ''),
      escape(s.courseTitle),
      escape(s.sectionLabel),
      escape(s.instructor),
      escape(s.isOnline ? 'Online' : s.isLab ? 'Lab' : 'Lecture'),
    ].join(',')
  );

  return [header, ...rows].join('\n');
}

export function exportSessionsToJSON(sessions: CourseSession[]): string {
  return JSON.stringify(sessions, null, 2);
}

function parseCsvLine(line: string): string[] {
  const cells: string[] = [];
  let cur = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        cells.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
  }
  cells.push(cur.trim());
  return cells;
}

export function importSessionsFromText(text: string): CourseSession[] {
  const trimmed = text.trim();
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    const parsed = JSON.parse(trimmed);
    const arr = Array.isArray(parsed) ? parsed : parsed.sessions;
    if (!Array.isArray(arr)) throw new Error('JSON must be an array of sessions.');
    return arr.map((item, idx) => ({
      id: String(item.id || `imp-${idx + 1}`),
      courseTitle: String(item.courseTitle || 'Untitled Course'),
      sections: Array.isArray(item.sections)
        ? item.sections.map(String)
        : [String(item.sectionLabel || 'Sec A')],
      sectionLabel: String(item.sectionLabel || (item.sections?.[0] ?? 'Sec A')),
      instructor: normalizeInstructor(String(item.instructor || 'TBA')),
      day: (DAYS_OF_WEEK.includes(item.day) ? item.day : 'Monday') as DayOfWeek,
      startSlot: Number(item.startSlot ?? 0),
      durationSlots: Math.max(1, Number(item.durationSlots ?? 3)),
      room: normalizeRoomName(String(item.room || 'ITC-303')),
      notedRoom: item.notedRoom ? normalizeRoomName(String(item.notedRoom)) : undefined,
      isLab: Boolean(item.isLab),
      isOnline: Boolean(item.isOnline),
      locked: Boolean(item.locked),
    }));
  }

  // CSV format matching exportSessionsToCSV
  const lines = trimmed.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) throw new Error('CSV must include a header row and at least one session.');

  const out: CourseSession[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    if (cols.length < 10) continue;
    const [id, dayRaw, , startRaw, durRaw, roomRaw, notedRaw, title, secLabel, inst, typeRaw] = cols;
    const day = (DAYS_OF_WEEK.find((d) => d.toLowerCase() === dayRaw.toLowerCase()) || 'Monday') as DayOfWeek;
    out.push({
      id: id || `csv-${i}`,
      day,
      startSlot: Math.max(0, Math.min(19, Number(startRaw) || 0)),
      durationSlots: Math.max(1, Math.min(8, Number(durRaw) || 3)),
      room: normalizeRoomName(roomRaw || 'ITC-303'),
      notedRoom: notedRaw ? normalizeRoomName(notedRaw) : undefined,
      courseTitle: title || 'Untitled Course',
      sectionLabel: secLabel || 'Sec A',
      sections: secLabel.split('+').map((s) => s.trim()).filter(Boolean),
      instructor: normalizeInstructor(inst || 'TBA'),
      isLab: (typeRaw || '').toLowerCase() === 'lab',
      isOnline: (typeRaw || '').toLowerCase() === 'online',
    });
  }
  if (out.length === 0) throw new Error('No valid session rows parsed from CSV.');
  return out;
}
