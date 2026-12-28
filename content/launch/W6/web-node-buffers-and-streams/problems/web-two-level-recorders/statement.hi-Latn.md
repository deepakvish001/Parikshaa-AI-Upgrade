Raat ko dam ka level ek saath do recorders par jaata hai, ek tez disk aur ek purana paper roll. Feed dono se tez hai. **`record.js` me `record(feed, recorders)` likho.** `feed` ek Readable hai jo ek baar me ek reading deta hai, `recorders` Writables ki list hai (`recorder.js`, diya hua).

**Har reading har recorder par jaati hai**, feed ke order me. Ek recorder me **4** intezaar karti readings ki jagah hai. Unme se ek bhi bhar jaaye, to kisi recorder ko nayi reading nahi milti jab tak **saare** bhare hue recorders me phir jagah na ho. Ye khud karo, `pipe` ya `pipeline` ke bina.

**End.** `record` ka promise tab fulfil hota hai jab feed khatam ho aur har recorder apna kaam poora kar chuka ho.

**Kuch toot jaaye.** Recorder ya feed kisi bhi pal fail ho sakta hai, tab bhi jab feed chup ho ya recorders kaam poora kar rahe hon. Tab, kisi aur cheez ka intezaar kiye bina,

- promise usi pehle error ke saath reject hota hai;
- feed aur saare recorders band (destroyed) hote hain.

Ho sakta hai kisi raat ek bhi reading na ho.

**Example.** `node main.js night.json` me 20 readings hain aur ye print hota hai

```
record(): done
disk: 20 of 20 readings, finished, never more than 4 waiting
paper: 20 of 20 readings, finished, never more than 4 waiting
```

`record` settle na ho, to `main.js` ek second baad `record(): gives no answer` print karta hai.
