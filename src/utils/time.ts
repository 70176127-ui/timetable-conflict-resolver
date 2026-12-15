import { CourseSession, DayOfWeek, TOTAL_SLOTS } from '../types/timetable';

export function slotToTime(slot: number): string {
  const totalMinutes = 8 * 60 + slot * 30;
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function formatSlotRange(startSlot: number, durationSlots: number): string {
  return `${slotToTime(startSlot)}–${slotToTime(startSlot + durationSlots)}`;
}

export function sessionsOverlap(a: CourseSession, b: CourseSession): boolean {
  if (a.day !== b.day) return false;
  const aEnd = a.startSlot + a.durationSlots;
  const bEnd = b.startSlot + b.durationSlots;
  return a.startSlot < bEnd && b.startSlot < aEnd;
}

export function getOverlapRange(
  a: CourseSession,
  b: CourseSession
): { start: number; end: number } {
  return {
    start: Math.max(a.startSlot, b.startSlot),
    end: Math.min(a.startSlot + a.durationSlots, b.startSlot + b.durationSlots),
  };
}

export function normalizeRoomName(raw: string): string {
  const s = raw
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/^IT\s*LAB/i, 'ITLAB')
    .replace(/^IT\s+Lab/i, 'ITLAB')
    .replace(/^Lab\s+/i, '')
    .trim();

  const lower = s.toLowerCase();
  if (lower.includes('zoom') || lower.includes('online')) return 'Online (Zoom)';
  if (lower.includes('shahida') || lower.includes('502')) return 'AI Lab 502 (Shahida Hall)';
  if (lower.includes('e1-205') || lower.includes('e1 205')) return 'ITLAB E1-205';
  if (lower.includes('e1-206') || lower.includes('e1 206')) return 'ITLAB E1-206';
  if (lower.includes('e1-307')) return 'ITLAB E1-307';
  if (lower.includes('e2-502')) return 'ITLAB E2-502';
  if (lower.includes('e2-507')) return 'ITLAB E2-507';
  if (lower.includes('e2-504') && lower.includes('itlab')) return 'ITLAB E2-504';
  if (lower.includes('e2-209')) return 'IT Lab E2-209';
  if (lower.includes('e1-105')) return 'Electro & Communi LAB E1-105';
  if (lower.includes('e1-404')) return 'Project LAB E1-404';
  if (lower.includes('e1-401') || lower.includes('electronics lab 401'))
    return 'Electronics & Embedded Lab E1-401';
  if (lower.includes('e1-104')) return 'Machine LAB E1-104';
  if (lower.includes('e1-308')) return 'Project LAB E1-308';
  if (lower.includes('e2-110')) return 'Mechanics LAB E2-110';
  if (lower.includes('e1-107') || lower.includes('e1 lab 107'))
    return 'Electrical Circuits Lab E1-107';
  if (lower.includes('e1-106')) return 'Embedded Systems LAB E1-106';
  if (lower.includes('e1-305')) return 'Power System LAB E1-305';
  if (lower.includes('e1-501')) return 'ITLAB Mini E1-501';
  return s;
}

export function normalizeInstructor(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/^MS\.\s+Ms\.\s+/i, 'Ms. ')
    .replace(/Mr\.\s+M\s+Ajmad\s+Khan/i, 'Mr. M Amjad Khan')
    .replace(/Mr\.\s+M\s+Amjad\s+Khan/i, 'Mr. M Amjad Khan')
    .replace(/Mr\.\s+Amjad\s+Khan/i, 'Mr. M Amjad Khan')
    .replace(/Mr\.\s+Atique\s+ur\s+Rahman/i, 'Mr. Atique ur Rehman')
    .replace(/Mr\.\s+Ali\s+Hassan\s+Shahrazi/i, 'Mr. Ali Hassan Sherazi')
    .replace(/Mr\.\s+Sikanadar\s+Hayat/i, 'Mr. Sikandar Hayat')
    .replace(/Mr\.\s+Tahir\s+Akram/i, 'Dr. Tahir Akram')
    .replace(/Samawal\s+Razi/i, 'Ms. Samawal Razi')
    .replace(/^Ms\.\s+Ms\.\s+/i, 'Ms. ')
    .replace(/^Faheem\s+Ur\s+Rehman/i, 'Mr. Faheem Ur Rehman');
}

export function isValidSlotRange(startSlot: number, durationSlots: number): boolean {
  return startSlot >= 0 && durationSlots > 0 && startSlot + durationSlots <= TOTAL_SLOTS;
}

export function overlapsJummahBreak(day: DayOfWeek, startSlot: number, durationSlots: number): boolean {
  if (day !== 'Friday') return false;
  // Jummah Break is 13:00-14:00 (slots 10 and 11)
  const endSlot = startSlot + durationSlots;
  return startSlot < 12 && 10 < endSlot;
}
