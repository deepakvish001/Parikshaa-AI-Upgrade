Ek chhote guest house me log geyser band karna bhool jaate hain aur bijli ka bill badhta jaata hai. Maalik ko aisa geyser chahiye jo khud band ho jaaye. **`script.js` likho** taaki trial panel ke dono buttons kaam karein.

Function `show(isOn)` diya hua hai: `show(true)` `#state` me `On` likhta hai aur picture me lamp jalata hai, `show(false)` `Off` likhta hai.

- **Switch on** (`#on`): geyser turant `On` hota hai, aur **10 seconds** baad khud `Off` ho jaata hai.
- **Pehle se on ho aur phir Switch on dabe:** wo `On` hi rehta hai, aur 10 seconds isi press se dobara gine jaate hain. Yaani wo hamesha is button ke **aakhri** press ke 10 seconds baad band hota hai.
- **Off now** (`#off`): geyser turant `Off` hota hai, aur wo baari khatam. Use turant phir on karo to nayi baari ko poore 10 seconds milte hain. Purani baari ka bacha hua kuch bhi use beech me band nahi kar sakta.
- Kisi bhi tarah band hone ke baad use phir on kar sakte hain, jitni baar chaho. Band geyser par **Off now** dabane se kuch nahi badalta.

Button **4 seconds later** (`time.js`, read-only) page ki ghadi aage badhata hai.

**Example.** Koi **Switch on** dabata hai, aur 8 seconds baad phir dabata hai. 10 seconds par geyser abhi bhi `On` hai. 18 seconds par wo `Off` hota hai.
