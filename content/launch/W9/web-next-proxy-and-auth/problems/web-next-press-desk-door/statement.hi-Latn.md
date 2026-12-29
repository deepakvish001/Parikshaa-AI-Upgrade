**`app/actions.ts` me dono server actions likho, aur message `components/sign-in-form.tsx` me dikhao, taaki reporters `/desk` par sign in aur sign out kar sakein.** `app/sign-in/page.tsx` bhi badal sakte ho. Taiyaar hai: `lib/users.ts` me `checkPassword`, `lib/sessions.ts` me session store, aur desk.

**`signIn`**, us form se jisme **Email**, **Password** aur button **Sign in** hai:

- Password sahi: store me session kholo aur uski id cookie `session` me rakho. Phir `/desk` par jao.
- Cookie har page par chalti hai (`path` `/` hai), aur page ki koi script use padh nahi sakti (`httpOnly`). Salah, yahan check nahi hoti: `sameSite` ko `lax` bhi rakho.
- Password galat ya email anjaan: `role="alert"` wale element me `Email or password is not right.` dikhao. Dono case me shabd wahi. Na session khulta hai, na cookie set hoti hai.

**`signOut`**, desk ka button **Sign out** ise call karta hai: store me ye session khatam karo, cookie hatao, aur `/sign-in` par jao.

| Email | Password |
|---|---|
| `meera@nadipur.example` | `river-boat-lamp` |
| `lata@nadipur.example` | `mango-tree-bell` |

**Example:** Meera sign in karke desk par `Signed in as Meera Joshi` dekhti hai. Taiyaar page `/session-check` tab `Open sessions in the store: 1` kehta hai. **Sign out** ke baad wo `0` kehta hai, aur `Cookie of this browser: none`.
