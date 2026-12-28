## Idea

Naya form galat nahi hota, bas khaali hota hai. Browser har field ke baare me do baatein yaad rakhta hai: value rules maanti hai ya nahi, aur insaan ne field **use** ki hai ya nahi. `:invalid` sirf pehla sawaal poochta hai. `:user-invalid` dono poochta hai.

## Kadam-kadam

**1. Galat fields.** Element ka naam likhna zaroori nahi, isliye ek hi rule `input` aur `select` dono par chalta hai:

```css
:user-invalid { border-color: #b3261e; }
```

**2. Uske neeche ka note.** Note field ke baad aata hai aur dono ka parent ek hai, isliye `~` us tak pahunch jaata hai:

```css
:user-invalid ~ .bad { display: block; }
```

Shabd zaroori hain. Bahut log is laal aur is green me fark nahi kar paate, par "Donors are 18 to 65 years old" sab padh sakte hain.

**3. Sahi fields.** `:user-valid` iska saathi hai. Ek baat chaunkati hai: khaali optional field koi rule nahi todti, isliye wo valid hai. Button dabne ke baad use bina wajah "Looks right" mil jaata.

**4. Khaali fields ko bahar rakho.** Dono optional fields me placeholder hai, aur `:placeholder-shown` tab tak match karta hai jab tak wo dikhta hai, yaani jab tak field khaali hai:

```css
:user-valid:not(:placeholder-shown) { border-color: #1d7a45; }
```

Jis field me placeholder nahi hai wo `:placeholder-shown` se kabhi match nahi karti, isliye required fields par iska asar nahi padta.

## Aam galtiyan

- **`:invalid` aur `:valid`.** Ye pehle second se sach hote hain, isliye naya page chaar jagah laal hota hai.
- **Akela `:user-valid`.** Khaali email button ke baad green ho jaati hai.
- **Sirf `input` ke rules.** Blood group ek `select` hai. Wo grey rehta hai, aur kisi ko nahi dikhta ki kya baaki hai.
- **`:required:user-valid`.** Khaali email saadi rehti hai, par sahi bhari hui email bhi saadi rehti hai.

## Poora solution

[[code-tabs]]
