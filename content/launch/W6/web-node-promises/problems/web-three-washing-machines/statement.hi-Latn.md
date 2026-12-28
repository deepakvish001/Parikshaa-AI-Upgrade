Salma ke paas teen washing machines hain aur saat bags. Program saare bags ek saath daal deta hai, jo koi laundry nahi kar sakti. **`laundry.js` me `washAll(bags, wash, machines)` likho** taaki machines theek se baantkar chalein.

```
node evening.js 3
```

Number batata hai ki aaj raat kitni machines chal rahi hain. Slips standard output par jaati hain:

```
A-12: 8 pieces clean
B-03: 5 pieces clean
C-21: 11 pieces clean
A-07: 4 pieces clean
D-14: 9 pieces clean
B-18: 6 pieces clean
D-02: Not washed: the zip is stuck
Slips: 7
```

Har bag ke andar jaate hi `machine.js` standard error par likhta hai ki tab tak kitne bags bahar aa chuke hain:

```
A-12 in, 0 out
B-03 in, 0 out
C-21 in, 0 out
A-07 in, 1 out
D-14 in, 2 out
B-18 in, 3 out
D-02 in, 4 out
```

**Rules**

- `wash(bag)` ek bag shuru karta hai aur promise deta hai: ek slip (text), ya error.
- Ek saath `machines` se zyada bags kabhi andar nahi hote.
- Bags list ke order me andar jaate hain. Agla bag usi pal andar jaata hai jab **koi bhi ek** machine khaali ho.
- `washAll` ek list deta hai jisme har bag ka ek text hai, `bags` ke order me: slip, ya `Not washed: ` aur error ka `message`.
- Jo bag fail hota hai wo bhi apni machine khaali karta hai. Baaki saare bags phir bhi dhulte hain, chahe kitne bhi fail hon.
- Bags machines se kam ho sakte hain, ek room ke do bags ho sakte hain, ya ek bhi bag nahi. Bag na ho to khaali list milti hai.
