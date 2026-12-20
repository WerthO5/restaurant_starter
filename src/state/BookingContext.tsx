import { createContext, ReactNode, useContext, useState } from 'react';

import { findMenuItem, tables } from '@/data/menu';
import { allTimes, minutesUntil, toDateText } from '@/lib/format';
import {
  Booking,
  Customer,
  isFree,
  OrderItem,
  PreOrder,
  Table,
  toMinutes,
} from '@/models/types';

// Bookings live in memory only (tech-stack.md): they disappear when the app closes.

export type Slot = { date: string; time: string; guests: number };

// The guest using this phone. There is no login in the first version.
const me: Customer = { name: 'Guest', phone: '+998 90 000 00 00' };

// Other guests' bookings, so that the "no free table" case can really happen.
// The next Saturday 19:00 is full; the next Friday 19:00 has only one 4-seat table left.
function makeBusyBookings(): Booking[] {
  const other: Customer = { name: 'Other guest', phone: '+998 91 111 11 11' };
  const result: Booking[] = [];
  const day = new Date();
  for (let i = 0; i < 14; i++) {
    const weekday = day.getDay();
    const date = toDateText(day);
    if (weekday === 6 || weekday === 5) {
      for (const table of tables) {
        if (weekday === 5 && table.number === 3) continue; // Friday: table 3 stays free
        result.push({
          id: 'busy-' + date + '-' + table.number,
          confirmationNumber: 'SRK-0000',
          customer: other,
          table,
          date,
          time: '19:00',
          guests: table.seats,
          status: 'confirmed',
          preOrder: null,
        });
      }
    }
    day.setDate(day.getDate() + 1);
  }
  return result;
}

type BookingContextValue = {
  slot: Slot | null;
  draftQuantities: Record<string, number>;
  myBookings: Booking[];
  lastBooking: Booking | null;
  setSlot: (slot: Slot | null) => void;
  findTable: (slot: Slot) => Table | null;
  suggestTimes: (slot: Slot) => string[];
  canPreOrder: (slot: Slot) => boolean;
  setDraftQuantity: (menuItemId: string, quantity: number) => void;
  addToDraft: (menuItemId: string, quantity: number) => void;
  confirmBooking: () => Booking | null;
  cancelBooking: (id: string) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [slot, setSlot] = useState<Slot | null>(null);
  const [draftQuantities, setDraftQuantities] = useState<Record<string, number>>({});
  const [bookings, setBookings] = useState<Booking[]>(makeBusyBookings);
  const [lastBooking, setLastBooking] = useState<Booking | null>(null);
  const [counter, setCounter] = useState(1042);

  // Smallest free table with enough seats (BookingService.findFreeTable)
  function findTable(wanted: Slot): Table | null {
    const candidates = tables
      .filter((t) => t.seats >= wanted.guests)
      .sort((a, b) => a.seats - b.seats);
    return candidates.find((t) => isFree(t, bookings, wanted.date, wanted.time)) ?? null;
  }

  // The two free times closest to the wanted time on the same day.
  function suggestTimes(wanted: Slot): string[] {
    return allTimes()
      .filter((time) => minutesUntil(wanted.date, time) > 0)
      .filter((time) => findTable({ ...wanted, time }) !== null)
      .sort(
        (a, b) =>
          Math.abs(toMinutes(a) - toMinutes(wanted.time)) -
          Math.abs(toMinutes(b) - toMinutes(wanted.time)),
      )
      .slice(0, 2)
      .sort();
  }

  // The kitchen needs the pre-order at least 2 hours before the booking (Malika).
  function canPreOrder(wanted: Slot): boolean {
    return minutesUntil(wanted.date, wanted.time) >= 120;
  }

  function setDraftQuantity(menuItemId: string, quantity: number) {
    setDraftQuantities((old) => {
      const copy = { ...old };
      if (quantity <= 0) delete copy[menuItemId];
      else copy[menuItemId] = quantity;
      return copy;
    });
  }

  function addToDraft(menuItemId: string, quantity: number) {
    setDraftQuantities((old) => ({ ...old, [menuItemId]: (old[menuItemId] ?? 0) + quantity }));
  }

  function confirmBooking(): Booking | null {
    if (!slot) return null;
    const table = findTable(slot);
    if (!table) return null;

    // Build the pre-order from the draft (only if allowed and not empty).
    const items: OrderItem[] = [];
    if (canPreOrder(slot)) {
      for (const id of Object.keys(draftQuantities)) {
        const menuItem = findMenuItem(id);
        if (menuItem) items.push({ menuItem, quantity: draftQuantities[id] });
      }
    }
    const preOrder: PreOrder | null = items.length > 0 ? { items } : null;

    const booking: Booking = {
      id: 'booking-' + counter,
      confirmationNumber: 'SRK-' + counter,
      customer: me,
      table,
      date: slot.date,
      time: slot.time,
      guests: slot.guests,
      status: 'confirmed',
      preOrder,
    };
    setBookings([...bookings, booking]);
    setCounter(counter + 1);
    setLastBooking(booking);
    setSlot(null);
    setDraftQuantities({});
    return booking;
  }

  function cancelBooking(id: string) {
    setBookings((old) => old.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b)));
  }

  const myBookings = bookings
    .filter((b) => b.customer.phone === me.phone)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  return (
    <BookingContext.Provider
      value={{
        slot,
        draftQuantities,
        myBookings,
        lastBooking,
        setSlot,
        findTable,
        suggestTimes,
        canPreOrder,
        setDraftQuantity,
        addToDraft,
        confirmBooking,
        cancelBooking,
      }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const value = useContext(BookingContext);
  if (!value) throw new Error('useBooking must be used inside BookingProvider');
  return value;
}
