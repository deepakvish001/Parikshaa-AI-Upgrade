Kaveri Hostel ke admission form me teen steps hain. **`#admission` ke liye `script.js` likho.**

**Ek step.** Sirf uska `<section>` dikhta hai, aur `#steps` me sirf uske `<li>` par `aria-current="step"` hai. Step 1 par `Back` nahi hai; step 3 par `Next` ki jagah `Send form` hai. Har baar step badalne ke baad focus naye step ke `<h2>` par hai.

**`Next`**, ya text field me Enter, sirf isi step ko jaanchta hai:

| Field | Kab sahi hai | Message |
|---|---|---|
| `#name` | khaali nahi | `Write your name` |
| `#age` | poora number, 15 se 60 | `Age must be a whole number from 15 to 60` |
| `#guardian` | 10 digits | `Write 10 digits` |
| `#room` | chuna hua | `Choose a room` |
| `#town` | khaali nahi | `Write your town or village` |

Sirf spaces khaali gine jaate hain. Har galat field ko apna message `#name-error`, `#age-error`, … me milta hai, aur `aria-invalid="true"`; sahi field par dono nahi hain. Focus pehle galat field par jaata hai. Sab sahi hon to agla step aata hai. Browser ki apni jaanch beech me nahi aani chahiye.

**`#guardian-row`** tabhi dikhta aur jaancha jaata hai jab age 15, 16 ya 17 ho.

**`Back`** aur **`Change`** (apna step kholta hai) kuch nahi jaanchte. Jo type hua wo sab rehta hai.

**Step 3** values ko abhi ke haal me dikhata hai, har ek ka ek `<li>`. `#sum-you`: `Name: Asha`, `Age: 17`, `Guardian's phone: 9876543210` (sirf jab wo poocha gaya ho). `#sum-room`: `Room: Single`, `From: Kannur`.

**`Send form`** form ko chhupa deta hai. `#sent` dikhta hai, kehta hai `Form sent for Asha` aur focus us par hai. Aur kisi cheez se form nahi jaata.

**Example.** Asha apni age `17` se `19` karti hai: guardian ka phone summary se hat jaata hai.
