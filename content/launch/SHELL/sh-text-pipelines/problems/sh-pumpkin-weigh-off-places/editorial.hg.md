## Samasya

**Kin kisanon ki place zyada se zyada `k` hai, aur wo kis order mein print hote hain?**

```text
Input        Output
4 2          1 ravi 6100
meena 5200   2 kamla 5900
ravi 6100
suraj 4800
kamla 5900
```

Ravi ki place 1 hai aur Kamla ki 2. Meena aur Suraj ki places 3 aur 4 hain, isliye wo chhoot jaate hain.

## Samasya samjho

- Place mein sirf wahi kaddu gine jaate hain jo strictly bhaari hain.
- Print hone wali lines ki ginti `k` se zyada ho sakti hai.

> **Note:** Barabar weights naam ke byte order mein print hone chahiye, jo `LC_ALL=C` se milta hai.

## Hal tak pahuncho

### Example 1: beech mein tie

Weights 40, 30, 30 aur 20 lo aur `k` 3 rakho. Sort ke baad line numbers 1, 2, 3 aur 4 hain. Pehli line ko place 1 milti hai. Doosri ka weight naya hai, to uski place 2 hai. Teesri ka weight pichhli line jaisa hai, to place 2 hi rehti hai. Chauthi ka weight naya hai, to uski place uska line number 4 ban jaati hai. Wo 3 se badi hai, aur loop ruk jaata hai.

**Kyun ye example?** ismein shared place bhi dikhti hai aur uske baad chhooti hui place bhi.

### Brute force

Har kisan ke liye poori list padho aur bhaari kaddu gino. 50000 kisanon par ye arabon comparisons hain, shell script ke liye bahut slow.

### Optimal

`sort -k2,2nr -k1,1` ke baad kisi bhi kisan se bhaari kaddu uske upar hote hain, bas theek pehle wale barabar kaddu ko chhod kar. Isliye naye weight ki place uska line number `NR` hai, aur barabar weight pichhli place copy karta hai. Place kabhi ghat-ti nahi, to `awk` `k` se badi pehli place par exit kar sakta hai.

## Code likho

Input padho, `winners` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `head -n` ko `k` dena un kisanon ko phek deta hai jo aakhri place par tie mein hain.

**Place par kaato, lines ki ginti par kabhi nahi.**
