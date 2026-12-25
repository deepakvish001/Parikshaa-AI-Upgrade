## Samasya

**Wo distances dhoondho jahan dono trains me joint hai, aur padosi points ke beech ki sabse lambi walk.**

```text
Input     Output
4 4       2 6
2 3 3 4
2 4 2 1
```

A ke joints 2, 5 aur 8 par hain, aur B ke 2, 6 aur 8 par. Common 2 aur 8 hain. Walks 0 se 2 aur 2 se 8 hain, to sabse lambi 6.

## Samasya samjho

- Joint apne se pehle wali lambaiyon ke sum par hota hai.
- `k` wagons wali train me `k - 1` joints hote hain.
- Deewar shuru karne ka point hai, spot nahi.

> **Note:** Spot par dono trains ke wagon numbers bahut alag ho sakte hain.

## Hal tak pahuncho

### Example 1: der se aane wala pehla spot

A lo 1, 1, 4 aur B lo 2, 3. A 1 tak, phir 2 tak pahunchti hai, aur B 2 par hai. Dono joints hain, to 2 ek spot hai. Ab A 6 par hai, jo uska door wala sira hai, to ruk jao. Jawab ek spot aur walk 2.

**Kyun ye example?** Isme shuru ka mismatch bhi dikhta hai aur sire par rukna bhi.

### Brute force

Dono joint lists banao aur A ke har joint ko B me ek ek karke dhoondho. 50000 wagons har taraf ho to ye billions comparisons hain.

### Optimal

Train me aage badhne par joint distance badhti hai. `left` aur `right` rakho, yaani har train me kahan tak pahunche. Jo chhota hai uska joint doosri train me aage kisi se match nahi ho sakta, to use aage badhao. Barabar hon to spot likho, pichhle spot se walk update karo aur dono ko badhao. Koi bhi train aakhri wagon par ho to ruk jao.

## Code likho

Input padho, `gangwaySpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gangway-spots-between-two-park-run]]

Time complexity O(n + m) hai aur extra space O(1) hai.

Aam galti: loop ko aakhri wagon tak chala dena. Tab train ka door wala sira joint gin liya jaata hai.

**Do badhti sequences ko hamesha chhote wale ko aage badha kar match karo.**
