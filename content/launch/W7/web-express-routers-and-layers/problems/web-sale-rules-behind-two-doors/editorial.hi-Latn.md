## Idea

Teen layers, aur har ek ko ek hi baat pata hai. **Route** HTTP jaanta hai: body me lines kahan hain, aur kis mana karne par kaun sa status. **Service** dukaan jaanti hai: kya bik sakta hai aur kitne me. **Store** jaanta hai ki cheezein kahan rakhi hain. Route me likha niyam ek hi darwaze par chalta hai; service me likha niyam har us darwaze par chalta hai jo kabhi bhi khulega.

## Ek-ek kadam

**1. Code ke saath mana karo.** Service `409` nahi bol sakti: till ke paas status hote hi nahi. Wo `code` wala error throw karti hai, jo dukaan ki apni bhasha ka ek word hai. Counter use status banata hai, till use `NO not-enough` banata hai.

**2. Pehle wo sab jo bina kuch badle poocha ja sakta hai.** Khaali list, galat copies, anjaan kitaabein: ye shelf ko chhune se pehle pata chal jaate hain, isliye kuch wapas nahi karna padta.

**3. Phir uthao, aur `take` ki baat maano.** `findBook` ne bataya tha ki kitni copies *thi*. Jab aap intezaar kar rahe the, koi doosri sale aakhri copy le ja sakti thi, ya aapki apni pehli line, agar ek kitaab do lines me hai. Sach sirf `take` ka jawab hai, kyunki wo ek hi kadam me dekhta aur uthata hai.

**4. Jo uthaya uski list rakho.** Store me transaction nahi hai, isliye wapasi ka raasta aapko banana hai:

```js
const taken = [];
try { /* take each line and note it, then save */ }
catch (error) { /* put back what is in taken */ throw error; }
```

Uthane aur save karne, dono ke bahar ek hi `catch` teen cases sambhalta hai: doosri line par copies kam, doosri line par store fail, aur sale save karte waqt store fail. Line ko uthane ke **baad** hi note karo, warna aap wo wapas rakhoge jo liya hi nahi tha. Phir wahi error aage throw karo, kyunki ye layer uska jawab nahi de sakti.

**5. Jawabon ki ek jagah.** Express 5 me async route throw kare to error char parameters wale handler tak pahunchta hai. Wahan ek table codes ko status banati hai. Sawaal ye hai ki "kya main ye code jaanta hoon?", ye nahi ki "kya koi code hai?", kyunki files aur database ke errors me bhi code hota hai, yahan `EIO`. Jo wo nahi jaanta wo `500` aur `trouble` ban jaata hai; asli words log me jaate hain, jahan maalik padh sakta hai aur ajnabi nahi.

## Kaam par

Database hota to step 4 transaction se khud ho jaata: ya sab, ya kuch nahi. Do alag systems ke beech, jaise shelf aur payment, aisi madad nahi hoti, aur log poore hue kadam isi tarah wapas karte hain. Program khud beech me band ho jaaye to ye bhi kaafi nahi, aur adhoori sale ko pehle likhna padta hai.

Is batware se tests bhi saste hote hain: niyam `sell` call karke test hote hain, bina kisi server ke.

## Aam galtiyan

- **Checks route me.** Counter sahi hai, aur till `1x0` bech deta hai.
- **Har error ke liye `error: error.message`.** Dukaan ke register ka path poori duniya ko chala jaata hai.
- **`try` me bina `await` ke `return saveSale(...)`.** Promise fail hone se pehle hi bahar chala jaata hai, aur `catch` ko error kabhi nahi dikhta.

## Poora solution

[[code-tabs]]
