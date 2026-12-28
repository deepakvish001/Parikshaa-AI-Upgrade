## Maine kya dekha

Maine Room 5 se sign in kiya aur usi town ke saath ek note chhoda. Tab par turant "Free lunch" aa gaya. Browser me sirf nuksaan dikhta hai, isliye maine page ko text ki tarah padha (`curl` ya "View source"). Town usme teen baar tha: ek baar `Pune&lt;img`, note ke andar, aur do baar `Pune<img`, town ke button me.

Wahi town, ek jagah theek se rakha hua aur doosri jagah nahi. Yaani sawaal note ka tha hi nahi; sawaal ye tha ki **kaun si jagah bhool gayi**.

## Town jo page ka hissa ban gaya

`html.js` me `escape` hai, aur card use har field ke liye use karta hai. Button nahi karta:

```js
const townButton = (town) => `<button type="button" data-town="${town}">${town}</button>`;
```

Ye chook aasaan hai. `townsOf(notes)` hamari apni list lagti hai, par uska har shabd kisi guest ne type kiya hai. Repair hai us line ki dono jagah `escape(town)`. Attribute wali jagah me quotes bhi badalne chahiye: sirf `<` aur `>` badlo to `Hampi" title="…` jaisa town attribute ko khatam karke naya shuru kar deta hai. Hamara `escape` paanchon signs badalta hai.

Phir maine dhundha ki `townsOf` aur kahan use hota hai. Ek jagah hai, `print-page.js`, wahi chook. Kisi ne shikayat nahi ki, kyunki use sirf Sheela kholti hain. Wahi sabse buri jagah hai: script owner ke sign-in ke saath chalti.

## Niyam jo hamesha haan kehta tha

Anjali ke note ke liye maine Farhan ban kar `PATCH /api/notes/3` bheja. Jawab `200` aaya. Route poochta to hai, aur `rights.js` me niyam sahi hai:

```js
if (!mayChange(req.guestId, note)) return res.status(403).json({ error: "Not your note" });
```

Par `mayChange` `async` hai. Wapas ek promise aata hai, aur promise ek object hai, isliye wo true gina jaata hai, baad me usme kuch bhi nikle. `!mayChange(…)` kabhi true nahi hota. Repair hai `!(await mayChange(…))`, yahan aur `DELETE` route me bhi, jahan wahi line thi.

## Chhoti repair kam kyun padti hai

- **Save karte waqt text saaf karna** ravivar wale note ko utna hi nuksaandeh chhod deta hai, aur `Salem & Erode` `Salem &amp; Erode` ban kar store hota hai, jo API phir bahar deti hai.
- **Script tags nikaal dena** is note ko chhoota bhi nahi: usme koi script tag hai hi nahi.
- **Sirf shikayat wali jagah theek karna** print page aur Remove button ko khula chhod deta hai.

## Ise pehle kaise dekhein

Ek test guest rakho jiska naam `<b>"Asha" & Co</b>` ho, aur har page use lekar dekho. Aur jo niyam na kehta hai, uske liye ek test ho jo na ki ummeed kare: hamesha haan kehne wala check har khushi wale test me pass hota hai.

## Poora solution

[[code-tabs]]
