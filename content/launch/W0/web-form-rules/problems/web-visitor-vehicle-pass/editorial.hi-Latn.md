## Idea

Yahan do cheezein saath kaam karti hain. Browser ko ek **rule** chahiye jise wo jaanch sake, aur insaan ko **shabd** chahiye jo batayen ki rule kya hai. Rule `pattern` me rehta hai. Shabd `title` aur hint me rehte hain.

## Kadam-kadam

**1. Shape ko pattern me likho.** Rule ko left se right padho aur har hissa likho:

- A se F tak ka ek letter: `[A-F]`
- ek hyphen: `-`
- 3 ya 4 digits: `[0-9]{3,4}`

```html
<input id="desk" name="desk" type="text" pattern="[A-F]-[0-9]{3,4}"
       title="One letter from A to F, a hyphen, 3 or 4 digits"
       aria-describedby="desk-hint" required>
```

**Poori** value ko fit hona hota hai. Shuru ya ant ka koi nishaan nahi chahiye, aur `C-12045` ruk jaata hai.

**2. Vehicle number** me wahi kaam chaar hisson ke saath hai: `[A-Z]{2} [0-9]{2} [A-Z]{1,3} [0-9]{4}`. Pattern me space ka matlab hai theek ek space. `[A-Z]` sirf capital letters ke liye hai.

**3. Khaali hona galat nahi hai.** Pattern sirf us value ko jaanchta hai jo likhi gayi hai. Khaali Vehicle number pass ho jaata hai, isliye paidal aane wale ko pass milta hai. Khaali Desk code bhi pass ho jaata, isiliye use `required` chahiye.

**4. Message me batao.** Browser ka message sirf itna kehta hai ki format sahi nahi hai. `title` ka text usme jud jaata hai.

**5. Galti se pehle batao.** Hint label ke bahar apni alag line hai:

```html
<p id="desk-hint">Example: C-1204</p>
```

`aria-describedby="desk-hint"` use field se jodta hai. Screen reader pehle label bolta hai, phir hint. Screen par ye line type karte waqt bhi rehti hai, placeholder nahi rehta.

## Aam galtiyan

- **Field ke neeche line, par judi nahi.** Dekhne wala samajh jaata hai ki dono saath hain. Jo Tab se chalta hai use sirf label sunai deta hai.
- **Teesre hisse ke liye `{2}`.** Tab `MH 12 A 7788` ruk jaata hai, jo kisi purane scooter ka sahi number hai.
- **Digits ke liye `{3,}`.** Iska matlab hai "3 ya zyada", isliye 5 digits nikal jaate hain.
- **Dono fields par `required`.** Tab paidal aane wale ko koi vehicle banana padega.

Jis pattern me galti ho, jaise bracket jo band nahi hua, use browser chhod deta hai. Har baar ek galat value se test karo.

## Poora solution

[[code-tabs]]
