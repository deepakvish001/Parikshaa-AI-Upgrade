## Idea

`z-index` poore page me jagah nahi batata. Wo ek group ke andar ki jagah hai, jise **stacking context** kehte hain. `.bar` ke paas position aur `z-index: 1` hai, isliye wo aisa hi ek group hai. Menu ka 9999 sirf bar ke andar jeetta hai. Bahar poora bar 1 gina jaata hai, aur 2 wali pictures uske upar aa jaati hain.

Isliye ye mat poochho "kaunsa number bada hai?" Poochho "kin groups ki tulna ho rahi hai?"

## Kadam-kadam

**1. Products ko ek group me band karo.**

```css
main { isolation: isolate; }
```

Ye ek stacking context banata hai aur kuch nahi badalta. Badges ka 50 aur pictures ka 2 ab sirf `main` ke andar gine jaate hain. Bahar se dekho to `main` level 0 par hai, bar 1 par aur notice 30 par. Yahi order chahiye tha, aur menu ko koi number chahiye hi nahi.

**2. Menu ko button ke neeche rakho.**

```css
.picker { position: relative; }
.menu { top: calc(100% + 8px); left: 0; width: 260px; }
```

Menu pehle se absolute tha, isliye wo jagah nahi leta. Ab wo `.picker` se naapa jaata hai, jo button jitna hi ooncha hai.

**3. Use sabke liye band karo.**

```css
.menu-button[aria-expanded="false"] + .menu { display: none; }
```

Style wahi attribute padhta hai jo screen reader padhta hai, isliye dono kabhi alag baat nahi kahenge. `display: none` links ko Tab ke raaste se bhi hata deta hai.

## Aam galtiyan

- **Menu par aur bada number.** Wo apne group se bahar nahi ja sakta, number kuch bhi ho.
- **Bar par `z-index: 10`.** Ye pictures se jeetta hai, par badges ke 50 se nahi. Laptop par shayad pata na chale; phone par badge ek link par baith jaata hai.
- **Bar par `z-index: 9999`.** Ab menu notice ko bhi dhak deta hai.
- **Band ke liye `opacity: 0`.** Links dikhte nahi, par Tab phir bhi un par rukta hai.

## Poora solution

[[code-tabs]]
