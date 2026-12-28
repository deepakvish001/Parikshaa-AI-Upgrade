## Idea

Field ya button us form ka hota hai jiske andar wo hai. Jab uske aas-paas koi form na ho, to `form` attribute me kisi form ki `id` likh sakte hain. Phir hissa page par kahan khada hai, isse fark nahi padta.

## Kadam-kadam

**1. Teeno hisson ko jodo.** Form ki `id="meals"` hai, isliye bar ke har hisse ko `form="meals"` milta hai:

```html
<input id="phone" name="phone" type="tel" form="meals" required>
```

Ab phone number plates ke saath jaata hai, aur uska `required` rule bhi is form me gina jaata hai. Bar ko khud kuchh nahi chahiye: `form` fields aur buttons par chalta hai, `<div>` par nahi.

**2. Draft ko jaane do.** Save draft ko rules chhodne hain, Send the count ko nahi. Isliye switch ek hi button par lagta hai:

```html
<button type="submit" name="step" value="draft" form="meals" formnovalidate>Save draft</button>
```

**3. Enter ke baare me socho.** Jab koi field me Enter dabata hai, browser aise chalta hai jaise form ka **default button** click hua ho. Wo HTML me form ka pehla submit button hai. `form` se jude buttons bhi gine jaate hain. Starter me Save draft pehle hai, isliye Enter bina kisi jaanch ke draft save kar deta. Send the count ko pehle rakho:

```html
<button type="submit" name="step" value="send" form="meals">Send the count</button>
<button type="submit" name="step" value="draft" form="meals" formnovalidate>Save draft</button>
```

**4. Doosre form** me kuchh nahi badalna. Uska button `wishes` ke andar hai, isliye wo sirf usi form ko bhejta hai.

## Aam galtiyan

- **Draft button pehle.** Mouse se dono buttons chalte hain, galti sirf keyboard se dikhti hai: guest Enter dabata hai aur sochta hai ki count chala gaya.
- **Form par `novalidate`.** Ye dono buttons ke liye rules band kar deta hai, aur khaali counts kitchen tak pahunchte hain.
- **Sirf buttons jude hain.** Form jaata hai, par phone number ke bina, aur koi nahi batata ki field khaali hai.
- **Draft ke liye `type="button"`.** Tab Enter sahi hai, par aisa button kuchh nahi bhejta.

Order ko sirf CSS se theek mat karo. `order` wo badalta hai jo dikhta hai, ye nahi ki default button kaunsa hai.

## Poora solution

[[code-tabs]]
