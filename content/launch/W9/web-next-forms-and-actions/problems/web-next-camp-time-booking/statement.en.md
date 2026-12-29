**Finish `book` in `app/actions.ts`** so that a booking for a blood donation camp shows up after saving. The form on `/slots/new` works and `addBooking` keeps the booking, but people stay on the form and no page shows the new booking. All pages are ready; the home page and the list are drawn once, when the site is built.

Finish `book` in `app/actions.ts`. After a booking is kept:

- the browser goes to the list, `/slots`, without loading a page anew;
- the list there has the new booking as its last line;
- the number on the home page `/` is right as well, for this person and for everybody else.

If the name is empty or only spaces, nothing is kept and the person stays on the form. That part is already written.

**Example.** The list has `10:00 Harpreet Gill` and `10:30 Sunita Pawar`, and the home page says `Booked so far: 2`. `Imran Qureshi` books `11:00`. The address is now `/slots`, the list ends with `11:00 Imran Qureshi`, and the home page says `Booked so far: 3`.
