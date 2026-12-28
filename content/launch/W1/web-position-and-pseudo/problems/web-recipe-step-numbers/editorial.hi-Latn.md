## Idea

CSS counter ek number hai jise browser page par neeche jaate hue saath rakhta hai. Tum batate ho ki wo kahan shuru ho, kahan badhe, aur kahan dikhe. HTML me numbers nahi rehte, isliye beech me naya step aaye to baaki ke numbers apne aap badal jaate hain.

## Kadam-kadam

**1. Shuru karo aur gino.** List har part me ek baar aati hai, isliye wahi counter ko wapas 0 karti hai. Har step 1 jodta hai:

```css
.steps { counter-reset: step; }
.step { counter-increment: step; }
```

**2. Dikhao.** `content` counters aur texts ko ek ke baad ek jod sakta hai:

```css
.step::before {
  content: counter(part) "." counter(step);
}
```

`part` ko list ke bahar ka section ginta hai. Uske andar ki har cheez wo value padh sakti hai.

**3. Minutes.** `attr()` us element ka attribute padhta hai jiska wo pseudo-element hai:

```css
.step[data-min]::after {
  content: attr(data-min) " min";
}
```

`[data-min]` selector zaroori hai. `content` ke bina pseudo-element banta hi nahi, isliye bina minutes wale step ko label nahi milta.

## Aam galtiyan

- **Reset poore page par.** Ginti chalti rehti hai, aur doosra part `2.11` se shuru hota hai.
- **Reset step par.** Har step counter ko 0 karke 1 jodta hai, isliye har step `1.1` hota hai.
- **Har step par `::after`.** Attribute na ho to text khaali aata hai, aur page par akela "min" reh jaata hai.

Ek baat ka dhyan: `content` ka text normal text ki tarah select ya search nahi hota. Use numbers jaise labels ke liye rakho, recipe ke liye nahi.

## Poora solution

[[code-tabs]]
