The club keeps its members in one very heavy book. Every call of `openRegister(id)` sends somebody to fetch it, open it and carry it back.

The page of a member, such as `/members/m-31`, needs the same member in four places: the title in the browser's tab, the heading, the list, and the last line. Each of them calls `getMember(id)`, and each call opens the book. So one visit opens it four times for one name.

**Change only `lib/members.ts`.** The pages and components stay as they are, and each goes on asking for itself.

- During one visit, the book is opened **once for each different member** that the page needs. `/members/m-31` needs one member, `/members/m-07` needs two: Devika Thapa and her partner.
- A number that is not in the book counts too: `/members/m-99` opens it once.
- **The next visit looks again.** The office corrects names during the day, and the next visit must show the new name.
- Two visitors at the same moment are two visits.

`GET /desk` answers how often the book was opened, `{"opened": 1}`. `POST /desk` with `{}` starts the count from 0. With `{"id": "m-12", "name": "Farhan Ahmed Lone"}` it also corrects a name.
