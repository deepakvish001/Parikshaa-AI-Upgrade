## Samasya

**Teen result wale taraazu se kam se kam weighing me wo ek bhaari parcel dhoondho, ya jaano ki koi nahi hai.**

```text
Input   Output
26 20   20
```

27 possibilities (26 parcels aur "koi nahi") me har weighing ke baad zyada se zyada ek tihaai bachni chahiye: 9, phir 3, phir 1.

## Samasya samjho

- `weigh` do barabar lambai wali ranges ko milata hai.
- Jawab 0 ka matlab hai ki koi parcel bhaari nahi.
- Saare normal parcels ka wazan barabar hai, to koi bhi saaf ho chuka parcel reference ban sakta hai.

> **Note:** Possible jawab `n + 1` hain, `n` nahi. Yahi ek extra limit tay karta hai.

## Hal tak pahuncho

### Example 1: aath parcels aur do weighing

`n = 8` lo, yaani 9 possibilities. 1-3 ko 4-6 se tolo. Barabar aaye to jawab 7, 8 ya koi nahi hai. Ab 7 ko 8 se tolo: bhaari side parcel bata deti hai, aur barabar matlab koi nahi.

**Kyun ye example?** Isse dikhta hai ki alag rakha group apne parcels ke saath "koi nahi" bhi le kar chal sakta hai.

### Brute force

Parcel 1 ko baaki sabse ek ek karke tolo. Ye `n - 1` tak weighing hai, ek billion parcels par bekaar.

### Optimal

Possibilities `N` gino: suspects, aur "koi nahi" khula ho to ek aur. `W` wo sabse badi 3 ki power hai jo `N` se chhoti ho. Har palde me `m = ceil((N - W) / 2)` suspects rakho. Ek palda bhaari ho to `m ≤ W` suspects bachte hain; barabar ho to `N - 2m ≤ W` possibilities. Yaani har weighing possibilities ko lagbhag teen se baantti hai. Ek corner case bachta hai: ek suspect aur "koi nahi". Baantne ko kuch nahi, to us suspect ko kisi saaf parcel se tolo.

## Code likho

Input padho, `heavyParcel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-heavy-parcel-on-balance-run]]

Time complexity O(log n) weighings, base 3 hai aur extra space O(1) hai.

Aam galti: suspects ko aadha karna. Isse taraazu ka teesra result bekaar jaata hai aur weighing khatam ho jaati hain.

**Jab sawaal ke teen jawab hon, to possibilities ko teen me kaato.**
