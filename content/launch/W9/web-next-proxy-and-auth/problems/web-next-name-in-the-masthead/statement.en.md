On Nadipur Today three places want to know who is signed in: the masthead, the side box and the page. At the moment all three say "Not signed in". The session store is slow and counts every visit: each read writes one line, `session store: read`, to the log.

**Write `currentPerson()` in `lib/person.ts`.** The three places call it already.

- The cookie `session` holds the id of a session. `readSession` in `lib/sessions.ts` gives the session, and `findUser` in `lib/users.ts` gives its person.
- `currentPerson()` gives this person. It gives `null` when there is no cookie, when the store does not know the id, or when the session has ended.
- **One request for a page reads the store once**, however many places ask. This holds for `/` and for `/saved`. The next request reads it again.
- Two people never see each other's name, not even when both ask at the same moment.
- When a session ends, the very next request shows "Not signed in".

To try it, open `/as/meera` or `/as/irfan`: you are signed in and come to the front page. `/as/nobody` signs you out.

**Example:** open `/as/meera`. The masthead shows `Meera Joshi`, the page `Good morning, Meera Joshi`, and the side box `Ward: Ghat` and `Saved stories: 2`. For this page the log has one line `session store: read`, not three.
