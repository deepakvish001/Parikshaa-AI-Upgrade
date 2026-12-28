## Idea

Hum dekh lete hain ki `Rasam` ek naam hai, kyunki wo chhota hai aur ek sentence ke upar khada hai. Browser ko das barabar paragraph dikhte hain. `<dl>` me har line khud batati hai ki wo kya hai: shabd ya matlab. Tab screen reader (page ko bol kar padhne wala program) mehmaan ko bata sakta hai ki kaunsa kya hai.

## Kaun kiska hai?

Ye order se tay hota hai. `<dd>` apne theek upar wale `<dt>` ka hota hai. Isliye na number chahiye, na koi extra attribute.

- **Do matlab.** `Rasam` ke do `<dd>` hain, ek ke baad ek. Dono `Rasam` ke hi hain, kyunki abhi koi naya `<dt>` nahi aaya.
- **Do naam.** Kolkata puchka kehta hai, Delhi golgappa. Dono `<dt>` saath rakho, aur unke baad wala matlab dono ka ho jaata hai:

```html
<dt>Puchka</dt>
<dt>Golgappa</dt>
<dd>A crisp hollow puri, filled with potato and tamarind water.</dd>
```

## Aam galtiyan

- **`<ul>` me bold naam.** Dikhta sahi hai, par bold bas moti syaahi hai. Naam aur matlab ab jodi nahi rahe.
- **Dono naam ek hi `<dt>` me.** Tab `Puchka, Golgappa` ek lamba shabd ban jaata hai. Golgappa dhoondhne wale program ko aisa koi term nahi milta.
- **Matlab do baar likha.** Har naam ke liye ek `<dd>` aaj chal jaata hai. Kal koi unme se sirf ek ko theek karega.
- **Har dish ke liye naya `<dl>`.** Tab ek ek dish ki chaar lists banti hain, ek menu nahi.
- **Heading `<dl>` ke andar.** Uski jagah upar hai. Theek andar sirf `<dt>`, `<dd>`, ya aise group ko rakhne wala `<div>` aa sakta hai.

Jahan bhi naam ke saath uski value ho, wahan `<dl>` lagao: lesson ke shabd, sawaal aur jawaab, ya invitation par "Date", "Place", "Time".

## Poora solution

[[code-tabs]]
