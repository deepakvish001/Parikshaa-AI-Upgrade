**`#admission` ke liye `script.js` likho**, teen steps wala form.

**Ek step.** Sirf uska `<section>` dikhe; `#steps` me sirf uske `<li>` par `aria-current="step"`. Step 1 par `Back` nahi; step 3 par `Next` ki jagah `Send form`. Step badalne par uske `<h2>` par focus.

**`Next`**, ya text field me Enter, sirf isi step ko check kare:

| Field | Sahi kab | Message |
|---|---|---|
| `#name` | khaali nahi | `Write your name` |
| `#age` | poora number, 15 se 60 | `Age must be a whole number from 15 to 60` |
| `#guardian` | 10 digits | `Write 10 digits` |
| `#room` | chuna hua | `Choose a room` |
| `#town` | khaali nahi | `Write your town or village` |

Sirf spaces yaani khaali. Galat field ka message `#name-error`, `#age-error`, … me aur `aria-invalid="true"`; sahi par dono nahi. Focus pehle galat par; koi na ho to agla step. Browser ki jaanch beech me na aaye.

**`#guardian-row`** sirf age 15, 16 aur 17 par dikhe aur check ho.

**`Back`** aur **`Change`** (apna step kholta hai) kuch check nahi karte. Text rehta hai.

**Step 3** current values dikhaye, har ek ka `<li>`. `#sum-you`: `Name: Asha`, `Age: 17`, `Guardian's phone: 9876543210` (poocha ho to). `#sum-room`: `Room: Single`, `From: Kannur`.

**`Send form`** form chhupaye; `#sent` dikhe, `Form sent for Asha` kahe aur focus le. Aur kisi tareeke se na jaaye, page reload kabhi nahi.

**Example.** Age `17` se `19`: guardian ka phone summary se hat jaata hai.
