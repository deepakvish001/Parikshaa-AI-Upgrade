Winter mela chal raha hai, aur Nadipur Today par uski photo story `/winter-mela` par hai. Bahut log ise slow phone par padhte hain.

**Har caption ke upar ek picture lagao, `app/winter-mela/page.tsx` me.** Chaaron files usi folder me hain jisme page hai. Har ek ko wahan import karo, aur `next/image` ke `Image` se dikhao.

| Jagah | File | `alt` |
|---|---|---|
| 1 | `evening.svg` | `A big wheel and three stalls under a string of flags` |
| 2 | `sweets.svg` | `A cook at a wide pan beside a heap of jalebis` |
| 3 | `potter.svg` | `A potter at the wheel in front of two shelves of pots` |
| 4 | `kabaddi.svg` | `A raider and three defenders on a kabaddi court` |

- Har picture apne caption ke `<figure>` me rehti hai.
- **Pehli picture** browser turant maange, baaki se pehle: uska `loading` `eager` hai aur `fetchPriority` `high` hai.
- **Baaki teen** tabhi load hoti hain jab reader paas aata hai: unka `loading` `lazy` hai, aur kisi ki high priority nahi hai.
- **Picture aane par koi caption hilna nahi chahiye.** Isliye browser ko shuru se har picture ki asli width aur height pata honi chahiye. Chaaron ke shape alag hain. Koi size khud mat likho.

Style sheet har picture ko story jitna chauda karti hai.

Example: `potter.svg` 900 chaudi aur 1200 oonchi hai. 300 chaudi story me uski jagah shuru se 400 oonchi hai.
