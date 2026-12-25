## Samasya

**Har shuru wali shelf ke liye batao ki kitni raat baad parcel phir us shelf ke colour par hoga.**

```text
Input       Output
5           2 3 1 1 1
2 3 1 5 4
1 2 1 3 3
```

Shelves 1, 2, 3 ek ring hain jinke colours 1, 2, 1 hain, aur shelves 4, 5 ek hi colour ki ring hain. Har jawab ring me aage ki taraf usi colour ki agli shelf tak ki doori hai.

## Samasya samjho

- `p[i]` batata hai ki shelf `i` ka parcel ek raat me kahan jaata hai. Ye ek permutation hai.
- Colour shelf ka hai, parcel ka nahi.
- Jawab ring ke size se bada nahi hota.

> **Note:** Doosri ring me mila colour bekaar hai, kyunki parcel apni ring kabhi nahi chhodta.

## Hal tak pahuncho

### Example 1: ek ring jisme ghoom kar match milta hai

4 shelves ki ring lo jiske colours 5, 7, 5, 9 hain. Jagah 0 (colour 5) ko colour 5 jagah 2 par milta hai, to 2 raatein. Jagah 2 ko ye phir jagah 4 par hi milta hai, jo agle chakkar ki jagah 0 hai, to 2 raatein. Jagah 1 aur 3 ke colour akele hain, to dono ko 4 raatein.

**Kyun ye example?** Jagah 2 ka jawab ring ke ant ke paar hai, isliye ek chakkar kaafi nahi.

### Brute force

Har parcel ko raat dar raat chalao jab tak colour na mile. 50000 alag colours wali ek ring me ye karib 2.5 · 10^9 moves hain.

### Optimal

`p` permutation hai, isliye kisi bhi shelf se follow karo to wapas wahin aate ho, yaani shelves alag alag rings me bat jaati hain. Ek ring ko list me likho aur socho ki wo do baar lagataar rakhi hai. Use daayein se baayein scan karo aur har colour ka sabse haal wala index rakho. Pehle chakkar ke index ke liye us colour ka rakha index hi aage ka agla match hai, aur antar jawab hai. Doosra chakkar pakka karta hai ki match pehle se rakha ho. Har shelf ko thodi si hi baar chhua jaata hai.

## Code likho

Input padho, `returnTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parcel-nights-until-same-colou-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ring ko sirf ek baar scan karna, jisse ghoom kar aane wala har match chhoot jaata hai.

**Permutation bas rings ka set hai, aur list ko do baar likhne se ring seedhi line ban jaati hai.**
