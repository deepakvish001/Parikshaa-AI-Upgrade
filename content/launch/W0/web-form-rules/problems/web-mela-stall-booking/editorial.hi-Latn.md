## Idea

`<input>` apne rules khud rakh sakta hai. Form bhejne se pehle browser har field ko un rules se jaanchta hai. Ek bhi fail ho to kuch nahi bheja jaata, focus pehle galat field par jaata hai, aur browser batata hai ki kya galat hai. Aapko bas rules likhne hain.

## Kadam-kadam

**1. Kya hona zaroori hai.** `required` khaali field ko rok leta hai. Iski koi value nahi hoti, akela shabd kaafi hai.

```html
<input id="stall" name="stall" type="text" required>
```

**2. Number ki seema.** `type="number"` ke saath `min`, `max` aur `step` milte hain:

```html
<input id="feet" name="feet" type="number" min="6" max="22" step="4" required>
```

Steps ki ginti **`min` se** shuru hoti hai. 6 se, 4 ke steps me, aap 6, 10, 14, 18 aur 22 par pahunchte ho. Agar `min` na hota to ginti 0 se shuru hoti, tab 6 aur 10 jaise sahi size ruk jaate aur 8 nikal jaata.

**3. Date ki seema.** Date field bhi `min` aur `max` samajhta hai. Code me date hamesha year, month, day ke order me likhi jaati hai, month aur day do digits me:

```html
<input id="day" name="day" type="date" min="2027-01-12" max="2027-01-18" required>
```

Screen par date kisi aur order me dikh sakti hai. Wo browser ki language par nirbhar hai. Jo value bheji jaati hai wo `2027-01-13` jaisi hi rehti hai. Seema ke dono din chalte hain.

**4. Jo field khaali reh sakta hai.** Helpers ko `min="1" max="4"` milta hai, par `required` nahi. Seema sirf us cheez ko jaanchti hai jo likhi gayi hai, isliye khaali field pass ho jaata hai. Number field ka step 1 hota hai jab tak aap kuch aur na likho, isliye `2.5` bhi ruk jaata hai.

## Aam galtiyan

- **`step="4"` ke saath `min="1"`.** Tab sahi values 1, 5, 9, 13, 17 aur 21 ban jaati hain. Jise 10 feet chahiye wo book nahi kar sakta.
- **`2027-1-18` jaisi date.** Browser ise padh nahi paata, isliye seema ko chhod deta hai aur koi error nahi dikhata.
- **`min` aur `max` ko "bharna zaroori hai" samajhna.** Khaali date inse pass ho jaati hai. Value sirf `required` maangta hai.
- **Har field par `required`.** Tab jiske paas helper nahi hai use jhooth likhna padega.

Ye rules form bharne wale ki madad karte hain. Asli server phir bhi har booking ko dobara jaanchta hai, kyunki request is page ke bina bhi bheji ja sakti hai.

## Poora solution

[[code-tabs]]
