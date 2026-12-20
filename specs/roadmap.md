# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own.

## Phase 1 — Home screen
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with photo, name and price in UZS
- [x] Dish details screen

## Phase 3 — Book a table
- [x] Booking state: slot (date, time, guests), tables, `isFree`, `findTable` (sequence diagram: findFreeTable → isFree)
- [x] "Book a table" screen: date, time, guests, "Find a table" button
- [x] Table found: "Table available" and a button to continue
- [x] No free table: suggest the two closest free times

## Phase 4 — Pre-order
- [x] "Add to pre-order" on the dish details screen
- [x] Pre-order screen: dishes with + / − quantities, total in UZS, kitchen start time
- [x] Pre-order is optional; locked when the booking is less than 2 hours away
- [x] "Confirm booking" creates the booking and the pre-order, and a confirmation number
- [x] "Booking confirmed" screen

## Phase 5 — My Bookings
- [x] List of the guest's bookings with status, guests, pre-order total
- [x] Cancel a booking (with a question); the table becomes free again

Later (not planned yet): online payment, reviews, loyalty points, saving bookings on the phone
(AsyncStorage), real photos, a screen for the kitchen, name and phone of the guest.
