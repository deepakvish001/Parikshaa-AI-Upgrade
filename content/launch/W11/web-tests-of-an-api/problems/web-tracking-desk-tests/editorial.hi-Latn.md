## Waise test karo jaise caller karta hai

API ko call karne wala status, kuch headers aur body dekhta hai, aur kuch nahi. Isliye test wahi karta hai jo caller karta hai: app start karta hai, asli request bhejta hai, aur in teeno ko dekhta hai. App ke `Map` me wo kabhi nahi jhaankta. Isiliye koi desk ko alag tarike se dobara likhe to bhi yahi tests green rehte hain.

## Start karo, aur hamesha band karo

Port 0 ka matlab hai "koi bhi khaali port". Asli number tab pata chalta hai jab server sunne lagta hai:

```js
beforeEach(async () => {
  server = createApp().listen(0);
  await once(server, "listening");
  desk = `http://localhost:${server.address().port}`;
});

afterEach(() => server.close());
```

Test ki aakhri line me band kyon na karein? Fail hua `assert` throw karta hai. Uske neeche ki lines nahi chaltin, server sunta rehta hai, aur jab tak kuch sun raha hai Node khatam nahi hota. Tests green hain tab tak sab theek lagta hai. Jis din ek red hota hai, run atak jaata hai aur exit code kabhi nahi deta. `afterEach` dono haal me chalta hai; test ke andar `try` ke saath `finally` bhi yahi karta hai.

Ek fayda aur hai: har test ko naya desk milta hai, jisme kisi doosre test ke parcels nahi hote.

## Teen cheezein dekhni hain

**Status.** `answer.ok` 200 se 299 tak true hai. Rule 201 kehta hai, isliye 201 se compare karo.

**Headers.** `answer.headers.get("location")` naye parcel ka address hona chahiye. Use body wali id se banao, kyunki `KLM-1` ka waada kisi ne nahi kiya. Type me sirf shuruaat dekho:

```js
assert.match(answer.headers.get("content-type"), /^text\/plain/);
```

Ye test na ho to kisi ko pata nahi chalta jab `res.send` slip ko `text/html` bana kar bhejta hai, aur text ke saath wo apne aap yahi karta hai.

**Body.** `answer.json()` ya `answer.text()` se padho, `await` ke saath. Jo fields pata hain unhe compare karo aur baaki ke liye jagah chhodo.

## Aam galtiyan

- **Sirf status.** Aadhe parcel wala 200 bhi 200 hi hai.
- **Pehle jawab par bharosa.** Ho sakta hai booking poora parcel dikhaye aur `GET` `status` chhod de. Us address par dobara poocho.
- **Zaroorat se zyada pakka.** `"text/plain; charset=utf-8"` wo hai jo Express aaj likhta hai, wo nahi jiska desk ne waada kiya.

## Poora solution

[[code-tabs]]
