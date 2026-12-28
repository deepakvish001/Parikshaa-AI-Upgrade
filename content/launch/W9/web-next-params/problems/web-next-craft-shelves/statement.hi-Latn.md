Fair ke bade tent me shelf ke andar shelf hai, aur site bhi waisi hi hai: `/craft/bedroom/quilts/godhadi`. Par address kitna bhi andar jaaye, page sirf pehli row ki shelf dikhata hai.

`[...path]` naam ka folder address ka **baaki saara hissa** le leta hai. `params.path` texts ki list hai, yahan `["bedroom", "quilts", "godhadi"]`.

**`app/craft/[...path]/page.tsx` poora karo.**

- Page wo shelf dikhata hai jis tak address le jaata hai, har naam pichhle naam ke andar. Shuruaat `lib/shelves.ts` ke `firstRow` se hoti hai. Heading shelf ka `name` hai.
- Uske neeche andar ki har shelf ke liye ek `<li>` hai, jisme uske naam ka link ho, ya uski har cheez (`things`) ke liye ek.
- "You are here" line raaste ki har shelf ka naam batati hai: `All shelves`, `Bedroom`, `Quilts`, `Godhadi`. Aakhri ke alawa sab links hain, aur aakhri par `aria-current="page"` hai.
- Address ka koi bhi naam sahi na baithe to server 404 deta hai.
- Kuch shelves ke naam **hamesha ke liye** badle hain: `lib/moved.ts` ka `nameToday()` unhe jaanta hai. Jis address me kahin bhi purane naam hon, wo 308 deta hai aur ek hi kadam me aaj ke naamon wali usi jagah par le jaata hai.
- `/craft/this-week` **abhi ke liye** `shelfOfTheWeek` par le jaata hai: status 307, kyunki wo har Monday badalti hai.

**Example.** `/craft/floor/carpets/panja` 308 ke saath `/craft/floor/durries/panja` par le jaata hai. `/craft/garden` 404 deta hai.

File ki classes taiyaar hain; cheezon ke liye akeli `list` theek hai.
