The reporters of Nadipur Today have a press desk at `/desk`. The desk is ready, but its door is not: nobody can sign in or out yet.

**Write the two server actions in `app/actions.ts`, and show the message in `components/sign-in-form.tsx`.** You may change `app/sign-in/page.tsx` too. The rest is ready: `checkPassword` in `lib/users.ts`, the session store in `lib/sessions.ts`, and the desk.

**`signIn`**, from the form with **Email**, **Password** and the button **Sign in**:

- Right password: open a session in the store, and put its id into the cookie `session`. Then go to `/desk`.
- The cookie counts on every page (`path` is `/`), and no script on the page can read it (`httpOnly`). Advice, not checked here: also set `sameSite` to `lax`.
- Wrong password or unknown email: show `Email or password is not right.` in an element with `role="alert"`. The words are the same in both cases. No session is opened and no cookie is set.

**`signOut`**, called by the button **Sign out** on the desk: end this session in the store, take the cookie away, and go to `/sign-in`.

| Email | Password |
|---|---|
| `meera@nadipur.example` | `river-boat-lamp` |
| `lata@nadipur.example` | `mango-tree-bell` |

**Example:** Meera signs in and sees `Signed in as Meera Joshi` on the desk. The ready page `/session-check` then says `Open sessions in the store: 1`. After **Sign out** it says `0`, and `Cookie of this browser: none`.
