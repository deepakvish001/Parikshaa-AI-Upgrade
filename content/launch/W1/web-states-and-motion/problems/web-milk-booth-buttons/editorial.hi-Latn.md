## Idea

Button hamesha kisi na kisi haalat me hota hai, aur browser ko wo pata hoti hai. **Pseudo-class** se ek rule sirf ek haalat ki baat karta hai. Isliye rest wala roop ek baar likha jaata hai, aur har haalat sirf utna badalti hai jitna alag hai.

## Kadam-kadam

**1. Mouse.** `:hover` sold out button par bhi sach hota hai, isliye batao ki kaunse buttons:

```css
.order:enabled:hover { background: rgb(18, 52, 94); }
```

**2. Dabaya hua.** `:active` utni der rehta hai jitni der button daba hai. `transform` se khisakne par page ki koi aur cheez nahi hilti:

```css
.order:enabled:active { transform: translateY(2px); }
```

**3. Keyboard.** `:focus` har focus ke baad sach hota hai, click ke baad bhi. `:focus-visible` tab sach hota hai jab browser ko lage ki ring kaam aayegi, aur button ke liye iska matlab hai keyboard:

```css
.order:focus-visible { outline: 3px solid rgb(217, 93, 20); outline-offset: 3px; }
```

Outline jagah nahi leti, isliye paas ka button nahi hilta, jaise `border` se hil jaata.

**4. Sold out.** `:disabled` grey rang aur cursor lagata hai. Asli rang `opacity: .5` se behtar hain, kyunki usse shabd feeke ho jaate hain aur padhna mushkil hota hai.

## Aam galtiyan

- **`outline: none`.** Click ke baad ki ring hatane ke liye likha jaata hai, aur keyboard wala insaan kho jaata hai. `:focus-visible` bina kuch chheene ye kaam karta hai.
- **Rules ka kram.** `.order:hover` aur `.order:disabled` ka wazan barabar hai, isliye baad wala jeetta hai. Hover aakhir me ho to sold out button chamak uthta hai. `:enabled` ke saath kram se fark nahi padta.
- **Sirf hover.** Phone par mouse hota hi nahi. Hover kuch jod sakta hai, par akela ishaara kabhi nahi hona chahiye.

## Poora solution

[[code-tabs]]
