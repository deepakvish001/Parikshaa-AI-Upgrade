Students yahan bus pass maangte hain. `Route` field me har koi kuch alag likhta hai: "station", "Rly Stn", "bus 4". Office ko to route ka code chahiye. **`index.html` me form ke teenon fields poore karo.** Labels, `style.css` aur `bus.svg` taiyaar hain.

1. `Your name`: is ek line wale field ko rehne do aur ise `name="student"` do.
2. `Route`: ek drop-down list (`<select>`), `name="route"` ke saath. Pehla option `Choose a route` hai, aur uski value khaali hai. Uske baad do groups aate hain, aur har group ka naam uske routes ke upar dikhta hai:

| Group | Option | Value |
|---|---|---|
| `City routes` | `Railway Station` | `C4` |
| `City routes` | `Civil Lines` | `C9` |
| `Village routes` | `Rampur` | `V2` |
| `Village routes` | `Sonpur` | `V7` |
| `Village routes` | `Devgaon` | `V11` |

3. `Why do you need the pass?`: lambe text ka field (`<textarea>`), `name="reason"` ke saath, 4 rows ooncha.

Niyam:

- Group ka naam chuna nahi ja sakta, aur `Choose a route` kisi group me nahi hai.
- Page khulte hi list `Choose a route` dikhati hai.
- Order upar wala hi rakho. Har label ab bhi apne field ka hai.

Example: Meena `Rampur` chunti hai. Use `Rampur` shabd dikhta hai, par form `route=V2` bhejta hai. Agar wo kuch na chune, to route khaali jaata hai.
