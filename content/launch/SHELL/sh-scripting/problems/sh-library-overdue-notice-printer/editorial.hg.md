## Samasya

**Kai lines ka notice kaise print karein jisme kuch hisse bhare jaayein aur ek dollar sign bacha rahe?**

```text
Input                      Output
1 5 2 100                  == NOTICE 1 ==
Asha|Blue River|3|renew?   Dear Asha,
                           "Blue River" is 3 day(s) late.
                           Fine: Rs 0
                           Note: renew?
                           == END ==
                           Total: Rs 0 from 0 readers
```

Asha 3 din late hai aur 5 din free hain, isliye fine 0 hai. Pay line nahi aati, aur note waisa hi print hota hai.

## Samasya samjho

- Pehle free din ghatao, aur result kabhi 0 se neeche nahi jaata.
- Cap ek notice par lagta hai, total par nahi.

> **Note:** variable se aaya text dobara expand nahi hota, isliye `$HOME` naam ki kitaab `$HOME` hi print hoti hai.

## Hal tak pahuncho

### Example 1: cap laga fine

Grace 3, rate 4, cap 10 lo, aur ek kitaab 8 din late, bina note. Paanch dinon ka paisa lagta hai, 20 rupaye, jo ghatkar 10 ho jaata hai. Notice ka upar ka hissa saade `<<EOF` wale here document se aata hai, to number, reader, kitaab aur fine bhar jaate hain. Fine positive hai, isliye pay line quoted here document se print hoti hai aur `$DESK` bacha rehta hai. Note line `${5:--}` use karti hai, jo khaali note ke liye `-` deta hai.

**Kyun ye example?** isme dono tarah ke here document aur cap dono lagte hain.

### Brute force

Har line ke liye alag `echo` likho. Chal jaata hai, par har line ko apni quoting chahiye, aur galat quotes mein double quote ya dollar sign text badal deta hai.

### Optimal

Here document apne baad ki lines ko band karne wale word tak ek command ko deta hai, yahan `cat` ko. Word bina quote ke ho to shell variables bharta hai, aur andar ke quotes ki chinta nahi. Word quoted ho, `'EOF'`, to kuch nahi bharta. Pehle fine nikalo, use 0 aur `cap` ke beech rakho, aur teeno hisse print karo.

## Code likho

Input padho, `notice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `$DESK` ko bina quote wale here document mein chhodna, jisse khaali jagah print hoti hai.

**Text jaisa likha hai waisa chahiye to band karne wale word ko quote karo.**
