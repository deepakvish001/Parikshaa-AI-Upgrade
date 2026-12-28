Warden ka notice type hokar board par lag gaya hai, par usme kuch bhi nazar nahi kheenchta. Shayad ye tumhari zindagi ka pehla CSS hai, isliye `style.css` me pada ye taiyaar **rule** dekho:

```css
h1 {
  color: rgb(30, 58, 95);
}
```

- `h1` batata hai **kaun**: page ka har `<h1>` tag.
- `{` aur `}` ke beech likha hai **kya badlega**: property, colon, value, semicolon.
- `color` text ka rang hai. `background-color` text ke peeche ka rang hai.

**`style.css` me aise hi teen rule aur likho:**

| Kaun | Property | Value |
|---|---|---|
| headings, yaani `<h2>` tags | `color` | `rgb(15, 94, 89)` |
| zaroori shabd, yaani `<strong>` tags | `color` | `rgb(180, 28, 28)` |
| samay, yaani `<time>` tags | `background-color` | `rgb(255, 224, 130)` |

- Har rule aise har tag par lagta hai, wo kahin bhi ho: paragraph me, list me ya heading me.
- **Show next week's notice** dabane par doosra notice aata hai. Tumhare rules use bhi rangte hain.
- Baaki saare shabdon ka rang wahi rehta hai, aur `h1` wala rule jaisa hai waisa hi rahe.

Jaise, "no water" laal ho jaata hai, aur "9:00 am" ke peeche peela rang aata hai jabki uske akshar gehre hi rehte hain.
