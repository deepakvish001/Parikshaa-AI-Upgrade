## Idea

Form jodiyan bhejta hai: ek **name** aur ek **value**. Label logon ke liye hai, `id` label ke liye hai, aur office tak sirf `name` jaata hai. Jis field ka name nahi, wo chhoot jaata hai, aur koi error bhi nahi aata. Isiliye gehra box khaali tha.

## Kadam-kadam

**1. Har field ko name do.** Text field ke liye itna kaafi hai, kyunki log jo likhte hain wahi uski value hai:

```html
<input id="sender" name="sender" type="text">
```

`id` aur `name` ek hi shabd ho sakte hain, par dono ka kaam alag hai. Dono chahiye.

**2. Har option ko value do.** Name `<select>` par hota hai, value har `<option>` par. Value na ho to option apna text hi bhej deta hai, yaani office ko `Glass things` milta:

```html
<option value="glass">Glass things</option>
```

**3. Box ko value do.** Bina value wala box tick hone par `care = on` bhejta hai. `value="yes"` ke saath wo `care = yes` bhejta hai. Tick na ho to kuch bhi nahi jaata: line hoti hi nahi, aur office isi se samajh jaata hai.

**4. Sujhaav do, bandhan nahi.** Sheher `<datalist>` me rehte hain, aur field ka `list` us list ki `id` batata hai:

```html
<input id="town" name="town" type="text" list="towns">
<datalist id="towns">
  <option value="Nashik"></option>
  …
</datalist>
```

Field text field hi rehta hai, isliye Rampur ka parcel bhi ja sakta hai. Sujhaav kaise dikhte hain, ye har browser me thoda alag hota hai.

## Aam galtiyan

- **Sirf `id` dena.** Label chalta hai, page sahi dikhta hai, aur office ko kuch nahi milta.
- **`list` aur list ki `id` alag shabd hain.** Tab koi sheher nahi sujhaya jaata, aur yahan bhi koi error nahi aata.
- **Sheher ke liye `<select>` ya `pattern`.** Dono har us sheher ko bahar kar dete hain jo tumhe yaad nahi aaya.
- **`care = no` wala hidden field.** Ye kisi ne maanga nahi, aur tick hone par office ko `no` aur `yes` dono milte hain.

## Poora solution

[[code-tabs]]
