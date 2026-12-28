## Idea

CSS ka rule ek hi vaakya hai: **kaun, aur kya badlega**. "Kaun" batane ka sabse aasaan tareeka hai tag ka naam. Phir browser khud aise har tag ko dhoondh leta hai, isliye poore board ke liye teen chhote rule kaafi hain.

## Kadam-kadam

**1. Headings lo.** Taiyaar rule ka dhaancha copy karo aur sirf do cheezein badlo, tag aur value:

```css
h2 {
  color: rgb(15, 94, 89);
}
```

Naam akela likha jaata hai, bina `<` aur `>` ke. Teeno headings ek saath badalti hain, kyunki rule ek tarah ke tag ki baat karta hai, kisi ek jagah ki nahi.

**2. Zaroori shabd lo.** Phir wahi dhaancha, is baar `strong` ke saath. Ye tag paragraph ke andar hai, par usse farak nahi padta: rule tag ka naam dekhta hai, uske aas-paas kya hai ye nahi.

**3. Samay lo.** Yahan sirf property nayi hai:

```css
time {
  background-color: rgb(255, 224, 130);
}
```

`background-color` text ke peeche ki jagah rangta hai, aur akshar apna rang rakhte hain.

**4. Button dabao.** Doosra notice baad me aata hai, jisme ek samay heading me hai aur ek zaroori shabd list me. Wo turant rang jaata hai. Rule ek baar chal kar khatam nahi hota: page par aane wale har naye tag par bhi lagta hai.

## Aam galtiyan

- **Tag se pehle dot.** `.strong` kuch aur dhoondhta hai, yaani is naam ki class. Tag ke naam se pehle kuch nahi lagta.
- **`}` bhool jaana.** Browser samajhta hai ki agla rule abhi pehle wale ke andar hi hai, isliye agla rule chalta hua nahi dikhta. Har rule ko dono brackets do.
- **Peele rang ke liye `color`.** Isse akshar hi peele ho jaate hain, aur cream kaagaz par unhe koi padh nahi sakta.
- **`p time`.** Ye sirf paragraph ke andar wale samay dhoondhta hai, aur list ya heading wale chhoot jaate hain.

## Poora solution

[[code-tabs]]
