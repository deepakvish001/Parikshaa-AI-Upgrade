## Samasya

**Har request ko kaunsa status milta hai, aur timetable ke kitne bytes jaate hain?**

```text
Input                       Output
1                           200 1200
"v7" 500 1200 5             304 0
GET 0                       200 1200
GET 1                       412 0
If-None-Match: "v5", "v7"   200 0
GET 1
If-None-Match: "v6"
PUT 1
If-Match: "v6"
HEAD 1
If-Modified-Since: 499
```

Tag doosri request mein 1200 bytes bachata hai, kyunki ghar ki copy abhi bhi wahi version hai.

## Samasya samjho

- `If-None-Match` kehta hai "tabhi bhejo jab mere paas na ho". `If-Match` kehta hai "tabhi karo jab abhi bhi yahi version ho".
- `304` padhne ke liye hai. Mana kiye gaye badlaav ko `412` milta hai.
- List mein tags hote hain, shabd nahi: uske commas quotes ke andar bhi ho sakte hain.

> **Note:** Browser tools ke Network tab mein page do baar load karo aur status 304 aur header `ETag` dhoondho. Rules ka kram RFC 9110, section 13.2.2 mein hai.

## Hal tak pahuncho

### Example 1: ek timetable aur do log

Tag `"k,2"` hai, badlaav 30 par hua. `If-Match: W/"k,2"` wale `PUT` ko 412 milta hai, kyunki weak tag strict tareeke se kabhi barabar nahi. `If-None-Match: "k"` aur `If-Modified-Since: 90` wale `GET` ko 200 milta hai: list faisla karti hai, time padha hi nahi jaata.

**Kyun ye example?** Isme tag ke andar comma hai, ek weak tag hai aur do headers jo alag baat kehte hain.

### Brute force

List ke har hisse ko tag ke pattern se milana bahut steps leta hai, aur phir bhi tay karna padta hai ki tag kahan shuru hota hai.

### Optimal

List ko baayein se daayein padho: shayad `W/`, ek quote, phir agle quote tak sab kuch. "Weak" aur quotes wala hissa alag rakho. Phir rules ko unke kram mein likho, har ek `return` ke saath.

## Code likho

Input padho, `answer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) hai aur extra space O(L) hai.

Aam galti: List match na hone ke baad `If-Modified-Since` dekhna. Tag bata chuka hai ki naya version aa gaya hai.

**Tags ko quote se quote tak padho, aur jo rule pehle bole wahi faisla kare.**
