// The data model follows the class diagram in docs/uml/class-diagram.png.
// Dates are text like "2026-12-25", times are text like "19:00".

export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export type MenuItem = {
  id: string;
  name: string;
  category: 'Main' | 'Salads' | 'Drinks';
  price: number; // UZS
  prepTime: number; // minutes
  description: string;
  emoji: string; // stands in for the photo
};

export type Customer = {
  name: string;
  phone: string;
};

export type Table = {
  number: number;
  seats: number;
};

export type OrderItem = {
  menuItem: MenuItem;
  quantity: number;
};

export type PreOrder = {
  items: OrderItem[];
};

export type Booking = {
  id: string;
  confirmationNumber: string;
  customer: Customer;
  table: Table;
  date: string;
  time: string;
  guests: number;
  status: BookingStatus;
  preOrder: PreOrder | null; // a booking has at most one pre-order
};

// ---- Methods from the class diagram, written as small functions ----

// "19:00" -> 1140 minutes after midnight
export function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

// 1080 -> "18:00"
export function fromMinutes(total: number): string {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  return String(hours).padStart(2, '0') + ':' + String(minutes).padStart(2, '0');
}

// OrderItem.subtotal()
export function subtotal(item: OrderItem): number {
  return item.menuItem.price * item.quantity;
}

// PreOrder.total()
export function total(preOrder: PreOrder): number {
  return preOrder.items.reduce((sum, item) => sum + subtotal(item), 0);
}

// PreOrder.startCookingTime(): the dish that takes longest sets the start.
export function startCookingTime(preOrder: PreOrder, bookingTime: string): string {
  const longest = Math.max(...preOrder.items.map((item) => item.menuItem.prepTime));
  return fromMinutes(toMinutes(bookingTime) - longest);
}

// A booking keeps its table for 2 hours.
export const BOOKING_MINUTES = 120;

// Table.isFree(date, time): no active booking of this table at about this time.
export function isFree(table: Table, bookings: Booking[], date: string, time: string): boolean {
  return !bookings.some(
    (b) =>
      b.table.number === table.number &&
      b.status !== 'cancelled' &&
      b.date === date &&
      Math.abs(toMinutes(b.time) - toMinutes(time)) < BOOKING_MINUTES,
  );
}
