**`index.html` me bus pass form ke teenon fields poore karo.** Labels, `style.css` aur `bus.svg` tayyar hain.

1. `Your name`: ek line wala ye field rehne do aur ise `name="student"` do.
2. `Route`: ek drop-down list (`<select>`), `name="route"` ke saath. Pehla option `Choose a route` hai, uski value khaali. Uske baad do groups, har ek ka naam uske routes ke upar:

| Group | Option | Value |
|---|---|---|
| `City routes` | `Railway Station` | `C4` |
| `City routes` | `Civil Lines` | `C9` |
| `Village routes` | `Rampur` | `V2` |
| `Village routes` | `Sonpur` | `V7` |
| `Village routes` | `Devgaon` | `V11` |

3. `Why do you need the pass?`: lambe text ka field (`<textarea>`), `name="reason"`, 4 rows ooncha.

Niyam:

- Group ka naam chuna nahi ja sakta, aur `Choose a route` kisi group me nahi hai.
- Page khulte hi list `Choose a route` dikhati hai.
- Upar wala order hi rakho. Har label ab bhi apne field ka ho.

Example: `Rampur` chunne par `route=V2` jaata hai. Kuch na chuno to route khaali jaata hai.
