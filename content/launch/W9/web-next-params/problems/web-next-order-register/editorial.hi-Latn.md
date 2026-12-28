## Idea

Address me koi bhi kuch bhi likh sakta hai. Isliye `page` number nahi hai, wo ek **text hai jo shayad number ho**. Use ek baar darwaze par hi parkho, phir baaki page aise number ke saath kaam karta hai jo hamesha sahi hai.

Types bhi yahi kehte hain. `PageProps<"/orders">` bina import ke milta hai, aur `searchParams` ki har key ko `string | string[] | undefined` batata hai.

## Kadam dar kadam

**1. Ek value ya koi nahi.** Ek chhota function sirf us text ko jaane deta hai jo khaali nahi hai. List, khaali text aur gayab key, teeno `undefined` ban jaate hain. Wo `hall` aur `page` dono ke kaam aata hai.

**2. Aakhri page** orders ki ginti se nikalta hai: `Math.ceil(orders.length / 5)`. Pehle hall se filter karo, kyunki har hall ka apna aakhri page hai.

**3. Pehle parkho, phir had me rakho.** Text ko number banane se pehle dekho. Uske baad number ko 1 aur aakhri page ke beech rakho.

```tsx
if (text === undefined || !/^[0-9]+$/.test(text)) return 1;
return Math.min(Math.max(Number(text), 1), last);
```

**4. Links.** `URLSearchParams` query likhta hai aur `&` jaise signs ko bekhatar bana deta hai. Hall tabhi set karo jab wo ho, phir page.

**5. Koi order nahi**, ye apna alag case hai. Iske bina line me `Page 1 of 0` likha aata.

Yahan galat page ko sabse paas wala sahi page milta hai. Kuch sites iski jagah 404 deti hain, taaki search engines anginat khaali pages list na karein. Dono theek hain, bas soch kar tay karo. Bahut lambi list me log aksar page number nahi, balki "order 118 ke baad ke paanch" maangte hain, kyunki naye orders aane par bhi wo sahi rehta hai.

## Aam galtiyan

- **`Number(page) || 1`.** Ye `abc` aur `0` ko pakadta hai. Par `2.5` page ke beech se shuru hota hai, aur `1e1` das hai.
- **`parseInt(page)`.** Ye jitna padh sake padhta hai aur baaki bhool jaata hai: `2abc` aur `2.5` dono 2 ban jaate hain.
- **Links me sirf page.** Agle page par hall gayab hai, aur saare orders wapas aa jaate hain.
- **Hall ko jaisa hai waisa link me daal diya.** `hall=Dye & Print` me `&` se nayi key shuru hoti hai, isliye hall sirf `Dye` reh jaata hai.

[[code-tabs]]
