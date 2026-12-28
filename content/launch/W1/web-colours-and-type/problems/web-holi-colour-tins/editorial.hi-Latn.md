## Idea

Screen har colour teen lights se banati hai: red, green aur blue. Hex aur `rgb()` dono batate hain ki har light kitni tez hai. `hsl()` colour ko hamari bhasha ke kareeb batata hai: kaunsa colour, kitna gehra, kitna halka. Browser teenon ko ek hi cheez me badal deta hai, isliye **colour jis form me mila hai usi me likh do**. Badalne ki zaroorat nahi.

## Kadam-kadam

**1. Hex.** Chhe digits ke aage `#` lagao. Ye teen jode hain: `F4` red hai, `C2` green, `0D` blue. Har joda `00` (band) se `FF` (poora, 255) tak ginta hai. Chhote aur bade letters ka matlab ek hi hai.

```css
.tin-haldi {
  background-color: #f4c20d;
}
```

**2. Matra.** Wahi teen lights, 0 se 255 tak ke aam numbers me. Order hamesha red, green, blue hai:

```css
.tin-mehendi {
  background-color: rgb(24, 110, 62);
}
```

**3. Hue, saturation, lightness.** Hue colour ke chakkar par ek jagah hai, 0 se 360 tak: 0 red hai, 120 green, 240 blue, aur 330 red se theek pehle wala pink. Saturation grey se gehre ki taraf jaata hai. Lightness black (0%) se white (100%) tak jaati hai:

```css
.tin-gulal {
  background-color: hsl(330, 80%, 40%);
}
```

Jab kisi colour ka halka ya gehra roop chahiye tab ye form kaam aata hai: sirf aakhri number badlo.

**4. Do properties, do kaam.** `background-color` box ko rangta hai. `color` shabdon ko rangta hai. `color` andar ke elements tak bhi pahunchta hai, isliye dibbe par likhi ek line naam, wazan aur daam, sab tak jaati hai.

## Aam galtiyan

- **Text aur background ulat gaye.** Page phir bhi rangeen dikhta hai, isliye galti nazar se chhoot jaati hai. `color` ka matlab box kabhi nahi hota.
- **Ek digit chhoot gaya.** `#1f3fa` me paanch digits hain. Ye koi colour nahi, aur browser poori line chupchaap chhod deta hai: dibba grey reh jaata hai. Koi colour na dikhe to uske digits gino.
- **Saturation aur lightness ulat gaye.** `hsl(330, 40%, 80%)` ek feeka pink hai. Order naam me hi hai: h, s, l.
- **Sirf naam ko colour dena.** Tab baaki shabd grey reh jaate hain. `color` dibbe par likho aur use andar pahunchne do.

## Poora solution

[[code-tabs]]
