# Quantitative aptitude: 24 questions

**Waiting for the owner's reading: not in the Library.** Made from `packages/api/src/content/library/` by `scripts/library-pages.mjs`: change them there.

### 1. Percentages (easy)

A stall raises the price of a cup of coffee from Rs 12 to Rs 15. By what percent has the price gone up?

1. 3%
   *3 is the rise in rupees, not a percent.*
2. 20%
   *This takes the Rs 3 as a share of the new price: 3 ÷ 15.*
3. ✅ 25%
   *The rise is Rs 3 on an old price of Rs 12: 3 ÷ 12 = 25%.*
4. 80%
   *This is the old price as a share of the new one: 12 ÷ 15.*

<sub>apt-cup-price. Worked out again by a program (node).</sub>

### 2. Averages (easy)

A delivery rider made 18, 22, 19 and 25 trips on the first four days of the week. How many trips on the fifth day would bring the average for the five days to exactly 22?

Answer: **26**

Five days at 22 is 110 trips. Four days have 18 + 22 + 19 + 25 = 84, so 110 − 84 = **26**.

22 is the average itself: it would keep the average at 22 only if the first four days had averaged 22, and they averaged 21.

<sub>apt-rider-trips. Worked out again by a program (node).</sub>

### 3. Ratio (easy)

A painter mixes blue and white paint in the ratio 3 : 5 to get 40 litres. How many litres of blue are in it?

1. 13.3 litres
   *This shares the 40 litres over 3 parts and takes one; there are 8 parts, and blue is 3 of them.*
2. ✅ 15 litres
   *3 + 5 = 8 parts make 40 litres, so a part is 5 litres and blue is 3 × 5 = 15.*
3. 24 litres
   *This takes 3/5 of the whole. 3/5 is blue against white, not against all the paint.*
4. 25 litres
   *This is the white paint: 5 × 5.*

<sub>apt-paint-mix. Worked out again by a program (node).</sub>

### 4. Time, speed and distance (easy)

A bus leaves at 6:40 am and runs 126 km without a stop at a steady 42 km/h. When does it arrive?

1. 9:00 am
   *3 hours counted from 6:00, leaving out the 40 minutes.*
2. ✅ 9:40 am
   *126 ÷ 42 = 3 hours, and 3 hours after 6:40 am is 9:40 am.*
3. 10:00 am
   *The start rounded up to 7:00 before the 3 hours are added.*
4. 10:40 am
   *4 hours after the start: at 42 km/h that is 168 km.*

<sub>apt-bus-arrival. Worked out again by a program (node).</sub>

### 5. Simple interest (easy)

Meena lends Rs 8,000 at 9% a year simple interest. How many rupees of interest has she earned after two and a half years?

Answer: **1800**

One year's interest is 9% of 8,000 = Rs 720. Two and a half years give 720 × 2.5 = **1800**.

Rs 1,440 is two years only, and Rs 9,800 is the loan and its interest together.

<sub>apt-loan-interest. Worked out again by a program (node).</sub>

### 6. Number system (easy)

A canteen's plates can be packed with none left over in trays of 8, and also in boxes of 9. How many plates can it have?

1. ✅ 3,744
   *3,744 ÷ 8 = 468 and 3,744 ÷ 9 = 416, both exact.*
2. 4,518
   *Its digits add up to 18, so 9 divides it; but its last three digits, 518, are not a multiple of 8.*
3. 5,624
   *Its last three digits, 624, are 8 × 78, so 8 divides it; but its digits add up to 17, so 9 does not.*
4. 7,310
   *Neither: 310 is not a multiple of 8, and the digits add up to 11.*

<sub>apt-tray-count. Worked out again by a program (node).</sub>

### 7. Profit and loss (easy)

A trader buys 50 notebooks for Rs 1,500 and sells them all at Rs 36 each. What is the profit, as a percent of the cost?

1. 6%
   *Rs 6 is the profit on one notebook, in rupees.*
2. 16.7%
   *The Rs 6 taken as a share of the selling price, 6 ÷ 36, instead of the cost.*
3. ✅ 20%
   *A notebook cost 1,500 ÷ 50 = Rs 30 and brought Rs 36: a profit of 6 on 30.*
4. 36%
   *Rs 36 is the selling price of one, not a percent.*

<sub>apt-notebook-profit. Worked out again by a program (node).</sub>

### 8. Time and work (easy)

Six people pack an order in 10 days. Working at the same pace, how many days would four people take for the same order?

1. 6⅔ days
   *This makes fewer people faster: 10 × 4 ÷ 6.*
2. 12 days
   *Two days added because two people are missing; days and people do not add up that way.*
3. 14 days
   *Four days added, one for each person who is left.*
4. ✅ 15 days
   *The order is 6 × 10 = 60 days of one person's work, and four people do it in 60 ÷ 4 = 15.*

<sub>apt-packers-days. Worked out again by a program (node).</sub>

### 9. Profit and loss (medium)

A shop marks a fan 40% above what it paid, and then sells it at 25% off the marked price. How does the shop come out?

1. ✅ 5% profit
   *Take the cost as 100. It is marked 140, and 25% off that is 35, so it sells for 105.*
2. 15% profit
   *40 − 25. The two percents are of different amounts, the cost and the marked price, so they cannot be subtracted.*
3. 5% loss
   *The right size and the wrong way: it sells for 105 against a cost of 100.*
4. No profit and no loss
   *That would need about 28.6% off a price marked up by 40%.*

<sub>apt-fan-markup. Worked out again by a program (node).</sub>

### 10. Pipes and cisterns (medium)

One pipe fills an empty tank in 12 hours and another in 18 hours. A drain left open would empty the full tank in 36 hours. With both pipes and the drain open from the start, how many hours does the empty tank take to fill?

Answer: **9**

Take the tank as 36 parts. In an hour the pipes bring 3 and 2 parts and the drain takes 1, so 4 parts stay: 36 ÷ 4 = **9**.

7.2 hours leaves the drain out, and 6 hours counts it as a third pipe.

<sub>apt-tank-drain. Worked out again by a program (node).</sub>

### 11. Time, speed and distance (medium)

A train 150 m long runs at 64 km/h beside a path. A woman on the path walks the same way at 4 km/h. For how many seconds is the train passing her, from its front to its end?

1. About 7.9 seconds
   *The speeds added, 68 km/h, as if she walked towards the train.*
2. ✅ 9 seconds
   *The train gains on her at 64 − 4 = 60 km/h, which is 50/3 metres a second, and 150 ÷ (50/3) = 9.*
3. About 8.4 seconds
   *The train's own speed, 64 km/h, as if she stood still.*
4. 2.5 seconds
   *150 ÷ 60 with the speed left in km/h.*

<sub>apt-train-walker. Worked out again by a program (node).</sub>

### 12. Mixtures (medium)

A canteen has 30 litres of a drink that is 20% juice; the rest is water. How many litres of pure juice must it add to make the drink 40% juice?

1. 6 litres
   *Another 20% of the first 30 litres. It gives 12 litres of juice in 36, which is 33⅓%.*
2. ✅ 10 litres
   *There are 6 litres of juice now. Adding 10 makes 16 litres in 40, which is 40%.*
3. 12 litres
   *40% of 30 is the juice there would be if the drink did not grow, and it leaves out the 6 litres already there.*
4. 15 litres
   *It gives 21 litres in 45, about 47%.*

<sub>apt-juice-stronger. Worked out again by a program (node).</sub>

### 13. Probability (medium)

A box holds 5 bulbs that work and 3 that do not. Two are taken out together, without looking. What is the chance that both work?

1. 5/8
   *The chance for one bulb, not for two.*
2. 25/64
   *5/8 × 5/8: right only if the first bulb were put back before the second is taken.*
3. 2/5
   *Two bulbs counted out of the five that work, as if the other three were not in the box.*
4. ✅ 5/14
   *5/8 for the first, then 4 of the 7 left: 5/8 × 4/7 = 20/56 = 5/14.*

<sub>apt-two-bulbs. Worked out again by a program (node).</sub>

### 14. Compound interest (medium)

Rs 10,000 is kept at 10% a year, and each year's interest is added to it at the end of that year. How many rupees of interest does the third year alone bring?

Answer: **1210**

It grows to 11,000 and then to 12,100. The third year's interest is 10% of 12,100 = **1210**.

Rs 1,000 is the first year's interest, or simple interest; Rs 3,310 is the interest of all three years.

<sub>apt-third-year. Worked out again by a program (node).</sub>

### 15. Permutations (medium)

A locker code is a 4-digit even number made from the digits 1, 2, 3, 4 and 5, with no digit used twice. How many such codes are there?

1. 24
   *The codes that end in one of the two even digits; the other gives 24 more.*
2. 60
   *Half of all 120 codes. Only two of the five digits are even, so fewer than half the codes are.*
3. ✅ 48
   *The last digit is 2 or 4: 2 ways. The other three places take the four digits left in 4 × 3 × 2 = 24 ways. 2 × 24 = 48.*
4. 120
   *Every code of four different digits, the odd ones too.*

<sub>apt-even-codes. Worked out again by a program (node).</sub>

### 16. Averages (medium)

Ten boxes on a lorry weigh 14 kg each on average. One of them is taken off and a box of 23 kg put in its place, and the average becomes 14.6 kg. How many kilograms did the box that was taken off weigh?

Answer: **17**

The total went from 140 kg to 146 kg, so the new box is 6 kg heavier than the old one: 23 − 6 = **17**.

22.4 kg takes the 0.6 kg the average rose by as the difference between the two boxes; it is spread over ten.

<sub>apt-swapped-box. Worked out again by a program (node).</sub>

### 17. Time, speed and distance (medium)

Two towns are 60 km apart. Asif cycles from one towards the other at 12 km/h. Half an hour later Divya starts from the other town towards him at 18 km/h. How long after Asif starts do they meet?

1. 1 hour 48 minutes
   *This is counted from when Divya starts; Asif has been riding for half an hour more.*
2. 2 hours
   *60 ÷ 30: right if both had started together.*
3. 2 hours 30 minutes
   *Half an hour added to the 2 hours. But Asif covers 6 km in it, so less than 60 km is left for the two.*
4. ✅ 2 hours 18 minutes
   *Asif covers 6 km alone. The 54 km left closes at 12 + 18 = 30 km/h in 1 hour 48 minutes, and the first half hour makes 2 hours 18.*

<sub>apt-late-cyclist. Worked out again by a program (node).</sub>

### 18. Ratio (medium)

The ages of a mother and her daughter are now in the ratio 7 : 3. In 8 years the mother will be exactly twice as old as her daughter. How old is the daughter now?

1. 8 years
   *8 is one part of the ratio. The daughter is three parts.*
2. 16 years
   *At 16 the mother would be about 37, and in 8 years 45 is not twice 24.*
3. ✅ 24 years
   *With ages 7x and 3x, 7x + 8 = 2(3x + 8), so x = 8: they are 56 and 24, and in 8 years 64 and 32.*
4. 32 years
   *Her age in 8 years' time, not now.*

<sub>apt-mother-daughter. Worked out again by a program (node).</sub>

### 19. Time and work (hard)

Alone, Arif would finish a job in 12 days and Bela in 15 days. They work on alternate days, one person a day, and Arif takes the first day. How long does the job take?

1. 13 days
   *After 13 days 59 of 60 parts are done. One part is left.*
2. ✅ 13¼ days
   *Take 60 parts: Arif does 5 a day and Bela 4, so 9 in every two days. 12 days do 54 and Arif's next day makes 59. The last part is a quarter of Bela's day.*
3. 13⅓ days
   *60 ÷ 4.5, at their average pace. The last stretch is not an average one: Arif's faster day comes first.*
4. 14 days
   *The last day counted whole, though Bela needs only a quarter of it.*

<sub>apt-turn-by-turn. Worked out again by a program (node).</sub>

### 20. Probability (hard)

A quiz has three questions with four options each, one of them right. Someone guesses all three. What is the chance that they get at least one right?

1. ✅ 37/64
   *The chance of getting all three wrong is ¾ × ¾ × ¾ = 27/64, and every other case has at least one right: 1 − 27/64.*
2. 3/4
   *¼ added three times. That counts twice the cases where two are right, and with five questions it would be more than 1.*
3. 27/64
   *This is the chance of getting none right.*
4. 1/64
   *This is the chance of getting all three right.*

<sub>apt-three-guesses. Worked out again by a program (node).</sub>

### 21. Number system (hard)

What is the last digit of 7²⁰²⁶?

1. 1
   *The last digit when the power is a multiple of 4. 2026 is 2 more than one.*
2. 7
   *The last digit when the power is 1 more than a multiple of 4.*
3. 3
   *The last digit when the power is 3 more than a multiple of 4.*
4. ✅ 9
   *The last digits of the powers of 7 go 7, 9, 3, 1 and round again. 2026 = 4 × 506 + 2, so it is the second of the four.*

<sub>apt-last-digit. Worked out again by a program (node).</sub>

### 22. Mixtures (hard)

A can holds 20 litres of pure milk. 4 litres are taken out and replaced with water, and the can is stirred. This is done three times in all. How many litres of milk are left in the can?

1. ✅ 10.24 litres
   *Each time a fifth of what is in the can goes, so four fifths of the milk stays: 20 × 0.8 × 0.8 × 0.8 = 10.24.*
2. 8 litres
   *20 − 3 × 4. After the first time, part of each 4 litres taken out is water.*
3. 12.8 litres
   *What is left after two times.*
4. 12 litres
   *The water put in, 3 × 4; some of that has been taken out again as well.*

<sub>apt-watered-milk. Worked out again by a program (node).</sub>

### 23. Time, speed and distance (hard)

A boat goes 24 km down a river and comes straight back, in 5 hours altogether. The river flows at 2 km/h. What is the boat's own speed in still water, in km/h?

Answer: **10**

Down the river it goes at v + 2 and back at v − 2, so 24/(v + 2) + 24/(v − 2) = 5. That is 5v² − 48v − 20 = 0, and its positive root is v = **10**: 2 hours down at 12 km/h and 3 hours back at 8 km/h.

9.6 km/h is 48 km in 5 hours, the average speed: it is not the boat's own, since the slower way takes longer.

<sub>apt-river-boat. Worked out again by a program (node).</sub>

### 24. Permutations (hard)

Six people sit in a row of six chairs. In how many ways can they sit so that Ravi and Sana are not next to each other?

1. 240
   *The ways in which they are next to each other.*
2. 600
   *720 − 120. The pair sitting together can be Ravi–Sana or Sana–Ravi, so 240 ways go, not 120.*
3. ✅ 480
   *All the ways are 6! = 720. Taken as one, the pair and the other four sit in 5! = 120 ways, each in two orders: 240. 720 − 240 = 480.*
4. 360
   *Half of 720, as if they were apart as often as together. There are 10 pairs of chairs that are apart and 5 that are side by side.*

<sub>apt-kept-apart. Worked out again by a program (node).</sub>
