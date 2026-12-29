**`script.js` likho** taaki geyser ke dono buttons kaam karein.

`show(isOn)` diya hai: `show(true)` `#state` me `On` likhta aur picture jalata hai, `show(false)` `Off`.

- **Switch on** (`#on`): turant `On`, **10 seconds** baad khud `Off`.
- **On hote hue Switch on:** `On` rahe, 10 seconds is press se dobara. Yaani **aakhri** press ke 10 seconds baad band.
- **Off now** (`#off`): turant `Off`, baari khatam. Turant dobara on karo to poore 10 seconds. Purani baari ka kuch use beech me na kaate.
- Band hone ke baad jitni baar chaho on. Band geyser par **Off now** kuch na badle.

**4 seconds later** button (`time.js`, read-only) ghadi aage badhata hai.

**Example.** **Switch on**, 8 seconds baad phir. 10 seconds par ab bhi `On`. 18 seconds par `Off`.
