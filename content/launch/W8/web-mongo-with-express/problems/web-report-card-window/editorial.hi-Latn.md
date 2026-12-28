## Idea

`express.json()` aapko wahi deta hai jo bhejne wale ne bheja. Aap text ki ummeed karte ho, par JSON me object bhi ho sakta hai. Isliye ye body aaram se andar aa jaati hai:

```json
{"roll": 14, "code": {"$ne": null}}
```

Filter me jaakar ye compare karne wali value nahi rehti. Ye ek **hukm** ban jaati hai: "code null ke siva kuch bhi ho". Jis card me bhi code hai, wo fit ho jaata hai. Is attack ko operator injection kehte hain.

[[code-tabs]]

Ilaaj chhota hai: bahar se aayi value filter me daalne se pehle uska type dekho. Text aur number apne andar operator nahi la sakte, isliye aur kuch nahi chahiye. Jo value bheji hi nahi gayi, use bhi yahi line pakad leti hai. Ye zaroori hai, kyunki driver `undefined` ko `null` bana kar bhejta hai, aur filter ka `null` us document se bhi match karta hai jisme wo field hai hi nahi.

## Anjaan errors ke liye ek jagah

Express 5 me jo `async` route fail hota hai, uska error apne aap error handler tak jaata hai. Ye **chaar** arguments wala function hai, saare routes ke baad. Wo do kaam karta hai: poora error log me, aapke liye; ek tay sentence bhejne wale ko. Database ke shabdon me fields, values aur versions ke naam hote hain, aur unse sirf attacker ko madad milti hai.

## Aam galtiyan

- **Sirf `code` check karna.** Tab `{"roll": {"$gt": 0}, "code": "mango-tree"}` us insaan ke liye bhi card khol deta hai jise pata hi nahi ki code kiska hai.
- **`String(code)`.** Attack to ruk jaata hai, par bhejne wale ko "code galat hai" sunne ko milta hai jabki request hi kharab thi. Aur `Number("14")` us text ko andar aane deta hai jise mana karna tha.
- **Jawab me `err.message`.** Banate waqt kaam ka hai, aur live hone ke din leak hai.
- **Ek case me "aisa roll number nahi" aur doosre me "code galat".** Isse ajnabi ko pata chal jaata hai ki kaun se roll number asli hain.
