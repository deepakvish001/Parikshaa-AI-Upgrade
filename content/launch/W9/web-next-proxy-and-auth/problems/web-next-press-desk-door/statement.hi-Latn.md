Nadipur Today ke reporters ka press desk `/desk` par hai. Desk taiyaar hai, lekin uska darwaaza nahi: abhi koi sign in ya sign out nahi kar sakta.

**`app/actions.ts` me dono server actions likho, aur message `components/sign-in-form.tsx` me dikhao.** `app/sign-in/page.tsx` bhi badal sakte ho. Baaki sab taiyaar hai: `lib/users.ts` me `checkPassword`, `lib/sessions.ts` me session store, aur desk.

**`signIn`**, us form se jisme **Email**, **Password** aur button **Sign in** hai:

- Password sahi: store me session kholo, aur uski id cookie `session` me rakho. Phir `/desk` par jao.
- Cookie har page par chalti hai (`path` hai `/`), aur page ki koi script use padh nahi sakti (`httpOnly`). Salah, yahan check nahi hoti: `sameSite` ko `lax` bhi rakho.
- Password galat ya email anjaan: `role="alert"` wale element me `Email or password is not right.` dikhao. Dono case me shabd ek hi hain. Na session khulta hai, na cookie set hoti hai.

**`signOut`**, jise desk ka button **Sign out** call karta hai: store me ye session khatam karo, cookie hatao, aur `/sign-in` par jao.

| Email | Password |
|---|---|
| `meera@nadipur.example` | `river-boat-lamp` |
| `lata@nadipur.example` | `mango-tree-bell` |

**Example:** Meera sign in karti hai aur desk par `Signed in as Meera Joshi` dekhti hai. Taiyaar page `/session-check` tab kehta hai `Open sessions in the store: 1`. **Sign out** ke baad wo `0` kehta hai, aur `Cookie of this browser: none`.
