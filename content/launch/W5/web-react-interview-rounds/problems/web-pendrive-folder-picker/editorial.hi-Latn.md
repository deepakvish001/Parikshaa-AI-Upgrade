## Idea

Page par ticks, aadhe ticks, sizes, khule folders aur ek total dikhte hain. Sabko alag rakhoge to jaldi hi wo ek doosre se alag bolenge. **Chaar cheezein kaafi hain:** ticked files ki ids, khule folders ki ids, Find ka text, aur wo item jis par aakhri baar focus tha. Folder khud kabhi ticked nahi hota. Uski files hoti hain.

## Kadam dar kadam

**1. Folder ke neeche kya hai.** Khud ko bulane wala ek function page ka zyada kaam utha leta hai:

```ts
export const filesIn = (item: Item): readonly OfficeFile[] =>
  item.kind === "file" ? [item] : item.inside.flatMap(filesIn);
```

Size, mark, total aur drive ka order, sab isi se aate hain. Mark ke liye pehle gino: ek bhi ticked file nahi to `false`, saari hain to `true`, baaki `mixed`.

**2. Dikhne wali rows ki seedhi list.** `rowsOf` khule folders me neeche jaata hai aur har row ko uske level aur `parent` ke saath lautata hai. Phir keys ko tree chahiye hi nahi: ArrowDown `rows[place + 1]` hai, End aakhri row, aur ArrowLeft `parent` par jaata hai.

**3. Find sirf nazaara badalta hai, yaaddasht nahi.**

```ts
const open = item.kind === "folder" && (find !== "" || opened.has(item.id));
```

Text hone par har folder khula maana jaata hai, par `opened` ko koi nahi chhedta. Field khaali karo aur purani tasveer wapas, uske liye koi code nahi.

**4. Tab key ki ek jagah.** Aakhri baar dekha gaya item rows me hai to uska `tabindex="0"` hai, warna pehli row ka. Ye bhi har drawing me nikaala jaata hai.

## Aam galtiyan

- **Akela `files.every(…)`.** Bina files wale folder ke liye ye `true` hai, isliye Old scans ticked dikhta hai.
- **Find ke waqt saari files par tick.** Office ne maths ke do papers maange the aur poora folder mil gaya.
- **Find folders ko hamesha ke liye khol deta hai.** Baad me unhe koi band nahi karta.
- **Tab stop chhupi hui row par.** Tab key tree ko laangh jaati hai.
- **`preventDefault` nahi.** Har arrow aur har Space ke saath page scroll hota hai.

## Interview me

Das minute state ko do aur bolkar batao ki kya nahi rakhoge. Phir `tree.ts`, phir clicks aur total, phir keys. Find ko aakhir ke liye chhodo: seedhi list ke saath wo bas ek aur shart hai. Interviewer hazaar files ke baare me poochhega. Tab sizes ek hi baar, component ke bahar nikaaloge, aur sirf nazar me aane wali rows draw karoge.

## Poora solution

[[code-tabs]]
