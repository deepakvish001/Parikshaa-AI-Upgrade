## Idea

Notice strip do aise kaam karti hai jinka aapas me koi lena-dena nahi. Andar se wo ek **row** hai jisme ek hissa khinchta hai. Bahar se wo ek box hai jo upar **chipakta** hai. Dono ko ek ke baad ek karo, to har ek ko bas kuch lines chahiye.

## Kadam-kadam

**1. Row banao.** `display: flex` hisson ko saath-saath rakhta hai, aur `align-items: center` unke beech ko ek line par laata hai. `gap` jagah sirf hisson ke beech banata hai, kinaron par nahi:

```css
.strip {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
}
```

**2. Batao kaun badhega aur kaun nahi.** Text khinchne wala hissa hai. Icon aur button apna size rakhte hain:

```css
.strip-text { flex: 1; }
.strip-icon, .strip-button { flex: none; }
```

`flex: 1` ka matlab hai "jo bacha hai wo le lo". Isse button bina kisi margin ke right kinare par pahunch jaata hai. `flex: none` ka matlab hai "na badho, na sikudo", isliye phone par text nayi line me jaata hai aur `Got it` poora rehta hai.

**3. Use chipkao.**

```css
.strip {
  position: sticky;
  top: 0;
  z-index: 1;
}
```

Sticky box tab tak saada box hai jab tak scroll us tak nahi pahunchta. Phir wo screen ke top se `0` pixel par ruk jaata hai. `z-index` use baad me aane wali position wali cheezon ke oopar rakhta hai.

## Aam galtiyan

- **`position: fixed`.** Fixed box page se nikal jaata hai, isliye heading uske neeche khisak jaati hai. Phir body ka margin andaze se dena padta hai, aur text ke nayi line me jaate hi andaza galat ho jaata hai.
- **`top` bhoolna.** Uske bina `sticky` ke paas chipakne ki koi line nahi, aur kuch nahi hota.
- **`flex: 1` ki jagah `justify-content: space-between`.** Button kinare tak jaata hai, par text beech me latakta hai aur khaali jagah use nahi karta.
- **Sirf ek width par test karna.** Preview ko 320 px tak kheencho. Jo hissa zyada sikudta hai wo wahin pakda jaata hai.

## Poora solution

[[code-tabs]]
