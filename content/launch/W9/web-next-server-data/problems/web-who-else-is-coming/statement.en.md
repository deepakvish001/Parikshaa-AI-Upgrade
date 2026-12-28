A trek's page tells who else has booked. The trek itself is known at once, but the office takes long to find its sheet of walkers, and until then the visitor looks at nothing. Also, the checkbox does nothing yet.

**Finish `app/treks/[slug]/page.tsx` and `components/company.tsx`.** The data comes from `lib/club.ts`, which is ready.

- The name of the trek and the line `3 days, meet at Sarola bridge` are sent **at once**, while the office is still looking. In the place of the list the page then says `Asking the office…`.
- When the sheet is there, the page shows `3 walkers`, and one `<li>` each: `Ritu Bisht from Sarola`.
- With the checkbox **Only those who need a lift** ticked, only they are listed, and the number is theirs: `2 walkers`. The page is not loaded again.
- If nobody has booked: `Nobody yet. Be the first.` If the office cannot give the sheet (`walkersOf` fails): `The list is not here just now`. The rest of the page stays as it is.
- Phone numbers and illnesses are for the leader alone. They must not reach the browser in any form.

`GET /visit?path=/treks/chandni-pass` shows what a visitor has while the office is looking (`first`) and what comes after (`later`).
