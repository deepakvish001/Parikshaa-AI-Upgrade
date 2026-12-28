## Idea

Jo bar hamesha dikhta hai, wo page se bahar aa chuka hai: wo screen ke sheeshe par chipka hai, aur page uske neeche se khisakta hai. Page ko ye pata nahi hota. Isliye kaam teen hain: bar ko sheeshe par lagao, page ke end me jagah chhodo, aur browser ko batao ki screen ka kaunsa hissa dhaka hua hai.

## Kadam-kadam

**1. Bar ko sheeshe par lagao.** `inset` top, right, bottom aur left leta hai. Teen kinare hume chahiye, aur top khula rehta hai:

```css
.bar {
  position: fixed;
  inset: auto 0 0;
}
```

Fixed box tab tak apne content jitna hi chauda hota hai jab tak use dono side na do. Right aur left ke do zero use kheench dete hain.

**2. End me jagah chhodo.** Fixed box koi jagah nahi leta, isliye page ab `72px` chhota pad gaya hai, aur uski aakhri line bar ke neeche se kabhi nikal nahi sakti:

```css
body {
  padding-bottom: var(--bar-height);
}
```

**3. Browser ko bar ke baare me batao.** Tab focus ko aage le jaata hai, to browser tabhi scroll karta hai jab button screen ke bahar ho. Bar ke neeche wala button screen ke andar hai, isliye kuch nahi hilta. `scroll-padding-bottom` kehta hai "ye patti dikhne wali jagah me mat gino":

```css
html {
  scroll-padding-bottom: calc(var(--bar-height) + 16px);
}
```

Ye `html` par hai, kyunki scroll `html` hi hota hai. Extra `16px` focus ring ke liye jagah chhodta hai.

**4. Ek height, ek jagah.** Saare rules `--bar-height` padhte hain, isliye `120px` wale phone ke liye nayi line nahi chahiye.

## Aam galtiyan

- **Sirf `bottom: 0`.** Bar apne content jitna sikud jaata hai aur left kone me pada rehta hai.
- **`72px` likh dena.** Laptop par sahi hai. Phone par 48 px dhake reh jaate hain.
- **Keyboard ko bhoolna.** Mouse wala haath se scroll karta hai aur use dikkat nahi dikhti. Tab wala aisa button dabata hai jo kisi ko dikhta hi nahi.
- **Sirf `position: sticky`.** Lambi screen par bar wahin ruk jaata hai jahan list khatam hoti hai, yaani screen ke beech me.

## Poora solution

[[code-tabs]]
