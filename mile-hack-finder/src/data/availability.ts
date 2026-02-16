import type { CabinClass } from '../types';

export type AvailabilityStatus = 'available' | 'waitlist' | 'unavailable';

export interface SeatAvailability {
  date: string;
  from: string;
  to: string;
  cabinClass: CabinClass;
  status: AvailabilityStatus;
  seatsLeft?: number;
}

/**
 * 空席情報のモックデータを生成
 *
 * 実際のアプリでは ANA の空席照会ページをスクレイピングするか、
 * ExpertFlyer等の外部APIを利用する想定
 */
export function generateMockAvailability(
  from: string,
  to: string,
  cabinClass: CabinClass,
  startDate: Date,
  days: number = 30
): SeatAvailability[] {
  const results: SeatAvailability[] = [];
  const seed = hashCode(`${from}-${to}-${cabinClass}`);

  for (let i = 0; i < days; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);

    const dayOfWeek = date.getDay();
    const dateStr = formatDate(date);

    // 曜日・クラスによってリアルな空席パターンを生成
    const availability = getRealisticAvailability(cabinClass, dayOfWeek, seed + i);

    results.push({
      date: dateStr,
      from,
      to,
      cabinClass,
      ...availability,
    });
  }

  return results;
}

function getRealisticAvailability(
  cabinClass: CabinClass,
  dayOfWeek: number,
  seed: number
): { status: AvailabilityStatus; seatsLeft?: number } {
  const rand = pseudoRandom(seed);

  // ファースト・ビジネスは空席が少ない
  // 週末は混雑
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 5 || dayOfWeek === 6;

  let availableChance: number;
  let waitlistChance: number;

  switch (cabinClass) {
    case 'F':
      availableChance = isWeekend ? 0.1 : 0.2;
      waitlistChance = 0.3;
      break;
    case 'C':
      availableChance = isWeekend ? 0.2 : 0.4;
      waitlistChance = 0.3;
      break;
    case 'PY':
      availableChance = isWeekend ? 0.35 : 0.55;
      waitlistChance = 0.25;
      break;
    case 'Y':
      availableChance = isWeekend ? 0.5 : 0.75;
      waitlistChance = 0.15;
      break;
  }

  if (rand < availableChance) {
    const seatsLeft = cabinClass === 'F' ? 1 : cabinClass === 'C' ? Math.ceil(rand * 4) : Math.ceil(rand * 9);
    return { status: 'available', seatsLeft };
  } else if (rand < availableChance + waitlistChance) {
    return { status: 'waitlist' };
  } else {
    return { status: 'unavailable' };
  }
}

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getStatusLabel(status: AvailabilityStatus): string {
  switch (status) {
    case 'available': return '空席あり';
    case 'waitlist': return 'キャンセル待ち';
    case 'unavailable': return '空席なし';
  }
}

export function getStatusColor(status: AvailabilityStatus): string {
  switch (status) {
    case 'available': return 'text-green-600 bg-green-50';
    case 'waitlist': return 'text-yellow-600 bg-yellow-50';
    case 'unavailable': return 'text-red-400 bg-red-50';
  }
}
