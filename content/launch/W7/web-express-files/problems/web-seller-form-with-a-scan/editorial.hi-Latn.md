## Idea

Ek request teen cheezein maangti hai: do files aur ek listing. Seller ke paas kabhi inka sirf ek hissa nahi rehna chahiye. Isliye kaam ke do hisse hain. **Pehle sab kuch dekho, jab tak kuch likha nahi.** Phir likho, aur koi bhi kadam fail ho to is request ne jo likha wo sab wapas lo.

## Ek-ek kadam

**1. Form padho.** Browser ka `Response` multipart body ko alag-alag kar sakta hai, aur Node me bhi wahi class hai. Use bytes do aur caller ka `Content-Type`, jisme fields ko alag karne wali line hoti hai:

```js
await new Response(req.body, { headers: { "Content-Type": type } }).formData();
```

Body form na ho to ye throw karta hai. Galti caller ki hai, isliye 400.

**2. Field chaar me se ek cheez hai.** `form.get` `null`, text, ya `File` deta hai. Chauthi cheez khaali naam aur 0 bytes wali `File` hai: browser aise kehta hai "kuch nahi chuna". Ye case chhoot jaaye to bina back scan wale har seller ko error milta hai.

**3. Jaldi mana karo.** Pehle size, phir kind, **dono** files ka, pehle save se pehle. Yahan mana karne par saaf karne ko kuch hota hi nahi.

**4. Naam hamara hai.** `File.name` kisi anjaan ne likha hai. Wo `../kinds.js` ho sakta hai, ya wahi `front.gif` jo das phone bhejte hain. Hum use dikhane ke liye label ki tarah rakhte hain, aur disk ka naam `randomUUID()` banata hai.

**5. Wapas lo.** Naam pehle save se pehle pata hain. Koi save ya `add` fail ho to sab hataye jaate hain, wo bhi jiska save fail hua, kyunki bhari hui disk aadhi file chhod deti hai. Jo naam wahan nahi hai, us par `remove` shikayat nahi karta.

**6. Sabka intezaar karo.** `Promise.all` pehli failure par throw karta hai jabki doosra save chalta rehta hai. Hum saaf karte hain, jawab dete hain, aur phir der wali file folder me aa girti hai. `Promise.allSettled` har save ke khatam hone tak rukta hai.

## Aam galtiyan

- **Cover save karke phir back ko dekhna.** Likhne me yahi order aata hai, aur har kharab back ke baad ek file reh jaati hai.
- **Sirf saves ke aas-paas safai.** Store sabse aakhir me aata hai aur wo bhi mana kar sakta hai.
- **500 me error ke apne words bhejna.** Wo anjaan ko aapki disk ke baare me batate hain; unhe log karo.

Kaam par `busboy` ya `multer` jaisa package bade forms ko tukda-tukda padhta hai, kyunki yahan poora form memory me hota hai. Program beech me band bhi ho sakta hai, tab koi `catch` nahi chalta. Isliye log pehle temporary naam se save karte hain, ya ek job rakhte hain jo bina listing wali purani files hatata hai.

## Poora solution

[[code-tabs]]
