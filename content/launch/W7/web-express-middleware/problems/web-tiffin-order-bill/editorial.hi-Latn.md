## Idea

Teen routes wahi teen sawaal poochhte hain, isliye har sawaal ek chhota function hai, aur teeno ek list me hain: `const yourOrder = [numberIsRight, orderIsThere, orderIsYours]`. Jahan Express ek function leta hai, wahan aisi list bhi leta hai, aur use left se right chalata hai.

Bill me ek faisla aur hai. Express me aage jaane ke do raste hain: `next()` isi route ke agle function par jaata hai, aur `next("route")` is route ka baaki hissa chhod kar agla route dhoondhta hai jo address se match kare.

## Ek-ek kadam

**1. Number.** `/^\d+$/` pehle akshar se aakhri tak sirf digits maangta hai.

**2. Order.** Use ek baar dhoondho, `res.locals.order` me rakho, aur na mile to `404` do. Aage ke functions ko phir se dhoondhna nahi padta.

**3. Kiska order.** Ab tak order mil chuka hai, isliye uska `customer` `req.get("X-Customer")` se compare ho sakta hai. Header na ho to wo `undefined` hai, jo kisi naam ke barabar nahi.

**4. Bill.** `paidOnce` list ke baad aata hai. Monthly order ke liye wo `next("route")` call karta hai, isliye `billForOne` chhoot jaata hai aur doosra route jawab deta hai. Request wahi hai, isliye order abhi bhi `res.locals` me hai.

## Aam galtiyan

- **Order kiska hai, ye jaanne se pehle `paidOnce`.** Ye jump is route me aage aane wali har cheez chhod deta hai, customer ka check bhi. Tab koi ajnabi har monthly bill padh leta hai.
- **Sabki list ke andar `paidOnce`.** Tab `GET /orders/62` bhi jump karta hai, use koi doosra route nahi milta, aur Tushar ka apna order `404` ho jaata hai.
- **Digits ke test ke liye `Number(…)`.** `Number("61.0")` ka jawab `61` hai.
- **Ek route par list bhool jaana.** Tab padhna to safe hai, par ajnabi aapke naam par order kar sakta hai.

## Poora solution

[[code-tabs]]

Bahut si services doosre ke order par bhi `404` deti hain, taaki ajnabi ko pata na chale ki kaun se numbers hain.
