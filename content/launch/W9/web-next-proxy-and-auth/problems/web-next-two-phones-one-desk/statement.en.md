A note from the desk of Nadipur Today:

> I am signed in on two phones. Last night I pressed **Sign out on all devices** on the new one. This morning I opened the desk on the old one. The browser said that the page redirects too many times. The sign-in page says the same, so I cannot sign in again. After last week's restart of the site it was like this on every phone.
>
> Also, when I press only **Sign out** on one phone, the desk on the other still says "Open on 2 devices".
>
> Lata

**Find out what happens and mend it.** You may change `proxy.ts`, `app/actions.ts`, `app/desk/page.tsx` and `app/sign-in/page.tsx`. These rules hold afterwards:

- A person who is not signed in, or whose session has ended, comes from `/desk` to `/sign-in`. There the form is shown, and one can sign in again on the same phone.
- A person who is signed in and opens `/sign-in` comes to `/desk`.
- **Sign out** ends the session of this device and no other. **Sign out on all devices** ends all sessions of this person, and nobody else's. Both lead to `/sign-in`.
- A copy of a cookie whose session has ended opens nothing.
- The proxy does not read the session store. One request for `/desk` writes `session store: read` to the log once.

To try it, sign in as `lata@nadipur.example` with `mango-tree-bell`, or open `/as/lata`, `/as/meera` or `/as/irfan`.

**Example:** Lata is signed in on two phones and presses **Sign out** on one. The other phone's desk says "Open on 1 device".
