`Member` in `data.ts` has changed: a flat is now a text, and vehicles are counted. `member.ts` still has old shapes typed by hand, so the board shows `NaN` and a label says `undefined`. **Mend `member.ts`.** The other files are fixed.

Take the types from `Member`: the words `number`, `owner` and `tenant` may not stand in `member.ts`.

- `MemberCard` has `name`, `flat` and `stays`, nothing more.
- `Change` is what can be edited: any field but `id`, and each may be left out.
- `EditForm` has the same fields, none left out.
- `labels` has a text for each field of a change; for `vehicles` it is `Vehicles`.
- `board(members, stays)` gives the cards of those who stay that way. The page prints **all** that a card holds.
- `applyChange(member, change)` gives a new member; the old one stays as it is. A field that is missing or `undefined` stays. An empty note and `0` vehicles are real values. The `id` **never** changes, though the office paper carries one at run time.

`rules.ts` holds lines that must be refused, each under `@ts-expect-error`. If one gets through, that comment is an error, and Submit does not pass. Do not use `any` or `as`.

**Example.** The office paper moves Thomas Varghese to `B-305` with 1 vehicle. He is still `M-2`, and his note is still there.
