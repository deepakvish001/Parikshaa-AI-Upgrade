## Samasya

**Har wo hissa report karo jisme 3 ya zyada lagatar dates par tower ka pooled drop rate uski limit se upar tha.**

## Samasya samjho

Yahan do level hain. Pehle sectors milkar har tower ke har din ki ek row bante hain, aur runs sirf un dino se bante hain.

> **Note:** Sector percentages ka average mat lo. 10 calls wale sector ka weight 1000 calls wale ke barabar nahi hona chahiye.

## Hal tak pahuncho

Limit 2 lo aur ek din ke do sectors: 10 calls me 1 drop, aur 1000 calls me 10 drop. **Kyun ye example?** Dono rates ka average 5.5 hai aur din kharab lagta hai, lekin tower ne 1010 me se 11 calls drop ki, yaani lagbhag 1.1 percent. To din theek hai.

Integers me rehne ke liye `100 * dropped > limit * calls` compare karo. Isse integer division se bachte ho, jo 2.5 ko kaatkar 2 kar deta, aur calls na hon to ye false rehta hai.

Runs ke liye sirf bad days rakho, har tower me unhe number do aur `julianday(day)` me se number ghatao. Jab tak dates lagatar hain, result same rehta hai. Good day aur missing day dono khali jagah chhodte hain, isliye bina extra code ke dono run tod dete hain.

## Code likho

NULL counters hatakar tower aur din se aggregate karo, bad days filter karo, phir date difference se group karo aur kam se kam 3 wale groups rakho.

[[code-tabs]]

## Jaancho aur seekho

Theek limit par rate, bina rows wala din aur mahine ke end ke paar jaata run test karo. **Time complexity:** grouping aur ek window sort, `N` readings ke liye `O(N log N)`.
