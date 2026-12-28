## Idea

Field ka naam badalna matlab use padhne wale har kisi ko todna, jab tak beech me aisa waqt na ho jab **dono naam chalein**. Pehle naya naam aata hai aur purana bhi rehta hai. Phir jo purana bhejte hain unhe batate hain, aur dekhte hain ki wo kaun hain. List shaant ho jaaye, tab purana naam jaata hai.

## Ek-ek kadam

**1. Sach ek hi jagah.** Store sirf paise jaanta hai. `fare` jawab dete waqt banta hai, isliye dono kabhi alag baat nahi keh sakte:

```js
const show = ({ route, farePaise }) => ({ route, fare: farePaise / 100, farePaise });
```

**2. Bheja tha ya nahi?** `"fare" in body` poochho, `if (body.fare)` nahi. Free ride ka fare `0` hai, aur `0` false gina jaata hai.

**3. Rupees se paise.** JavaScript me `19.99 * 100` hota hai `1998.9999999999998`, zyadatar languages me bhi. `Math.round` ise theek karta hai, aur dono rakam milane se pehle aana chahiye.

**4. Dono aaye, par barabar nahi.** Bhejne wale ka matlab kaun sa tha? Hum jaan nahi sakte, isliye chunte bhi nahi: `400`.

**5. Sahi logon ko batao.** `Deprecation` (RFC 9745) me waqt seconds me hota hai, aage `@` ke saath; `getTime()` milliseconds deta hai, isliye 1000 se bhaag do. `Sunset` (RFC 8594) usse purana hai aur usme HTTP date hoti hai, bilkul wahi jo `toUTCString()` likhta hai. Client inhe dekh kar apne log me warning likh sakta hai.

**6. Bhejne walon ko gino.** `Set` har naam ek baar rakhta hai. Hume sirf wo dikhte hain jo purana naam **bhejte** hain. Jawab me se use kaun padhta hai, ye hum nahi dekh sakte. Isiliye ant ke liye tareekh chahiye, sirf shaant list kaafi nahi.

Kaam par step 2 aksar `STEP` jaisi setting hota hai, taaki koi bhooli hui app nikal aaye to ek minute me wapas ja sakein.

## Aam galtiyan

- **Har jawab par ye headers.** Tab jo badal chuke hain unhe bhi warning milti hai, aur jaldi hi koi warning nahi padhta.
- **`farePaise || fare * 100`.** `farePaise: 0` ho to ye galat taraf jaata hai.
- **`Math.round` bhoolna.** Poore rupees hafton chalte hain, phir pehla `19.99` fail hota hai.
- **Step 2 me `fare` ko chupchaap chhod dena.** Purani app ko `200` milta hai, ya kisi aur field ka error. Saaf batao ki ye naam ab nahi hai.

## Poora solution

[[code-tabs]]
