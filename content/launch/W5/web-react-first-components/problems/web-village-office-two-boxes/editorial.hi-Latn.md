## Idea

Poora page React ka nahi hota. Uske paas wahi elements hote hain jo tum `createRoot` ko dete ho, aur ek page me aise kai ho sakte hain. `render` ko React ka element milta hai: kya dikhana hai, iska saada byaan, jo `createElement` banata hai. JSX ka tag isi call ko chhote me likhna hai.

## Kadam dar kadam

**1. Har box ka ek root.** Box dhoondho, uska root banao, draw karo:

```js
const hours = createRoot(document.getElementById("hours-box"));
hours.render(createElement(OfficeHours));
```

`OfficeHours` yahan bina quotes aur bina `()` ke hai. Tum function dete ho, aur use chalata React hai.

**2. Notice.** Bahar se andar ki taraf: class wala ek `p`, aur uske andar ek text aur ek `strong`. Andar wala element ek aur call hai:

```js
createElement("p", { className: "notice" }, "Ration card camp on Friday ", createElement("strong", null, "11 am"))
```

`null` doosri jagah ko khaali rakhta hai, kyunki `strong` ka koi attribute nahi hai.

## Aam galtiyan

- **`createElement(OfficeHours())`.** Isme component ko tum khud chalate ho, React ke bahar. Jo component kuch yaad rakhta hai, jaise ye, wo turant toot jaata hai aur script wahin ruk jaati hai. Dono boxes khaali rehte hain.
- **Dono ek hi root par.** Ek root ek hi cheez dikhata hai. Doosra `render` pehle ki jagah le leta hai, isliye notice baayein box me aata hai aur hours gayab.
- **Aise element par root jisme bahut kuch hai.** `render` uske andar ka sab kuch badal deta hai. Poori sheet ko root banao to heading aur window 2 wali line chali jaati hai.
- **Sirf ek `createRoot`.** Doosra box khaali rehta hai, aur koi batata bhi nahi.

`document.createElement` alag function hai: wo page ka element banata hai, aur use React draw nahi kar sakta.

## Poora solution

[[code-tabs]]
