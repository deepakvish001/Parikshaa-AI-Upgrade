## Idea

List apne items ko ek ke neeche ek rakhti hai, kyunki har `li` ek block hai aur block poori line apne liye leta hai. Items ko badalna nahi hai. Unke **parent** ko batana hai ki apne children ko alag tarike se rakhe.

## Kadam-kadam

**1. Parent se baat karo.** Row numbers ke aapas ki baat hai, isliye rule us box par jaata hai jisme sab hain:

```css
.routes {
  display: flex;
}
```

`display: flex` se seedhe children left se right ek row me khade ho jaate hain. Kisi child ko apna rule nahi chahiye. Ek number wala stop bhi chalta hai, kyunki yahan koi ginti nahi hai.

**2. Unke beech jagah maango.** Abhi wo aapas me chipke hain. Usi parent par ek line aur:

```css
.routes {
  gap: 12px;
}
```

`gap` jagah do padosiyon ke **beech** banata hai, aur kahin nahi. Teen numbers me do jagah, do numbers me ek, aur akele number me koi nahi. Isliye bahari kinare apne aap saaf rehte hain.

## Aam galtiyan

- **`.route` par `display: flex`.** Tab har number apne hi text ka parent ban jaata hai, aur list waise hi column rehti hai. Hamesha pucho: kiske children ko hilna hai?
- **Har number par margin.** `margin-right: 12px` beech me sahi lagta hai, par aakhri number par bhi lagta hai. Dekho dark board end me kaise zyada lamba ho jaata hai. `margin: 0 6px` se dono kinaron par jagah aa jaati hai.
- **`display: flex` ke bina `gap`.** Saadi list me `gap` ke paas karne ko kuch nahi hota, isliye kuch nahi badalta.

## Yaad rakho

Parent apne children ko rakhta hai. `display: flex` row deta hai, `gap` uske andar ki jagah.

## Poora solution

[[code-tabs]]
