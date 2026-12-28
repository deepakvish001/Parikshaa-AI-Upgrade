## Idea

Kisi ne galat number nahi likha. Sawaal ye hai ki number ka matlab kya hai. Default me `width` sirf shabdon ki jagah naapta hai, aur baaki browser jod deta hai. Library poora card naapti hai, kinare se kinare tak. Isliye hum **ginne ka tareeka** badalte hain, numbers nahi.

## Kadam-kadam

**1. Dekho extra kahan se aata hai.** Student ke card me:

| Hissa | Width |
|---|---|
| content | 280 |
| padding, left aur right | 16 + 16 |
| border, left aur right | 2 + 2 |
| kul | 316 |

Teacher ki padding zyada hai aur border mota, isliye wo card 340 tak badh jaata hai. `width` ek, par nateeje teen.

**2. Border se border tak gino.**

```css
.card {
  width: 280px;
  box-sizing: border-box;
}
```

Ab 280 kul width hai. Padding aur border browser khud ghatata hai: student ke shabdon ko 244 milte hain, teacher ke 220. Guest card, jisme padding 40 aur border 10 hai, 180 paata hai, aur kisi ko hisaab nahi lagana pada.

**3. Fields.** `100%` form ki poori width hai, aur padding uske upar jud rahi thi. Wahi line ise bhi theek karti hai:

```css
.field {
  width: 100%;
  box-sizing: border-box;
}
```

## Aam galtiyan

- **Haath se ghatana.** `width: 244px` ek kism ke card ke liye sahi hai, jab tak koi padding na badle.
- **Parent par lagana.** `box-sizing` inherit nahi hota. `.cards` par likhne se andar ke cards par koi asar nahi padta.
- **Default bhool jaana.** Text wala `<input>` bhi `content-box` se hi shuru hota hai.

Kai projects sabse upar ek baar `* { box-sizing: border-box; }` likh dete hain, taaki page ki har width isi tarah gine. Yahan wo bhi sahi jawab hai.

## Poora solution

[[code-tabs]]
