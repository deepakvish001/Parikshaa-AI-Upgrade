**Change only `lib/members.ts` so that one visit opens the register once for each member it needs.** Every call of `openRegister(id)` is very slow and costly. The page of a member, such as `/members/m-31`, needs the same member in four places (tab title, heading, list, last line); each calls `getMember(id)`, so one visit opens the book four times. The pages and components stay as they are, and each goes on asking for itself.

- During one visit, the book is opened **once for each different member** that the page needs. `/members/m-31` needs one member, `/members/m-07` needs two: Devika Thapa and her partner.
- A number that is not in the book counts too: `/members/m-99` opens it once.
- **The next visit looks again.** The office corrects names during the day, and the next visit must show the new name.
- Two visitors at the same moment are two visits.

`GET /desk` answers how often the book was opened, `{"opened": 1}`. `POST /desk` with `{}` starts the count from 0. With `{"id": "m-12", "name": "Farhan Ahmed Lone"}` it also corrects a name.
