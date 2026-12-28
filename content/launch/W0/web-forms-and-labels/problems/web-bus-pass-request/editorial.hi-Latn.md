## Idea

Jab saare jawab pehle se pata hon, to logon se likhwao mat. Unhe chunne do. List ke har option ke do pehlu hote hain: **text** jo insaan padhta hai, aur **value** jo office ko milti hai. Dono ka same hona zaroori nahi.

## Kadam-kadam

**1. Har field ko `name` do.** Iske bina form bhejte waqt browser us field ko chhod deta hai. `id` label ke liye hai, `name` data ke liye:

```html
<input id="student" name="student" type="text">
```

**2. Do pehlu wala option likho.** Shabd tags ke beech me aate hain, code `value` me:

```html
<option value="V2">Rampur</option>
```

`value` na likho to form wahi shabd bhej deta hai: `Rampur`.

**3. Shuru me ek prompt rakho.** Sabse pehle `<option value="">Choose a route</option>` aata hai. List hamesha koi na koi option dikhati hai; prompt na ho to wo `Railway Station` dikhati, aur jaldi me koi student galat pass maang leta. Khaali value se office ko pata chalta hai ki kuch chuna hi nahi gaya. Baad me tum `<select>` par `required` laga sakte ho, tab browser is option ke saath form nahi bhejega.

**4. Routes ko groups me rakho.** `<optgroup>` apne options ko gher leta hai, aur uska naam `label` attribute me hota hai:

```html
<optgroup label="Village routes">
  <option value="V2">Rampur</option>
  <option value="V7">Sonpur</option>
</optgroup>
```

Browser ye naam routes ke upar dikhata hai, aur use koi chun nahi sakta.

**5. Wajah likhne ke liye jagah do.** `<textarea rows="4">` ek saath chaar lines dikhata hai. Ye limit nahi hai: text lamba ho to scroll hota hai. Ise closing tag chahiye, aur tags ke beech jo likhoge wo student ko pehle se bhara hua milega, isliye wahan space bhi mat chhodo.

## Aam galtiyan

- **Group ke naam disabled options me.** Dikhte heading jaise hain, par routes unke hote nahi.
- **Prompt par `value=""` na hona.** Tab office ko `Choose a route` naam ka route milta hai.
- **`<optgroup>City routes</optgroup>`.** Naam `label` me aata hai, tags ke beech me nahi.
- **Wajah ke liye ek line ka `<input>`.** Usme nayi line shuru nahi hoti, aur lambe text ka sirf ek hissa dikhta hai.

## Poora solution

[[code-tabs]]
