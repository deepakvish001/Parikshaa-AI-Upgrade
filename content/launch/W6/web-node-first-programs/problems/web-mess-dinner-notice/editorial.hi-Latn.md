## Idea

Ye JavaScript tum pehle se jaante ho. Arrays, loops aur template strings Node me waise hi hain jaise page me. Farq code ki zindagi me hai.

Page khula rehta hai aur clicks ka wait karta hai. Aisa program kisi ka wait nahi karta. Node file padhta hai, pehli line karta hai, phir agli, aur aakhri line ke baad program khatam. Isliye **tumhari lines ka order hi output ka order hai**, aur koi value us line se pehle taiyaar honi chahiye jo use print karti hai.

## Ek-ek kadam

**1. Title.** Ye loop se pehle print hota hai, isliye ek hi baar aata hai aur sabse pehle aata hai.

**2. Har dish ki ek line.** `forEach` tumhe dish aur uski place deta hai. Places 0 se shuru hoti hain aur log 1 se ginte hain, isliye `i + 1` print karo:

```js
dishes.forEach((dish, i) => {
  console.log(`${i + 1}. ${dish.name}: ${dish.plates}`);
  plates += dish.plates;
});
```

**3. Total.** `plates` loop se pehle 0 hota hai aur loop ke andar badhta hai. Poora total usme tabhi hota hai jab loop khatam ho jaaye. Aakhri line ki jagah wahi hai.

Ab khaali menu socho. Loop zero baar chalta hai, `plates` abhi bhi 0 hai, aur aakhri line phir bhi print hoti hai. Is case ke liye koi `if` nahi chahiye, kyunki code sahi order me hai.

## Aam galtiyan

- **Aakhri line bahut jaldi bana lena.** Template string `plates` ki usi waqt wali value leti hai. Baad me `plates` badhe to bhi wo string nahi badalti.
- **Total loop ke andar se print karna.** Khaali menu me andar ka code chalta hi nahi, to line gaayab ho jaati hai.
- **`document` ya `alert` likhna.** Ye browser ke hain. Node me program `document is not defined` bolkar ruk jaata hai.
- **Poora array print karna.** `console.log(dishes)` use code ki tarah dikhata hai. Kaam karte waqt ye madad karta hai, par ye notice nahi hai.

Kaam par bahut se chhote programs aise hi hote hain: har subah ki report, printer ke liye ek list. Wo shuru hote hain, print karte hain aur khatam ho jaate hain, kisi ko page nahi kholna padta.

## Poora solution

[[code-tabs]]
