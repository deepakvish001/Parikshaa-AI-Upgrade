At the camp's desk a doctor presses **Call the next one**. The page still says `At the desk: token 14`. The doctor presses again, and somebody is skipped.

The tokens are kept with `unstable_cache` under the tag `tokens`, because many screens show them. The button and the big button on the wall both call `POST /api/next`. Finish `components/call-next.tsx` and `app/api/next/route.ts`:

- After a press the desk's page shows the new token and the shorter list.
- The page is **not loaded again**. The note that the doctor is writing stays as it is.
- The screen in the hall, `/hall`, shows the new token as well, also when it was opened a minute ago.
- When the button on the wall is pressed, the **next** person who opens a page gets the new token.
- While it works, the button is disabled and says `Calling…`. It becomes `Call the next one` again when the new token is on the page. Two quick clicks call one person.
- When nobody is left, `/api/next` answers `409`. Then the page says `Nobody is waiting` in an element with `role="alert"`, until the next press.

**Example.** The page says `At the desk: token 14`, and 15, 16 and 17 are waiting. The doctor types a note and presses. The page says `At the desk: token 15`, two are waiting, and the note is still there.
