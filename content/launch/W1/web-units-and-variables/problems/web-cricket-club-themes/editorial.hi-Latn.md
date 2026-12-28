## Idea

Theme tees rangon ki list nahi hai. Ye **har club ke do faisle** hain, ek hue aur ek kona, aur formulas ka ek set jo saare clubs baantte hain. Mushkil hissa ye hai ki formulas ka hisaab kahan hota hai.

## Kadam-kadam

**1. Faisle.** Har club do baatein kehta hai, bas:

```css
[data-club="owls"] { --hue: 262; --radius: 20px; }
```

**2. Formulas.** Wo *har* us element par hain jahan se koi club shuru hota hai:

```css
[data-club] {
  --deep: hsl(var(--hue) 70% 18%);
  --main: hsl(var(--hue) 70% 30%);
  --small-radius: calc(var(--radius) / 2);
}
```

Bina value ka `[data-club]` `<html>` tag, champions ke card aur guest ke card, teenon par lagta hai. Har ek apne hue se apne shades banata hai. Guest ko apna alag rule nahi chahiye.

**3. Parts.** Wo sirf shade ka naam lete hain: `.button { background-color: var(--main); }`. Kisi part ko nahi pata ki clubs kitne hain.

## `:root` jaal kyun hai

`var()` usi element par badla jaata hai jahan line likhi hai. `--main` agar `:root` par ho, to browser page ka hue daal kar ek taiyaar violet bana leta hai. Wahi taiyaar rang inherit hota hai. Card `--hue` badalta hai, par use dobara koi poochhta hi nahi.

Club badalna phir bhi chalta hai, kyunki khud `:root` badalta hai. Galti tabhi dikhti hai jab ek page par do clubs hon.

## States

- **Mouse ke neeche.** `:hover` aur `:disabled` barabar taakat ke hain, isliye baad wala rule jeetta hai. Disabled button par bhi hover hota hai: booking ke theek baad mouse usi par hota hai. Uska rule aakhir me rakho.
- **Focus.** `:focus-visible` keyboard walon ke liye aur text fields ke liye sach hota hai. `3px` ki jagah se ring white card par khada hota hai, jahan wo aasani se dikhta hai.

## Kya sab padh sakte hain?

| Jodi | kites | owls | terns | chahiye |
|---|---|---|---|---|
| main par white | 8.8 | 12.7 | 5.3 | 4.5 |
| pale par deep | 11.4 | 12.9 | 9.0 | 4.5 |
| disabled shabd | 5.5 | 5.9 | 4.9 | koi nahi |
| white par line | 5.7 | 7.5 | 4.0 | 3 |
| pale par spark | 3.9 | 3.6 | 8.5 | 3 |

`hsl()` me barabar lightness aankh ke liye barabar nahi hoti: teal violet se kaafi zyada chamakta hai. Hue 60 wale yellow club me main par white sirf 4.1 deta hai, isliye use aur gehra main chahiye. Har naya hue jaancho.

## Aam galtiyan

- **`:focus-visible` ki jagah `:focus`.** Ring har mouse click ke baad tika rehta hai. Phir log use hata dete hain, aur keyboard wale apni jagah kho dete hain.
- **Haath se likhe rang ka ring.** Pehle club par jachta hai, baaki me bhatka hua lagta hai.
- **Har club ke shades haath se likhna.** Teen clubs tak chalta hai, guest par toot jaata hai.

## Poora solution

[[code-tabs]]
