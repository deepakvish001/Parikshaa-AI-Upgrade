## Idea

`setInterval` vaada karta hai ki wo tumhe **baar-baar** bulayega. Time par bulane ka vaada wo nahi karta. Soye hue phone ya chhupe hue tab me calls der se aati hain ya aati hi nahi. Isliye calls kabhi mat gino. Yaad rakho ki **break kab khatam hota hai**, aur har call par ghadi se poochho ki wo kitna door hai.

## Kadam-kadam

**1. End ek hi baar tay karo.**

```js
endsAt = phoneNow() + BREAK_MS;
```

**2. Bacha hua time har baar nikaalo.** Das calls kho jaayein, to bhi gyaarahvi sahi hoti hai:

```js
const msLeft = Math.max(0, endsAt - phoneNow());
```

`Math.max` end ko zero par rokta hai. 150 second ke break me 160 seconds baad `endsAt - phoneNow()` `-10000` hai, aur wo kisi ko nahi dikhna chahiye.

**3. Ghadi ki tarah likho.** `Math.ceil` 149.2 seconds ko `150` banata hai, isliye board `2:30` se shuru hota hai aur `0:00` tabhi kehta hai jab sach me khatam ho. `padStart` se `1:09` milta hai, `1:9` nahi:

```js
const seconds = Math.ceil(ms / 1000);
const rest = String(seconds % 60).padStart(2, "0");
```

**4. Baar-baar dekho.** Hum `update` ko har 200 ms par bulate hain. Har 1000 ms wali call second badalne se zara pehle aa sakti hai, aur tab ek number zyada der tikta hai. Yahan zyada calls ka koi nuksaan nahi, kyunki call sirf text badalti hai.

**5. Ek variable batata hai ki break chal raha hai ya nahi.** Break na ho to `timer` `null` hai. Break ke beech ka press turant laut jaata hai. Zero par hum interval rokte hain **aur** `timer = null` karte hain, taaki agla press kaam kare.

## Aam galtiyan

- **Har call me `left = left - 1`.** Tumhari desk par sab perfect lagta hai. 40 seconds sone ke baad board 40 seconds peeche hota hai.
- **Sirf theek zero par rukna.** Der se jaaga phone zero ke upar se nikal jaata hai, aur board kehta hai `-1:-10`.
- **Doosre press par phir se shuru karna.** Bechain captain ko har tap par lamba break mil jaayega.
- **Interval rokna par variable nahi.** `timer` me purana number rehta hai, isliye page sochta hai ki break chal raha hai aur doosra break kabhi shuru nahi hota.

## Poora solution

[[code-tabs]]
