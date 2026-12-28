Hostel pichhle saal River Road par aa gaya. Warden Meera Nair ki chitthiyan ab bhi purane pate ke saath jaati hain. **`office/letter.js` poora karo.**

```
node office/letter.js bhola "Please bring 6 cans on Monday."
```

ko letterhead, ek khaali line, phir kiske liye hai aur text print karna hai:

```
Sarayu Hostel
14 River Road, Nashik 422001

To: Bhola, water cans
Please bring 6 cans on Monday.
```

**Rules**

- Sahi letterhead wo file hai jo **program ke paas** rakhi hai, `office/letterhead.txt`. `office` ke bahar wali `letterhead.txt` me purana pata hai, aur wo purane kaagazon ke liye wahin rahegi.
- Program **kisi bhi folder se shuru ho**, chitthi wahi rahe.
- Pata phir badla to sirf `office/letterhead.txt` badlegi. Tab usme zyada lines bhi ho sakti hain.
- `people.js` chhote naam ko poora naam bana deti hai. Jo naam uski list me nahi hai, wo jaisa type hua waisa hi print hota hai: `To: Tenzin`.

**Node ki do cheezein**

- `import.meta.dirname` wo folder hai jisme **yahi file** rakhi hai, text ke roop me, jaise `/home/meera/hostel/office`.
- `join` path ke hisson ko sahi slash ke saath jodta hai: `join("/home/meera", "photos", "gate.txt")` se `/home/meera/photos/gate.txt` milta hai. Ye Node ke apne module `node:path` se aata hai, jaise `readFileSync` `node:fs` se aata hai. `node:` wala naam Node ka hissa hai; `./` wala naam tumhari apni file hai.
