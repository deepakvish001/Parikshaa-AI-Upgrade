Is station board se passengers ko pata nahi chalta ki kaunsi train late hai. Rang `style.css` me tayyar hain, par board nahi jaanta ki kis row ko kaunsa rang mile. Ye use **attribute** batata hai.

Attribute kisi ek element ke baare me extra jaankari hai, jo uske **opening** tag ke andar likhi jaati hai. Roop hai `name="value"`, aur usse pehle ek space:

```html
<p class="full" title="Opens again at 5">Counter 2</p>
```

- `class` element ko ek group me daalta hai. Styles har group ko rang dete hain.
- `title` ek chhota extra note jodta hai. Ye board use row ke neeche dikhata hai.

**`index.html` me har train ko uska `class` do:**

| Train | `class` ki value |
|---|---|
| 06:15 | `on-time` |
| 06:40 | `late` |
| 07:05 | `cancelled` |
| 07:30 | `on-time` |
| 08:10 | `late` |

Pehli train tayyar hai. Values theek aise hi likho: chhote akshar, aur `on-time` me hyphen.

**06:40 wali train ko ek doosra attribute bhi do:** `title`, jiski value `Signal repair near Betul` hai. Kisi aur train ko `title` nahi milta.

Shabd, order aur closing tags `</p>` waise hi rakho.

Jaise, 07:05 wali train sahi hote hi uski row laal ho jaati hai aur ant me "Cancelled" shabd aa jaata hai.
