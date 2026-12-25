## Samasya

**Kam se kam kitni raids (dono teams ki milakar) ke baad score x aur y ho sakta hai, ye batao.**

```text
Input     Output
3         6
6 9 3     6
12 12 4   5
9 3 3
```

k = 3 ho to score 6 ko 2 raids aur 9 ko 3 raids chahiye. Yamuna ki teesri raid number 6 hai. Baaki matches bhi aise hi.

## Samasya samjho

- Raids ka order kabhi nahi badalta: Ganga ko odd turns aur Yamuna ko even turns milte hain.
- Ek raid me 0 points bhi ho sakte hain, to ek team turn khaali chhod sakti hai jab doosri ko abhi raids chahiye.
- 0 aur 0 ke score ko koi raid nahi chahiye.

> **Note:** Jawab me dono teams ki raids gini jaati hain, khaali raids bhi.

## Hal tak pahuncho

### Example 1: pehle raid karne wali team ko zyada chahiye

x = 11, y = 4 aur k = 5 lo. Ganga ko 3 raids aur Yamuna ko 1 raid chahiye. Ganga ki teesri raid turn 5 hai, Yamuna ki pehli turn 2. To jawab 5 hai.

**Kyun ye example?** Badi ginti ka double 6 deta, par Ganga ki aakhri raid odd turn par hoti hai.

### Brute force

0, 1, 2, ... raids tab tak aazmao jab tak dono teams ki raids poori na hon. k = 1 aur bade score par ye arabon steps leta hai.

### Optimal

Ganga ko a = ceil(x/k) raids aur Yamuna ko b = ceil(y/k) raids chahiye. r raids ke baad Ganga ne (r+1)/2 baar aur Yamuna ne r/2 baar raid ki hai (neeche round). Dono ko cover karne wala sabse chhota r, 2a - 1 aur 2b me bada hai, aur 0 se neeche nahi.

## Code likho

Input padho, `minRaids` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-raids-for-a-scoreline-run]]

Time complexity O(t) hai aur extra space O(1) hai.

Aam galti: 2 · max(a, b) lena, jo bhool jaata hai ki pehli team odd turn par khatam karti hai.

**Jab turns baari-baari hon, to har player ki aakhri move ka turn number likho.**
