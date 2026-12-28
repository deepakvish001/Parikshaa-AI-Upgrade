## Idea

Yahan do layouts hain, ek ke andar ek. Card kitna ooncha hoga, ye shelf tay karti hai. **Jis height ki zaroorat nahi, uska kya hoga**, ye card tay karta hai. Pehla kaam grid muft me karta hai. Doosra tumhara hai: saari khaali height ek hi jagah jaati hai, note aur foot ke beech.

## Kadam-kadam

**1. Shelf.** Ek column ke liye bas grid aur gap chahiye. Teen columns 640 px par aate hain:

```css
.shelf {
  display: grid;
  gap: 20px;
}

@media (min-width: 640px) {
  .shelf {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
```

Row apne sabse oonche card jitni oonchi hoti hai, aur baaki cards khinch kar utne ho jaate hain. Yaani cards pehle se barabar hain. Par chhote card ke andar text abhi bhi upar hi baitha hai, ek ke baad ek, aur khaali jagah foot ke neeche padi hai.

**2. Card.** Har card ko bhi grid banao, chaar hisson ke liye chaar rows:

```css
.book {
  display: grid;
  grid-template-rows: auto auto 1fr auto;
}
```

`auto` rows apne content jitni oonchi hoti hain: cover, title, foot. Jo bacha, wo sab `1fr` wali row leti hai. Note usi row me rehta hai aur uska text upar hota hai, isliye khaali jagah uske neeche dikhti hai aur foot ko neeche dhakel deti hai.

**3. Phone par** har card apni row me akela hai. Khaali height hai hi nahi, isliye `1fr` wali row bas note jitni oonchi hai. Card ke liye media query nahi chahiye.

**Doosra tareeka.** Flex column bhi yahi kaam karta hai:

```css
.book {
  display: flex;
  flex-direction: column;
}

.foot {
  margin-top: auto;
}
```

`auto` margin apni taraf ki saari khaali jagah le leta hai. Isme rows ki list bhi nahi chahiye: kisi card me ek line zyada ho, tab bhi foot sabse neeche jaata hai. Jab hisson ki ginti badal sakti ho, tab ye wala chuno.

## Aam galtiyan

- **Sirf shelf ka layout.** Boxes barabar hain, par foot lines alag-alag oonchai par hain.
- **Card me `justify-content: space-between`.** Ye khaali jagah chaaron hisson ke beech baant deta hai, isliye note apne title se door chala jaata hai.
- **Pakki height**, jaise `height: 520px`. Ek screen par theek dikhti hai. Phone par chhote cards me bada khaali hissa ban jaata hai, aur zyada lamba note apne box se bahar nikal sakta hai.
- **Foot par `position: absolute`.** Tab card apni height me foot ko ginta hi nahi. Sabse lambe note wale card me foot aakhri line ke upar chadh jaata hai.

## Poora solution

[[code-tabs]]
