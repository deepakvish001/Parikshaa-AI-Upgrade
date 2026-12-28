## Kamre se zyada zaroori darwaza hai

Claim pay hona band ho jaaye to ek ghante me koi shikayat kar deta hai. Jab **koi bhi** claim pay kar sake to koi shikayat nahi karta, aur paisa chala jaata hai. Isliye refusals ko sabse zyada tests chahiye, aur log inhi ko bhoolte hain: app ko haath se try karte waqt ye kisi ko dikhte nahi.

## Chaar sawaal, isi order me

API inhe ek ke baad ek poochta hai, aur har ek ka apna status hai:

- **401:** tum kaun ho? Token nahi, ya aisa token jo kisi ka nahi.
- **403:** tumhe jaanta hoon, par kya tum ye kar sakte ho?
- **404:** kya wo cheez hai?
- **400:** jo bheja, kya wo kaam ka hai?

Har ek ke liye likho ki kaun poochta hai aur kya maangta hai. "Koi error aaya" kaafi nahi: 401 par page insaan ko login par bhejta hai, aur 403 par usse kuch nahi hoga. Isliye bilkul wahi number compare karo.

401 ke do cases hain. Jo app sirf dekhta hai ki token **hai ya nahi**, wo pehle me pass ho jaata hai aur us token ko andar aane deta hai jo kisi ka nahi. Ek chhoti table wahi test dono ke liye chalati hai:

```js
for (const token of [undefined, "phone-of-nobody"]) {
  test(`${token} is refused`, async () => {
    assert.equal((await ask("GET", "/claims", token)).status, 401);
  });
}
```

## Phir dekho ki kuch hua to nahi

Status sirf wo hai jo app **kehta** hai. Ho sakta hai wo claim ko paid kar de aur phir 403 bole. Mana kiye gaye jawab me ye nahi dikhta, isliye aise insaan ki taraf se dobara poocho jo dekh sakta hai:

```js
assert.equal((await ask("POST", `/claims/${id}/pay`, CUSTOMER)).status, 403);
const [claim] = (await ask("GET", "/claims", STAFF)).body;
assert.equal(claim.status, "open");
```

400 ke liye bhi yahi hai: 0 rupaye ke claim ke baad list khaali hi rehni chahiye.

Ye aasaan hai kyunki `beforeEach` har test ke liye naya office kholta hai. List me sirf wahi hota hai jo isi test ne daala.

## Aam galtiyan

- **Sirf status.** Jawab sahi hai, aur claim paid ho chuka hai.
- **Error ke shabd.** `"Only for staff"` kal behtar shabdon me likha ja sakta hai. Waada number ka hai.
- **`fetch` ke bahar `assert.rejects`.** 403 par `fetch` reject nahi karta. Wo us status wala jawab deta hai, aur reject tabhi karta hai jab koi jawab aaye hi nahi.

## Poora solution

[[code-tabs]]
