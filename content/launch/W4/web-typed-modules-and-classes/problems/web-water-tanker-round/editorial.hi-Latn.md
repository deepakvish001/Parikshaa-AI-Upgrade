## Idea

Types ki jagah unki apni file me hai, aur wo tabhi tak hote hain jab tak compiler padh raha hai. Shabdon ka union office ke data ko waisa hi batata hai jaisa wo hai. `enum` alag cheez hai: wo nayi values banata hai jo page me reh jaati hain. Aur jis text ko sirf ek stop chahiye, use yaad rakhne wala object nahi chahiye.

## Kadam dar kadam

**1. Pehla error padho.** `round.ts` me: `Type 'string' is not assignable to type 'Status'`. Office ne shabd likha, type ko `enum` ka member chahiye, jo yahan number hai. Isliye koi `case` kabhi mila hi nahi, aur page ne `undefined` kaha.

**2. Shabdon ko naam do.**

```ts
export type Status = "waiting" | "coming" | "filled";
```

`round.ts` ab saaf hai. Uski jagah `status.ts` laal hota hai: `Status` ab sirf type hai, isliye `Status.Waiting` raha hi nahi.

**3. Har status ka ek text.** `Record<Status, string>` se compiler teeno ke liye text maangta hai, aur kisi aur ke liye nahi.

**4. Seedha-saada function.** Class do calls ke beech `minutes` ko rakhe rehti thi. Phir bina time wala stop apne padosi ka time dikhata tha. Jo andar jaata hai wahi tay karta hai ki kya bahar aayega, isliye function kaafi hai:

```ts
return stop.minutes === undefined ? word : `${word}, ${time(stop.minutes)}`;
```

Class tab kaam ki hai jab calls ke beech kuch yaad rakhna zaroori ho.

**5. Types ko aage do.** `main.ts` ne kaha tha ki `./desk` me `Stop` naam ka koi exported member nahi. Sirf `export { Stop }` likho to doosra error aata hai: har file akele JavaScript banti hai, aur wahan kisi ko nahi pata ki `Stop` ek type hai. `export type` yahi batata hai.

## Aam galtiyan

- **`type Status = string`.** Errors chale jaate hain, par data ka galat shabd bhi phir kisi ko nahi dikhta.
- **`if (stop.minutes)`.** `0` par ye false hai, aur gate par khada tanker koi time nahi dikhata.
- **Hours ke liye `minutes > 60`.** Poore 60 par hi `1 h` ho jaata hai.

## Poora solution

[[code-tabs]]
