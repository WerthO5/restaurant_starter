# Plan: pre-order

1. `PreOrder`, `OrderItem`, `subtotal`, `total`, `startCookingTime` (`src/models/types.ts`).
2. Draft quantities in `BookingContext`; "Add to pre-order" on the dish screen.
3. Screen `home/preorder`: booking summary, dishes with + / −, total, kitchen start time, "+ Add more dishes".
4. `canPreOrder`: false when the booking starts in less than 2 hours.
5. `confirmBooking` creates the Booking (status confirmed) and the PreOrder, with number SRK-1042, SRK-1043…
6. Screen `home/confirmed`: confirmation number, table, date, pre-order, total.
