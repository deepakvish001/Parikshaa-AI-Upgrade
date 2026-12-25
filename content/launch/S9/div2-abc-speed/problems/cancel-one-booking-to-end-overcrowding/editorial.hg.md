## Samasya

**Wo sabse chhoti booking dhoondho jise cancel karne se saari overcrowding khatam ho.**

```text
Input    Output
5 3 10   1
1 4 6
2 5 7
1 2 3
```

Legs 1 se 4 par loads 9, 13, 13 aur 7 hain. Sirf leg 2 aur 3 par 10 se 3 zyada hain. Booking 1 aur 2 unhe cover karti hain, aur booking 1 chhoti hai.

## Samasya samjho

- Booking legs `from` se `to - 1` tak chalti hai.
- Use cancel karne se theek wahi legs uske size jitne halke hote hain.
- `0` matlab theek karne ko kuch nahi, `-1` matlab ek se theek nahi hoga.

> **Note:** Overcrowded legs ka saath saath hona zaroori nahi.

## Hal tak pahuncho

### Example 1: do bheed wali jagah

Seats 5 hain. 6 ke groups legs 1 se 2 aur 5 se 6 par chalte hain, aur 2 ka group chheh legs par. Leg 1, 2, 5 aur 6 par 8 hain. Dono jagah sirf 2 wala group pahunchta hai, par wo excess 3 se chhota hai. Jawab -1.

**Kyun ye example?** Isse dikhta hai ki har kharab leg tak pahunchna aur kaafi bada hona do alag tests hain.

### Brute force

Har booking hata kar saare loads dobara nikaalo. 30000 bookings aur legs par ye bahut slow hai.

### Optimal

Difference array ek pass me har leg ka load deta hai: `from` par size jodo, `to` par ghatao, phir prefix sums lo. Pehla aur aakhri overcrowded leg aur sabse bada excess note karo. Booking legs ka ek block hai, to wo har kharab leg ko tabhi cover karti hai jab pehle aur aakhri ko kare. Theek tab karti hai jab size sabse bade excess se kam na ho. Bookings scan karke sabse chhoti pass hone wali rakho.

## Code likho

Input padho, `bookingToCancel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cancel-one-booking-to-end-over-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: sirf sabse bheed wala leg check karna, to doosra bheed wala leg reh jaata hai.

**Ek interval se kai points cover karne hon to sirf do sabse bahar wale points matter karte hain.**
