## Idea

Tag ka naam batata hai ki cheez kya hai. Aksar isse baareek chunaav chahiye: har `span` nahi, sirf wo jo nuts ki khabar dete hain. Iske liye HTML apne naam deta hai. **Class** ek group ka naam hai, **id** sirf ek akeli cheez ka naam.

## Kadam-kadam

**1. Label jo kai tags ka hai.** Class ke naam se pehle dot lagao:

```css
.nuts {
  color: rgb(124, 45, 18);
  background-color: rgb(254, 215, 170);
}
```

Ye har us tag ko dhoondhta hai jiski classes me `nuts` hai. Anjeer barfi ke ek label par `tag nuts` hai aur doosre par `tag sugar-free`, aur dono ko apne-apne rang milte hain. Label ka aakaar abhi bhi `base.css` ke `.tag` se aata hai: ek tag par do classes milkar kaam karti hain.

**2. Doosra group.** `.sugar-free` ka rule bhi aisa hi hai. Dot se pehle kisi tag ka naam nahi hai, isliye rule gift box wale paragraph tak bhi pahunchta hai.

**3. Ek khaas card.** Id ke saath hash lagta hai:

```css
#todays-special {
  background-color: rgb(255, 243, 205);
  border-color: rgb(217, 119, 6);
}
```

Id sirf ek tag par honi chahiye. Kal agar koi doosri mithai special ho, to dukaan HTML me id wahan le jaati hai, aur CSS wahi rehta hai.

## Aam galtiyan

- **Koi nishaan nahi.** Akela `nuts` ek `<nuts>` naam ka tag dhoondhta hai. Aisa tag hai hi nahi, aur browser shikayat bhi nahi karta.
- **Galat nishaan.** `#nuts` ek id dhoondhta hai. Ye shabd yahan sirf class hai, isliye kuch nahi milta.
- **Beech me space.** `.tag .nuts` ka matlab hai "`.tag` ke andar ek `.nuts`". Jis ek tag par dono classes hain, uske liye `.tag.nuts` likho, ya yahan bas `.nuts`.
- **Tag se baandh dena.** `span.nuts` aaj chalta hai, par agli tray ke `strong` ko chhod deta hai.

## Poora solution

[[code-tabs]]
