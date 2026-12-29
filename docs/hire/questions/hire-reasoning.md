# Logical reasoning: 19 questions

**Waiting for the owner's reading: not in the Library.** Made from `packages/api/src/content/library/` by `scripts/library-pages.mjs`: change them there.

### 1. Series (easy)

Each number is made from the one before it by the same rule. What comes next?

4, 7, 13, 25, 49, …

1. 73
   *This adds 24 once more. The steps are 3, 6, 12, 24: each is twice the last, so the next is 48.*
2. 98
   *Twice 49. The rule also takes away 1: twice 25 is 50, and 49 follows.*
3. ✅ 97
   *Each is twice the one before, less 1: 2 × 49 − 1.*
4. 99
   *Twice 49 and 1 more, where the rule takes 1 away.*

<sub>rs-double-less-one. Worked out again by a program (node).</sub>

### 2. Direction (easy)

Farah walks 6 m north, turns right and walks 4 m, then turns right again and walks 6 m. Where is she now, seen from where she began?

1. ✅ 4 m to the east
   *The 6 m north and the 6 m south undo each other. The 4 m to the east are left.*
2. 4 m to the west
   *Facing north, right is east.*
3. 16 m to the east
   *The whole length of her walk, not how far she is from the start.*
4. 12 m to the north
   *The second right turn has her walking south, back over the first 6 m.*

<sub>rs-walk-back. Worked out again by a program (node).</sub>

### 3. Blood relation (easy)

Ravi, who has no children, shows a photo of a girl and says: "Her mother is my father's only daughter." Who is the girl to Ravi?

1. His sister
   *His father's only daughter is his sister. She is the girl's mother.*
2. ✅ His niece
   *His father's only daughter is Ravi's sister, and the girl is her daughter.*
3. His cousin
   *A cousin would be the child of his father's or mother's brother or sister.*
4. His mother
   *His mother is not his father's daughter.*

<sub>rs-photo-niece. Checked by reading only.</sub>

### 4. Coding-decoding (easy)

In a code, MANGO is written NBOHP. How is LEMON written?

1. KDLNM
   *Each letter moved one back. M became N, so they move one on.*
2. NGOQP
   *Each letter moved two on.*
3. MFNOP
   *The last two have changed places: O becomes P, and then N becomes O.*
4. ✅ MFNPO
   *Each letter gives way to the next in the alphabet: L–M, E–F, M–N, O–P, N–O.*

<sub>rs-next-letter. Worked out again by a program (node).</sub>

### 5. Ranking (easy)

25 people stand in a queue. Kiran is 9th from the front. What is Kiran's place counted from the back?

Answer: **17**

25 − 9 = 16 people stand behind Kiran, so counted from the back Kiran is the next one: **17**.

16 is the number of people behind, without Kiran.

<sub>rs-place-in-queue. Worked out again by a program (node).</sub>

### 6. Seating (medium)

Asha, Bilal, Chitra, Dev and Esha sit in a row, all facing us.

- Chitra sits in the middle.
- Asha and Bilal sit next to each other.
- Dev does not sit at an end.

Who is certain to sit next to Chitra?

1. Asha
   *Asha may be next to Chitra or at the end, with Bilal between them.*
2. ✅ Dev
   *Asha and Bilal take the two seats on one side of Chitra. Dev and Esha have the other two, and Dev is not at the end.*
3. Bilal
   *Bilal may be at the end just as well, with Asha between.*
4. Esha
   *Esha has the end that Dev does not take.*

<sub>rs-beside-chitra. Worked out again by a program (node).</sub>

### 7. Syllogism (medium)

Take these as true, and take it that there are some of each thing:

- No lamp is a fan.
- All fans are machines.

Which of these must be true?

1. No lamp is a machine
   *A lamp may be a machine of another kind; only fans are ruled out.*
2. Some lamps are machines
   *Nothing says so. All the machines may be fans.*
3. ✅ Some machines are not lamps
   *The fans are machines, and no fan is a lamp.*
4. All machines are fans
   *This turns the second line round.*

<sub>rs-lamps-fans. Worked out again by a program (node).</sub>

### 8. Data interpretation (medium)

Sales of four stalls, in thousands of rupees:

| Stall | January | February |
|---|---|---|
| North gate | 40 | 50 |
| Canteen | 80 | 98 |
| Library | 25 | 33 |
| Bus stand | 60 | 78 |

Which stall's sales grew by the largest percent?

1. North gate
   *10 on 40 is 25%.*
2. Canteen
   *18 on 80 is 22.5%. Its rise in rupees is large, but so was its January.*
3. ✅ Library
   *8 on 25 is 32%, the smallest rise in rupees and the largest for its size.*
4. Bus stand
   *18 on 60 is 30%.*

<sub>rs-fastest-stall. Worked out again by a program (node).</sub>

### 9. Coding-decoding (medium)

In a code each word is given a number by one rule. CAB is 6 and FACE is 15. What number is HEAD?

Answer: **18**

Each letter counts as its place in the alphabet, and they are added: C 3 + A 1 + B 2 = 6, and F 6 + A 1 + C 3 + E 5 = 15. H 8 + E 5 + A 1 + D 4 = **18**.

<sub>rs-word-worth. Worked out again by a program (node).</sub>

### 10. Direction (medium)

The school is 300 m to the east of the bank. The post office is 300 m to the south of the school. In which direction is the bank from the post office?

1. South-east
   *This is the post office from the bank: the same line, looked at from its other end.*
2. North-east
   *The bank is to the west of the school, and so to the west of the post office too.*
3. South-west
   *The post office lies to the south, so from there the bank is to the north.*
4. ✅ North-west
   *From the post office the school is 300 m to the north, and the bank 300 m to the west of that.*

<sub>rs-bank-from-post. Worked out again by a program (node).</sub>

### 11. Puzzle (medium)

One of three children broke a window. Mina says: "Rohan did it." Rohan says: "It was not me." Tara says: "It was not me." Just one of the three is telling the truth. Who broke the window?

1. ✅ Tara
   *Then Mina's words are false, Rohan's true and Tara's false: one true, as we were told.*
2. Rohan
   *Then Mina and Tara would both be telling the truth.*
3. Mina
   *Then Rohan and Tara would both be telling the truth.*
4. It cannot be known
   *Trying each child in turn leaves only one.*

<sub>rs-one-truth. Worked out again by a program (node).</sub>

### 12. Series (medium)

Two series, each with its own steady step, are written by turns in one line. What comes next?

5, 20, 8, 17, 11, 14, …

1. 11
   *The next after this one: 20, 17, 14, 11. It is the other series' turn.*
2. ✅ 14
   *The next belongs to the first series: 5, 8, 11, 14.*
3. 17
   *14 + 3, as if the last two numbers were of one series.*
4. 8
   *11 − 3: the first series goes up, not down.*

<sub>rs-two-in-one. Worked out again by a program (node).</sub>

### 13. Logical deduction (medium)

Two things are always so: when it rains the match is called off, and when the match is called off the tea shop closes early. Today the tea shop did not close early. What follows?

1. The match was called off, and it did not rain
   *If the match had been called off the shop would have closed early.*
2. It rained, but the match was played
   *Whenever it rains the match is called off.*
3. Nothing about the rain
   *The shop tells us of the match, and the match of the rain.*
4. ✅ It did not rain
   *Rain would have ended the match, and that would have closed the shop. The shop stayed open, so there was neither.*

<sub>rs-shop-open. Worked out again by a program (node).</sub>

### 14. Calendar (medium)

Today is a Wednesday. What day of the week will it be 100 days from now?

1. Wednesday
   *That needs a whole number of weeks, 98 or 105 days.*
2. Thursday
   *One day on. 100 leaves 2 over 14 weeks, not 1.*
3. ✅ Friday
   *100 days are 14 weeks and 2 days, and two days after Wednesday is Friday.*
4. Monday
   *Two days back instead of on.*

<sub>rs-hundred-days. Worked out again by a program (node).</sub>

### 15. Puzzle (hard)

Anu, Bala, Cyrus, Diya and Esha live on the five floors of a house, one on each. The lowest is floor 1.

- Anu lives somewhere above Bala.
- Diya lives on the floor just below Cyrus.
- Esha lives two floors above Bala.
- Cyrus does not live on floor 5.

Who lives on floor 4?

1. ✅ Anu
   *Bala, one other and Esha take three floors running. With Bala on 1, only 4 and 5 are left side by side, and Cyrus would be on 5. With Bala on 2, no two floors side by side are left. So Bala is on 3 and Esha on 5, Diya and Cyrus on 1 and 2, and Anu on 4.*
2. Bala
   *Bala is on floor 3; from 4 there are not two floors above.*
3. Cyrus
   *Cyrus is on floor 2, with Diya on 1.*
4. Esha
   *Esha is on floor 5.*

<sub>rs-five-floors. Worked out again by a program (node).</sub>

### 16. Seating (hard)

Asha, Bilal, Chitra, Dev, Esha and Farid sit evenly round a table, all facing its middle.

- Dev sits opposite Asha.
- Bilal sits just to Asha's right.
- Esha sits just to Chitra's left.

Who sits opposite Chitra?

1. Bilal
   *Bilal is opposite Esha.*
2. Esha
   *Esha is beside Chitra.*
3. Dev
   *Dev is opposite Asha.*
4. ✅ Farid
   *Going to the left from Asha the order is Asha, Chitra, Esha, Dev, Farid, Bilal. No other place has Esha just to Chitra's left, and three seats on from Chitra is Farid.*

<sub>rs-round-table. Worked out again by a program (node).</sub>

### 17. Puzzle (hard)

A lock opens with three different digits in the right order. Four guesses were marked:

- 745: one digit is right, and in its right place.
- 760: one digit is right, and in its right place.
- 196: two digits are right, both in the wrong place.
- 937: two digits are right, both in the wrong place.

What opens the lock?

1. 791
   *Against 196, the 9 would be in its right place.*
2. ✅ 719
   *7 comes first, as 745 and 760 say. 1 and 9 are right and moved, as 196 says, and 937 has 9 and 7, both moved.*
3. 769
   *Against 760, two digits would be in their right places.*
4. 619
   *Against 745, no digit would be right.*

<sub>rs-three-digits. Worked out again by a program (node).</sub>

### 18. Puzzle (hard)

Four teams each play the other three once. A win gives 3 points, a draw 1 to each side, and a defeat none. At the end they have 7, 5, 3 and 1 points. How many of the matches were drawn?

Answer: **2**

There are 6 matches. One that is won gives out 3 points and one that is drawn gives 2, so without draws there would be 18. There are 7 + 5 + 3 + 1 = 16, so **2** were drawn.

4 counts each draw twice, once for each side.

<sub>rs-drawn-matches. Worked out again by a program (node).</sub>

### 19. Data sufficiency (hard)

How old is Meera now? You are told two things:

I. Meera is 4 years older than Raj.
II. In 6 years Meera will be twice as old as Raj was 5 years ago.

Which is enough to answer?

1. I alone
   *Any two ages 4 years apart fit it.*
2. II alone
   *It fits Raj at 20 with Meera at 24, and Raj at 15 with Meera at 14, and many more.*
3. ✅ The two together, and neither alone
   *With Raj at r, r + 4 + 6 = 2(r − 5) gives r = 20 and Meera 24. Each line alone fits many pairs of ages.*
4. Not even the two together
   *Two unknown ages and two different facts about them: here they leave one pair.*

<sub>rs-enough-to-know. Worked out again by a program (node).</sub>
