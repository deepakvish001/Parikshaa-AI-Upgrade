## Idea

Design tum aaj ke text ke saath chunte ho. Kal text lamba hoga, screen patli hogi, ya akshar bade honge. Isliye jis box me text ho, uske liye ye mat likho ki wo kitna ooncha **hai**. Likho ki wo **kam se kam** kitna ooncha hai. Jis box me text nahi, uski baat alag hai: usme badhne wala kuch nahi, aur wahan pakki height sahi hai.

## Kadam-kadam

**1. Panels ko kam se kam height milti hai.**

```css
.panel {
  min-height: 240px;
}
```

Browser pehle dekhta hai ki text ko kitni height chahiye. 240 pixel se kam ho to 240 leta hai. Zyada ho to utni leta hai jitni text ko chahiye. Yahan padding aur border 240 ke andar hi hain, kyunki page `box-sizing: border-box` use karta hai.

**2. Opening bhi aise hi chalti hai.** Laptop par uske text ko 260 pixel se kam chahiye. Phone par lines zyada baar tootti hain, text neeche ki taraf badhta hai, aur ab box bhi uske saath badhta hai.

**3. Phoolon ko pakki height chahiye.** Unka box khaali hai, isliye apne aap wo 0 pixel ooncha hai aur background ko dikhne ki jagah hi nahi milti. `height: 40px` wo jagah deta hai, aur koi text use kabhi dhakel nahi sakta.

## Aam galtiyan

- **Aur badi `height`.** 420 pixel me aaj ka text aa jaata hai. Chhote panel khaali lagte hain, aur agla lamba text phir bahar nikalta hai.
- **Jo nahi samaata use chhupa dena.** Page saaf dikhta hai, par mehmaan aakhri lines nahi padh paate.
- **`min-height` ki jagah `max-height`.** Naam aasani se ulajh jaate hain. Bolkar padho: "zyada se zyada", "kam se kam".
- **Height hata dena.** Bahar kuch nahi nikalta, par chhote panel sikud jaate hain aur row oonchi-neechi lagti hai.
- **Sirf ek text se test karna.** Box ko taiyaar kehne se pehle ek line, das lines aur patli screen par dekho.

## Poora solution

[[code-tabs]]
