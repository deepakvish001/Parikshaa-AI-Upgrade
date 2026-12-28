## Idea

Element is baat se chuna jaata hai ki content **kya hai**, na ki use kaisa dikhna chahiye. Dikhana CSS ka kaam hai. Isliye poocho: padhne wala ek baat kaise dhoondhta hai?

- `A torch with a full battery` akele hi poori baat hai. Yeh list ka item hai.
- `5 to 7` akela kuch nahi batata. Saath me `Friday` aur `Morning` chahiye. Jis baat ke do pate hon, wo table me rehti hai.

Sunne walon ke liye yeh bada fark hai. Zyadatar screen readers pehle batate hain ki table hai, kitni rows aur columns hain, phir ek-ek cell padhte hain. Teen cheezon ke liye yeh bas shor hai.

## Kadam-kadam

**1. Keep ready.** Bucket, bottles, torch: order badlo, kuch nahi bigadta. Isliye `<ul>`, aur dash hat jaate hain. Nishaan CSS banata hai.

**2. Hot water.** Yahan order hi asli baat hai. Green light se pehle tap khola to paani thanda aayega. `<ol>` yahi kehta hai, aur ginti khud karta hai:

```html
<ol>
  <li>Put the bucket under the tap</li>
  <li>Turn on the geyser</li>
</ol>
```

**3. Water timings.** Din side me neeche ki taraf, din ke hisse upar. Dono header hain:

```html
<tr>
  <th scope="row">Friday</th>
  <td>5 to 7</td>
  <td>No water</td>
  <td>8 to 9</td>
</tr>
```

Warden ne Friday ki evening pehle type kar di thi. List me kisi ka dhyaan nahi jaata. Table me har time ka apna column hai, isliye time se pehle wala shabd padhna zaroori hai.

## Aam galtiyan

- **Time ko baayein se daayein waise hi utaar dena.** Tab Friday ko paani subah 8 to 9 dikhega, aur students sookhe tap par khade rahenge.
- **Kadam ke liye `<ul>`.** Saaf dikhta hai, par kehta hai "koi bhi order chalega".
- **`<ol>` ke andar `1.` type karna.** Number do baar aata hai, aur beech me naya kadam jodte hi type kiye hue number galat ho jaate hain.
- **Friday ki afternoon me khaali cell.** Paani nahi hai, ya koi likhna bhool gaya? `No water` likho.

## Poora solution

[[code-tabs]]
