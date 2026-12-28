## Idea

Page par focus sirf ek cheez par hota hai: yahan kisi field par, bahar wale panel par kabhi nahi. `:focus-within` isse ulta dekhta hai. Wo element ke liye tab sach hai jab focus us par ho **ya uske andar kisi bhi cheez par**. Isliye panel apni fields ko jawab de sakta hai, aur focus ke peeche koi script nahi chahiye.

## Kadam-kadam

**1. Panel.** Rule rang badalta hai aur shadow jodta hai. Border `2px` hi rehta hai, isliye page par kuch nahi hilta:

```css
.panel:focus-within {
  background: rgb(255, 255, 255);
  border-color: rgb(31, 58, 104);
}
```

**2. Andar ke hisse.** Haalat selector ke beech me bhi aa sakti hai. Ise padho "us panel ke andar ka number jisme focus hai":

```css
.panel:focus-within .step { background: rgb(184, 50, 42); }
```

**3. Madad ki line.** `visibility: hidden` line ko chhupata hai par jagah rakhta hai; `visible` use dikhata hai. `display: none` hota to neeche ke panels har baar uchhalte.

**4. Wapas aana.** Iske liye kuch likhna nahi hai. Focus jaate hi rule lagta nahi, aur rest wala roop laut aata hai.

## Aam galtiyan

- **`.panel:focus`.** Section par focus aa hi nahi sakta, isliye ye rule kabhi nahi lagta.
- **Fields ke naam likhna.** `.panel:has(input:focus)` address, list aur button ko bhool jaata hai. `:has(:focus)` sahi hota, aur wahi kehta hai jo `:focus-within`.
- **Yahan `:focus-visible`.** Wo ring ki haalat hai. Button par mouse ke click ke baad wo sach nahi hoti, jabki clerk usi panel me kaam kar raha hai.
- **Field ki ring hata dena.** Panel batata hai kaunsa hissa; kaunsi field, ye ab bhi ring hi batati hai.

## Poora solution

[[code-tabs]]
