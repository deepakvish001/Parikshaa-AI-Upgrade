**`index.html` me har train ko uska `class` do.** Rang `style.css` me tayyar hain.

Attribute element ke baare me extra jaankari hai, jo uske **opening** tag ke andar `name="value"` ki shakal me likhi jaati hai, pehle ek space ke saath:

```html
<p class="full" title="Opens again at 5">Counter 2</p>
```

- `class` element ko ek group me daalta hai, jise styles rang dete hain.
- `title` ek chhota note jodta hai; ye board use row ke neeche dikhata hai.

| Train | `class` ki value |
|---|---|
| 06:15 | `on-time` |
| 06:40 | `late` |
| 07:05 | `cancelled` |
| 07:30 | `on-time` |
| 08:10 | `late` |

Pehli train tayyar hai. Values bilkul aise hi likho: chhote akshar, aur `on-time` me hyphen.

**06:40 wali train ko ek doosra attribute do:** `title`, value `Signal repair near Betul`. Kisi aur train ko `title` nahi milta.

Shabd, order aur closing tags `</p>` waise hi rakho. Jaise, 07:05 wali train sahi hote hi uski row laal ho jaati hai aur ant me "Cancelled" shabd aata hai.
