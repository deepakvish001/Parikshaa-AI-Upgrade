## Idea

Field ke paas likhe shabd sirf hamari aankhon ke liye us field ke hain. Browser ko bas kuch bold text dikhta hai, aur phir ek box. `<label>` is rishte ko sach me jodta hai: "ye shabd us field ka naam hain".

## Kadam-kadam

**1. Field ki `id` padho.** Yahan har field ke paas ye pehle se hai, aur sab alag hain:

```html
<input id="reader" name="full_name" type="text">
```

**2. Label likho aur usi `id` ki taraf ishaara karo.** `for` me wahi `id` aati hai, akshar-akshar same:

```html
<label for="reader">Full name</label>
```

Ab shabdon par click karne se cursor field me pahunch jaata hai. Phone par isse bahut madad milti hai, kyunki shabd aur box milkar tap karne ki badi jagah ban jaate hain. Reader field par aata hai to screen reader "Full name" bolta hai.

**3. Teesre field ke saath bhi yahi karo.** Uske paas sirf `placeholder` tha. Wo box ke andar ka hint hai, aur pehla akshar likhte hi gayab ho jaata hai. Field ke upar label likho aur placeholder hata do.

**4. Test karo.** Har label par ek baar click karo. Cursor na hile to samjho `for` aur `id` same nahi hain.

Ek doosra tareeka bhi hai: field ko label ke andar rakh do. Tab `for` ki zaroorat nahi.

```html
<label>Full name <input id="reader" name="full_name" type="text"></label>
```

## Aam galtiyan

- **`for` me `name` likh dena.** `for="full_name"` ko kuch nahi milta. `name` bheje jaane wale data ke liye hai; `for` sirf `id` dhoondhta hai.
- **Field ke bagal me bina `for` ka label.** Page sahi dikhta hai, par shabd kisi se jude nahi hain.
- **Copy ki hui line.** Do labels par `for="home"` ho to dono doosre field par le jaate hain, aur teesra bina naam ke reh jaata hai.
- **Purane shabd page par chhod dena.** Phir sabko ek hi cheez do baar padhni padti hai.

## Poora solution

[[code-tabs]]
