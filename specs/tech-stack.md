# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs) | Comes with the default Expo template; one tab per area, a Stack inside each tab |
| Data | Mock data in TypeScript files (`src/data/menu.ts`), no server yet | The menu (7 dishes, 3 categories) and the 8 tables are written by hand |
| Saving bookings | In memory only (React context in `src/state/BookingContext.tsx`) | Simplest; bookings disappear when the app closes. AsyncStorage is a later decision |
| Styling | React Native `StyleSheet`; theme in `src/constants/theme.ts` | Warm palette (cream, brick red, gold); buttons at least 56 px high; text 18 pt; no extra UI library |

## Data model
The data model follows the class diagram in `docs/uml/` and lives in `src/models/types.ts`:
- `Customer` — name, phone
- `Table` — number, seats
- `Booking` — id, confirmationNumber, customer, table, date, time, guests, status, preOrder
- `BookingStatus` — `requested`, `confirmed`, `cancelled`
- `PreOrder` — items (one or more `OrderItem`); a booking has at most one
- `OrderItem` — menuItem, quantity
- `MenuItem` — id, name, category, price (UZS), prepTime (minutes), description, emoji

Methods from the diagram are small functions: `subtotal`, `total`, `startCookingTime`, `isFree`.
Dates are text `"YYYY-MM-DD"`, times are text `"HH:MM"`. A booking keeps its table for 2 hours.

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.
- Check: `npx tsc --noEmit`

## What we are not using
- No backend server or database in the first version
- No icon library (emoji in tab bar), no date-picker library (chips), no state library (React context)
- No typed routes (`typedRoutes` is off in `app.json`), to keep the first version simple
