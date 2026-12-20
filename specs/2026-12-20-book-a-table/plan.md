# Plan: book-a-table

1. `Table`, `Booking`, `BookingStatus` types and `isFree` (`src/models/types.ts`); 8 mock tables.
2. `BookingContext`: slot, `findTable` (smallest free table with enough seats), `suggestTimes` (two closest free times).
3. Mock busy bookings: the next Saturday 19:00 is full; the next Friday 19:00 has one 4-seat table left.
4. Screen `home/book`: date chips (14 days), time chips (11:00–22:00 every 30 min), guests stepper 1–8, "Find a table".
5. Result box: "Table available" + "Continue to pre-order", or "No free table" + suggested times.
