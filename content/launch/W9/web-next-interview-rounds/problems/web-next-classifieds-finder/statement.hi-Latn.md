**`/ads` par ad finder banao, `app/ads/page.tsx` aur `components/ad-form.tsx` me.** Jo kuch dikhta hai wo sab address me hona chahiye, taaki link kisi ko bheja ja sake. Abhi page saare ads dikhata hai aur form kuch nahi karta. Files jod sakte ho. Taiyaar hai: `getAds()`, ek ad `AdCard` (ek `<li>`), aur layout jisme **Back** aur **Forward** hain, jo browser ke apne buttons jaisa kaam karte hain.

| Address me | Matlab |
|---|---|
| `q` | Wo ads jinke title ya `text` me ye text hai. Capital aur small letters ek hi hain; kinaare ke spaces nahi ginte |
| `ward` | Is ward ke ads, uske slug se, jaise `ghat` |
| `sort` | `newest`, `cheapest` ya `dearest`. Price barabar ho to naya ad pehle |
| `page` | Har page par chhe ads |

Chaaron saath me kaam karte hain. Sirf `/ads` saare 23 ads dikhata hai, sabse naya pehle.

**Form** me **Search**, **Ward**, **Sort by** aur button **Show ads** hain. Button teeno values address me daalta hai aur page 1 se shuru karta hai. Fields hamesha wahi dikhate hain jo address kehta hai, kisi ke bheje link me bhi aur **Back** aur **Forward** ke baad bhi.

**Ads ke upar** ginti likhi hai: `23 ads`, `1 ad`, ya `No ads found`, aur tab `<main>` me koi list item nahi.

**Ek se zyada page hon** to `Page 2 of 4` aur links **Previous page** aur **Next page** dikhao, jo search, ward aur sort saath rakhte hain. Pehle page par **Previous page** nahi, aakhri par **Next page** nahi. Ek hi page ho to na ye text, na dono links.

**Ajeeb addresses** par normal page aata hai, status 200 ke saath:

- anjaan `ward` matlab saare wards, anjaan `sort` matlab `newest`
- jo `page` 1 ya usse bada whole number nahi (`0`, `-1`, `abc`), uska matlab page 1; aakhri se aage ka page matlab aakhri page
- koi naam do baar ho (`?q=fan&q=pump`), to pehla ginta hai

**Koi bhi characters type ho sakte hain**: `&`, `+`, `%`, Hindi. Wo agle page tak bhi pahunchne chahiye.

**Scripts ke saath aur bina.** Button aur links poori site dobara load nahi karte. Scripts na chalein to bhi sab chalta hai: server ke HTML me ads hote hain, form `/ads` par jaata hai, aur uske fields ke naam `q`, `ward` aur `sort` hain.

Example: `/ads?q=bicycle&sort=cheapest` `4 ads` dikhata hai: Bicycle pump, Two helmets, Bicycle for a child, Ladies bicycle.
