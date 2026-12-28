Nadipur Today ek nadi kinaare ke town ki chhoti news site hai. Uske front page par nadi ki seedhiyon ki lead story hai, par photo abhi nahi hai.

**Page par do pictures lagao, `app/page.tsx` me.** Dono ke liye `next/image` ka `Image` component use karo. Dono boxes pehle se hain, aur har ek me comment batata hai ki usme kya aana hai.

| | Photo | Drawn line |
|---|---|---|
| Box | `<div className="photo">` | `<div className="divider">` |
| File | `public/photos/river-ghat.svg` | `public/drawings/river-line.svg` |
| `width` | `1200` | `600` |
| `height` | `800` | `24` |
| `alt` | `Broad steps going down to the river at sunrise` | khaali, `alt=""` |

- `public` ki file site ki shuruaat se milti hai. Yaani `public/logo.svg` ka address `/logo.svg` hai.
- `alt` me us reader ke liye shabd hote hain jo picture dekh nahi sakta. Line sirf sundar dikhne ke liye hai, isliye uske paas kehne ko kuch nahi.
- Photo ke neeche ka caption waisa hi rehta hai.

Style sheet taiyaar hai. Wo photo ko uske box jitna chauda karti hai, laptop par bhi aur phone par bhi.

Example: 80 chauda aur 40 ooncha logo aise likha jaata: `<Image src="/logo.svg" width={80} height={40} alt="Nadipur Today" />`.
