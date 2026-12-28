## Idea

Jagah size par tiki hai, aur size tab pata chalta hai jab text page par ho. Isliye order ye hai: likho, naapo, theek karo. Visitor ko sirf ant dikhna chahiye. `useLayoutEffect` theek usi pal chalta hai: React page badal chuka hai, aur browser ne abhi paint nahi kiya.

## Kadam dar kadam

**1. Dono boxes naapo.** Ref se tag milta hai, aur uska parent map hai:

```tsx
const x = (gate.x / 100) * map.clientWidth;
const above = y - GAP - box.offsetHeight;
```

**2. Tag ko dono kinaaron ke beech rakho.** Beech wali jagah se shuru karo, phir usme aur daayi taraf ki aakhri jagah me se chhota lo, phir usme aur `EDGE` me se bada:

```tsx
left: Math.max(EDGE, Math.min(x - box.offsetWidth / 2, mostRight)),
top: above >= EDGE ? above : y + GAP,
```

**3. State set karo.** Layout effect me set ki hui state turant draw hoti hai, paint se pehle hi. Page do baar banta hai aur ek baar paint hota hai.

**4. Har gate ke liye naapo.** Effect `gate` padhta hai, isliye uski list `[gate]` hai.

Layout effect browser ko rukwata hai. Ise naapne ke liye rakho, aur baaki sab ke liye `useEffect` lo. Naapne wala ref callback bhi chalta hai, kyunki wo usi pal me chalta hai.

## Aam galtiyan

- **`useEffect`.** Ant me har jagah sahi hoti hai, phir bhi camera ginta hai. Naya text pehle purani jagah par paint hota hai, phir tag kood jaata hai. Tez computer par shayad dikhe bhi nahi. (Click ke baad React aksar effects ko paint se pehle chala deta hai. Guide ki khabar click nahi hai, isliye yahan dikh jaata hai.)
- **List me `[]`.** Sirf pehla gate naapa jaata hai. Guide aage chala jaata hai, aur tag Lal Darwaza par hi rehta hai.
- **Sirf daaya kinaara sambhala.** Surya Pol par tag ka baaya hissa kat jaata hai.
- **Andaaze ka size.** 220 by 80 px zyadatar notes ke liye theek hai. Par Hathi Pol ka lamba note phir gate ke upar hi aa jaata hai.

## Poora solution

[[code-tabs]]
