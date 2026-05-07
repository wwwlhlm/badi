// badi-shared.ts — types, constants, helpers

export type UserId = 'nat' | 'sarah' | 'bill';

export interface User {
  id: UserId;
  name: string;
  short: string;
  color: string;
  light: string;
}

export interface Slot {
  id: string;
  userId: UserId;
  start: number;  // decimal hour, e.g. 9.5 = 09:30
  end: number;
  checkedIn: boolean;
  checkedInAt?: number;
}

export interface Selection {
  start: number;
  end: number;
  userId: UserId;
}

// ─── Users ─────────────────────────────────────────────────────────
export const USERS: User[] = [
  { id: 'nat',   name: 'Nathalie', short: 'N', color: 'oklch(72% 0.14 25)',  light: 'oklch(94% 0.05 25)' },
  { id: 'sarah', name: 'Sarah',    short: 'S', color: 'oklch(78% 0.14 65)',  light: 'oklch(96% 0.05 65)' },
  { id: 'bill',  name: 'Bill',     short: 'B', color: 'oklch(72% 0.10 195)', light: 'oklch(94% 0.04 195)' },
];

export const userById = (id: UserId): User => USERS.find(u => u.id === id)!;

// ─── Day window ────────────────────────────────────────────────────
export const DAY_START = 8;
export const DAY_END   = 22;
export const DAY_HOURS = DAY_END - DAY_START;
export const SLOT_HOURS = 2;

// ─── Time helpers ──────────────────────────────────────────────────
export function snapHour(h: number, step = 0.5): number {
  return Math.max(DAY_START, Math.min(DAY_END - SLOT_HOURS, Math.round(h / step) * step));
}

export function fmtHour(h: number): string {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

// ─── Tachometer mapping ─────────────────────────────────────────────
// 8h = -135° from top, 22h = +135° from top. 270° sweep, 90° gap at bottom.
export function sunHourToAngleDeg(h: number): number {
  const t = (h - DAY_START) / DAY_HOURS;  // 0..1
  const fromTop = -135 + t * 270;          // -135..+135 from top, clockwise
  return fromTop - 90;                     // convert to math angle (0=right, CCW positive)
}

export function sunAngleToHour(mathDeg: number): number {
  let fromTop = mathDeg + 90;
  while (fromTop > 180)  fromTop -= 360;
  while (fromTop < -180) fromTop += 360;
  fromTop = Math.max(-135, Math.min(135, fromTop));
  const t = (fromTop + 135) / 270;
  return DAY_START + t * DAY_HOURS;
}

// ─── Geometry ──────────────────────────────────────────────────────
export function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = deg * Math.PI / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export function arcPath(
  cx: number, cy: number, r: number,
  startDeg: number, endDeg: number
): string {
  const start = polar(cx, cy, r, startDeg);
  const end   = polar(cx, cy, r, endDeg);
  const sweep = ((endDeg - startDeg) % 360 + 360) % 360;
  const largeArc = sweep > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

// ─── Conflict detection ────────────────────────────────────────────
export function hasConflict(sel: { start: number; end: number }, slot: Slot): boolean {
  return !(sel.end <= slot.start || sel.start >= slot.end);
}

// ─── Demo data ─────────────────────────────────────────────────────
export const TODAY_SLOTS_INIT: Slot[] = [
  { id: 's1', userId: 'nat',   start: 9.5,  end: 11.5, checkedIn: true,  checkedInAt: 9.6 },
  { id: 's2', userId: 'sarah', start: 14,   end: 16,   checkedIn: false },
];

export const HISTORY = [
  { date: 'Mi · 24. Apr', userId: 'nat'   as UserId, start: 7,  end: 9,  temp: 21 },
  { date: 'Di · 23. Apr', userId: 'sarah' as UserId, start: 12, end: 14, temp: 22 },
  { date: 'Mo · 22. Apr', userId: 'bill'  as UserId, start: 17, end: 19, temp: 23 },
  { date: 'Mo · 22. Apr', userId: 'nat'   as UserId, start: 8,  end: 10, temp: 20 },
  { date: 'So · 21. Apr', userId: 'sarah' as UserId, start: 11, end: 13, temp: 19 },
  { date: 'Sa · 20. Apr', userId: 'bill'  as UserId, start: 15, end: 17, temp: 22 },
  { date: 'Fr · 19. Apr', userId: 'nat'   as UserId, start: 18, end: 20, temp: 24 },
];

export const VISITS_THIS_WEEK: Record<UserId, number> = { nat: 4, sarah: 6, bill: 3 };

// ─── Theme ─────────────────────────────────────────────────────────
export const sundialTheme = {
  bg:          '#FFE8C8',
  bgDeep:      '#FFB97A',
  text:        '#3D2817',
  textMuted:   'rgba(61,40,23,0.6)',
  textSubtle:  'rgba(61,40,23,0.4)',
  surface:     'rgba(255,255,255,0.55)',
  border:      'rgba(61,40,23,0.12)',
  accent:      'oklch(72% 0.16 50)',
  trackColor:  'rgba(61,40,23,0.2)',
  tickColor:   'rgba(61,40,23,0.5)',
  textColor:   '#3D2817',
  nowColor:    '#dc2626',
  waterTop:    '#FFF6E0',
  waterBottom: '#FFD8A0',
  buttonText:  '#FFF1D6',
};
