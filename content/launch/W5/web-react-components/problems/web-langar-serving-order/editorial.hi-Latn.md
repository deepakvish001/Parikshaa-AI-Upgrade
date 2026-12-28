## Idea

Jo insaan page dekhta hai use dish hilti dikhti hai. Jo sunta hai use wahi khabar shabdon me chahiye, aur raaste me focus khona nahi chahiye. Isliye har kadam teen kaam karta hai: order badalta hai, focus dish par rakhta hai aur batata hai ki kya hua.

## Kadam dar kadam

**1. Hilane ke har tareeke ke liye ek function.** Buttons aur keys sab `move(dish, to)` par aate hain. Line ke bahar ki jagah sabse paas wali jagah ban jaati hai:

```tsx
const place = Math.min(Math.max(to, 0), last);
```

Agar dish pehle se wahin hai, to kuch nahi hilta aur message `already first` ya `already last` kehta hai.

**2. Keys row par.** Button par dabayi key uske bahar wale `<li>` tak bhi pahunchti hai, isliye ek `onKeyDown` dono buttons ke liye kaafi hai. `preventDefault()` page ko scroll hone se rokta hai.

**3. `key={dish.id}` focus sambhaalti hai.** React usi row ko khiskata hai jo pehle se hai, uske buttons ke saath. Focus wala button wahi button rehta hai.

**4. Region jo pehle se taiyaar hai.** Khaali `<p role="status">` shuru se page par hai. Screen reader use jaanta hai, aur jo usme aata hai wo sunta hai.

**5. Wahi shabd, par naya message.** Pehli dish par `Earlier` do baar dabao. Text dono baar ek jaisa hai, isliye React page me kuch nahi badalta, aur kuch sunai nahi deta. Ek ginti har message ko alag banati hai:

```tsx
<p role="status">
  <span key={message.count}>{message.text}</span>
</p>
```

Nayi `key` se naya `<span>` banta hai. Region wahi rehta hai, uske andar ki cheez nayi hai, isliye wo phir bola jaata hai.

## Aam galtiyan

- **Region me sirf ek string.** Har naya text sunai deta hai, par doosra `Kheer is already last` chup rehta hai.
- **Region apne pehle message ke saath aata hai**, jaise `{text && <p role="status">…}`. Reader use abhi jaanta nahi tha. Isi wajah se `key` `<span>` par hoti hai, region par nahi.
- **`key={i}`.** Focus line me apni jagah par rehta hai, aur wahan ab doosri dish hai. Agli key galat dish ko hilati hai.
- **Kinaron par `disabled`.** Button insaan ki ungli ke neeche band ho jaata hai. Focus kho jaata hai, aur koi nahi batata kyun.

## Poora solution

[[code-tabs]]
