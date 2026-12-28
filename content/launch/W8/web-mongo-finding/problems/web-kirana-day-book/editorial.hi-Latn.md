## Idea

Din koi ek value nahi hai jise barabar se dhoondh lo. Wo **waqt ka ek tukda** hai: apne pehle pal se shuru, aur agle din ke pehle pal se theek pehle tak. "Yahan se, aur usse pehle" me na koi chhed rehta hai, na do din ek doosre par chadhte hain, isliye har bikri theek ek din me aati hai.

## Ek-ek kadam

**1. Pehla pal.** Database pal rakhta hai, jagah nahi. Isliye batao ki kaunsi aadhi raat: `new Date("2026-11-03T00:00:00+05:30")`. `+05:30` na ho to server ka apna zone tay karta hai, aur server aksar UTC par chalte hain.

**2. Agli aadhi raat.** Start me 24 ghante jodo. India apni ghadi kabhi aage-peeche nahi karta, isliye ye har din sahi hai, aur mahine ke end ki chinta nahi.

**3. Filter.** Start shaamil hai, agli aadhi raat nahi:

```js
sales.find({ at: { $gte: start, $lt: next } });
```

**4. Sirf zaroori fields.** `project` me `1` batata hai ki kya aana chahiye. `_id` akela alag hai: jab tak `_id: 0` na kaho, wo aata hi hai. Phone numbers database se bahar nikalte hi nahi.

## Aam galtiyan

- **UTC wala din.** `new Date("2026-11-03")` India me subah 05:30 hai. Subah-subah ka doodh aur bread chhoot jaate hain, aur agli subah wale andar aa jaate hain.
- **"23:59:59 tak".** Aakhri second me hazaar milliseconds hote hain. Uske beech ki bikri kisi bhi din me nahi aati.
- **Agli aadhi raat ke saath `$lte`.** Ab wo bikri do dino me gini jaati hai.
- **Text me din ke number me 1 jodna.** 31 December ko tum 32 tareekh maangoge.

Jis desh me ghadi badalti hai, wahan din 23 ya 25 ghante ka bhi ho sakta hai. Wahan dono aadhi raat kisi date library se nikaalo.

## Poora solution

[[code-tabs]]
