## Idea

Click safar karta hai. Wo mouse ke neeche sabse andar wale element se shuru hota hai, phir uske parent tak jaata hai, phir uske bhi parent tak, aur raaste ka har `onClick` chalta hai. Isliye card par ek handler title, naam, note aur beech ki khaali jagah, sabka click sun leta hai.

Yahi safar jaal bhi hai. Remove ka click bhi card tak pahunchta hai. `event.stopPropagation()` safar ko button par hi khatam kar deta hai.

## Kadam dar kadam

**1. Poore card par ek handler.**

```jsx
<li className="song" onClick={() => onPlay(song.id)}>
```

**2. Title ko kuch nahi chahiye.** Wo asli button hai, isliye us par Enter aur Space se click banta hai. Wo click bhi baaki clicks ki tarah card tak jaata hai, aur keyboard muft me chal jaata hai.

**3. Remove click ko rokta hai, phir apna kaam karta hai.**

```jsx
function handleRemove(event) {
  event.stopPropagation();
  onRemove(song.id);
}
```

**4. Ise button ko do:** `onClick={handleRemove}`. React event khud pakda deta hai.

## Aam galtiyan

- **Remove bina `stopPropagation()` ke.** Card hat jaata hai, par uska gaana phir bhi shuru ho jaata hai.
- **Title par bhi handler.** Tab ek click dono ko chalata hai, aur ginti 2 badh jaati hai.
- **Sirf title par handler.** Baaki card dabane layak dikhta hai, par kuch hota nahi.
- **Class se poochhna ki click kis par hua.** `event.target` sabse andar wala element hai. Cross par wo `span` hai, button nahi, isliye jaanch use pakad nahi paati aur gaana baj jaata hai.

## Poora solution

[[code-tabs]]
