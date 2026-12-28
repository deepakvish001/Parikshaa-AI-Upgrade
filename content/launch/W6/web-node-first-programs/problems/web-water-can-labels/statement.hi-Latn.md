Bhola har paani ke can par label chipkaate hain. Labels ka code hostel ke web page se copy hua tha, aur program ban kar wo error ke saath ruk jaata hai. **`heading.js` aur `cards.js` theek karo** taaki `node labels.js` bilkul ye print kare:

```
Water cans, block D
D-1 | Tenzin | 2
D-2 | Kabir | 1
D-3 | Empty room | 0
D-4 | Ishaan | 3
```

Label me room, student ka pehla naam aur cans ka number hota hai. Kuch rooms me `student` `null` hai, ya hai hi nahi. Aise label par `Empty room` likha hota hai. Har room ko label milta hai.

End me koi error message print nahi hota, aur exit code 0 hota hai, jiska matlab hai "sab theek raha".

**Error kaise padhein.** Ye error ek doosre program ka hai:

```
SyntaxError: Unexpected end of JSON input
    at JSON.parse (<anonymous>)
    at readSlip (file:///home/office/slips.js:4:21)
    at Array.map (<anonymous>)
    at file:///home/office/fees.js:7:22
```

Pehli line batati hai **kya** galat hua. Neeche ki lines batati hain **kahan**, sabse nayi call sabse upar. (Is sab ke upar Node us jagah ka code bhi dikhata hai.) `JSON.parse` aur `Array.map` JavaScript ke apne hain. Neeche us pehli line tak jao jisme tumhari apni file ho: `slips.js`, line 4. Wahin se shuru karo. Ek error theek karke phir chalao: uske peeche doosra ho sakta hai.

**Node aur browser.** Dono ke paas `console`, `URL`, `setTimeout` aur `fetch` hain. Sirf browser ke paas `document`, `window` aur `alert` hain. Sirf Node ke paas `process` hai.
