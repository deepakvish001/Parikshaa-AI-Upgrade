**Add a Cancel button to each coming booking and finish `cancelBooking`** so that donors can cancel their own bookings, and nobody else's.

**In `app/page.tsx`**, every booking to come gets a button **Cancel**. Its accessible name also holds the time, for example `Cancel Sunday 16:00`, so that two buttons are not the same to a screen reader. A booking whose blood was given (`given`) has no button, but the text `Given, thank you`.

**In `app/actions.ts`**, finish `cancelBooking(id)`. It takes the booking away with `removeBooking(id)`, and the list on the page is right at once, without loading the page again. But it does so only when

- somebody has entered: `currentDonor()` gives the name, or `null`;
- the booking exists and is **that person's own**;
- its blood has not been given yet.

Otherwise nothing changes.

Three pages are there to try it. On `/enter` you become Asha or Ravi, or leave. `/board` shows every booking. `/old-link` stands for a stranger: it sends any number you type to your action, whoever you are.

**Example.** Enter as Asha and press `Cancel Sunday 16:00`: one booking is left. Enter as Ravi, open `/old-link` and send `1`, which is Asha's: on `/board` nothing has changed.
