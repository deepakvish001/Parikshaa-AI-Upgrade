## Idea

Doosre server se poochne ke teen ant ho sakte hain: **haan, nahi, aur kisi ko nahi pata**. `fetch` inhe aapke liye alag nahi karta. Wo tabhi reject hota hai jab koi jawab aaye hi nahi. `404` ya `500` uske liye baaki jawabon jaisa hi ek jawab hai, aur promise poora ho jaata hai. Isliye jawab hum khud alag karte hain, ek hi jagah, aur baaki program ko bas yahi teen words dikhte hain.

## Ek-ek kadam

**1. Address.** Title ko usme `URL` se likhwao:

```js
const address = new URL("/books", village.url);
address.searchParams.set("title", title);
```

Haath se jode text me `Rain & Rice` `&` par hi khatam ho jaata, aur `#` ke baad ka sab kuch bheja hi nahi jaata.

**2. Body se pehle status.** `404` saaf "nahi" hai. 200 se 299 ke bahar ka har doosra status `response.ok` ko false banata hai, aur tab kitaab ke baare me hume kuch nahi pata. In dono sawaalon ke baad hi `copies` padhne ka matlab hai.

**3. Body bhi fail ho sakti hai.** Text sahi JSON na ho to `response.json()` reject hota hai. `try` ke andar `await` ho to wahi ek `catch` ise bhi sunta hai aur kati hui line ko bhi.

**4. Sab ek saath.** `map` teen calls shuru karta hai, aur `Promise.all` unka intezaar karta hai. Uske results `villages` ke kram me hote hain, pehle jawab koi bhi de.

**5. Ek kharaab padosi.** Ek bhi promise reject ho to `Promise.all` turant reject ho jaata hai. Hamare kabhi nahi hote: `ask` har failure ko `"unknown"` bana deta hai. Isliye teesre ki wajah se do achhe jawab nahi khote.

## Aam galtiyan

- **`if (!response.ok)` ka matlab "nahi hai" maan lena.** Tab jis library ka server kharaab hai, lagta hai ki uske paas kitaab hi nahi, aur reader bekaar me ghar laut jaata hai.
- **Sirf `try` aur `catch`.** JSON body wala `503` chupchaap nikal jaata hai aur bina copies ki "mili hui" kitaab ban jaata hai.
- **Loop ke andar `await`.** Sahi hai, par reader saare gaon ke jod jitna intezaar karta hai, sirf sabse dheere wale jitna nahi.

Kaam par aisi har call ke saath ek time limit hoti hai, jaise `signal` me `AbortSignal.timeout(2000)`.

## Poora solution

[[code-tabs]]
