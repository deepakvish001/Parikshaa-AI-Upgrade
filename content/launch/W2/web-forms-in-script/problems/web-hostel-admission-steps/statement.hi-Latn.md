Kaveri Hostel ke admission form me teen steps hain. **`#admission` ke liye `script.js` likho.**

**Ek step.** Sirf uska `<section>` dikhta hai, aur `#steps` me sirf uske `<li>` par `aria-current="step"` hai. Step 1 par `Back` nahi hai; step 3 par `Next` ki jagah `Send form` hai. Step badalte hi focus uske `<h2>` par hai.

**`Next`**, ya text field me Enter, sirf isi step ko jaanchta hai:

| Field | Kab sahi hai | Message |
|---|---|---|
| `#name` | khaali nahi | `Write your name` |
| `#age` | poora number, 15 se 60 | `Age must be a whole number from 15 to 60` |
| `#guardian` | 10 digits | `Write 10 digits` |
| `#room` | chuna hua | `Choose a room` |
| `#town` | khaali nahi | `Write your town or village` |

Sirf spaces yaani khaali. Galat field ka message `#name-error`, `#age-error`, … me aata hai, aur us par `aria-invalid="true"`; sahi field par dono nahi. Focus pehle galat field par jaata hai; ek bhi galat na ho to agla step aata hai. Browser ki apni jaanch beech me na aaye.

**`#guardian-row`** sirf age 15, 16 aur 17 par dikhta aur jaancha jaata hai.

**`Back`** aur **`Change`** (apna step kholta hai) kuch nahi jaanchte. Type kiya text rehta hai.

**Step 3** abhi ki values dikhata hai, har ek ka ek `<li>`. `#sum-you`: `Name: Asha`, `Age: 17`, `Guardian's phone: 9876543210` (poocha gaya ho to). `#sum-room`: `Room: Single`, `From: Kannur`.

**`Send form`** form chhupata hai; `#sent` dikhta hai, kehta hai `Form sent for Asha` aur focus leta hai. Form aur kisi tareeke se nahi jaata, aur page dobara load nahi hota.

**Example.** Asha ki age `17` se `19` hoti hai: guardian ka phone summary se hat jaata hai.
