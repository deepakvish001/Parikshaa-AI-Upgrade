## Idea

Undo aasaan hai agar purana pattern waisa hi rahe jaisa tha: har pattern rakho, aur aakhri wala phir dikhao. Starter me koi pattern waisa nahi rehta. `dots[row][place] = colour` usi ek floor me likhta hai jo maujood hai, isliye `past` ki har entry wahi floor hai. `startPattern` bhi.

## Kadam dar kadam

**1. Tay karo ki state kya hai.** Abhi ka floor, aur usse pehle ke floors:

```tsx
{ dots: Dots; past: Dots[] }
```

Kitne steps hain aur Undo disabled hai ya nahi, dono `past.length` se nikalte hain.

**2. Agli state ek hi function banata hai.** Teen cheezein ho sakti hain: `painted`, `startedAgain` aur `undone`. Har ek `dots` aur `past` ko saath badalti hai, isliye yahan reducer achha baithta hai. Uska pehla rule: **use jo mila hai usme wo kuch nahi badalta.**

**3. Jahan kuch badle wahan nayi row.** Do rows me colour jaata hai, dot ki apni aur twin ki. Dono `map` se nayi banti hain. Baaki rows saajhi reh sakti hain, kyunki unme koi nahi likhta.

**4. Badlaav nahi, to step nahi.** Dot me wahi colour pehle se ho to reducer wahi state lauta deta hai. `isStart` colours dekhta hai, dot-dot karke: haath se wapas banaya hua floor bhi start pattern hi hai. React dekh leta hai ki kuch naya nahi hai.

## Yahi `useState` se

Ye bhi chalta hai: `{ dots, past }` ke liye ek `useState`, aur wahi copies. Reducer bas rules ko ek jagah laata hai. Page ko copy theek karti hai.

## Aam galtiyan

- **Sirf `[...dots]`.** Rows ki list nayi hai, andar ki rows purani hi hain.
- **Sirf ek row ki copy.** Undo se dot wapas aata hai, twin me colour reh jaata hai. Beech ki row me dot khud apna twin hai, isliye wahan pata nahi chalta.
- **Start pattern me `setPast([])`.** Ek galat press, aur saari mehnat gayi.

## Poora solution

[[code-tabs]]
