import { fromMinutes } from '@/models/types';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// 75000 -> "75 000 UZS"
export function formatUZS(amount: number): string {
  const digits = String(amount);
  let result = '';
  for (let i = 0; i < digits.length; i++) {
    if (i > 0 && (digits.length - i) % 3 === 0) result += ' ';
    result += digits[i];
  }
  return result + ' UZS';
}

// Date -> "2026-12-25"
export function toDateText(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return date.getFullYear() + '-' + month + '-' + day;
}

function parseDate(text: string): Date {
  const [year, month, day] = text.split('-').map(Number);
  return new Date(year, month - 1, day);
}

// "2026-12-25" -> "Fri, 25 Dec 2026"
export function formatDate(text: string): string {
  const d = parseDate(text);
  return DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
}

// "2026-12-25" -> "Fri 25 Dec"
export function formatDateShort(text: string): string {
  const d = parseDate(text);
  return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
}

// Today and the next 13 days.
export function nextDays(): string[] {
  const days: string[] = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push(toDateText(d));
  }
  return days;
}

// Every 30 minutes, 11:00 to 22:00 (the restaurant closes at 23:00).
export function allTimes(): string[] {
  const times: string[] = [];
  for (let m = 11 * 60; m <= 22 * 60; m += 30) times.push(fromMinutes(m));
  return times;
}

// Minutes from now until the booking starts (negative if it is in the past).
export function minutesUntil(date: string, time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  const start = parseDate(date);
  start.setHours(hours, minutes, 0, 0);
  return Math.round((start.getTime() - Date.now()) / 60000);
}
