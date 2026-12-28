## Idea

Text ka har badlav ek nayi search shuru karta hai, aur searches usi order me wapas nahi aati jisme bheji gayi thi. Isliye har search ko ek number milta hai, aur sirf sabse naya number page ko chhoo sakta hai. Likhna, `Escape` aur reserve karna, teeno text badalte hain, isliye teeno ek hi function se jaate hain.

## Kadam dar kadam

**1. Search ki ek hi state.** Wo paanch kinds me se ek hai, aur books sirf `found` ke paas hain:

```tsx
type Search =
  | { kind: "start" } | { kind: "searching" } | { kind: "failed" }
  | { kind: "found"; books: readonly Book[] }
  | { kind: "reserved"; title: string };
```

Khuli list aur status line isi se nikalti hain. Koi `isOpen` nahi hai jo books se alag baat kahe.

**2. Badlavon ko number do.**

```tsx
const mine = ++latest.current;
const show = (result: Search) => {
  if (mine === latest.current) setSearch(result);
};
```

Number ref me hai: page use dikhata nahi, aur purani search ko aaj ka number padhna hai, apne draw wala nahi. Wo khaali text ki jaanch se **pehle** badhta hai. Tab `Escape` raaste wali search ko bhi purana kar deta hai.

**3. Dono taraf guard lagao.** `findBooks(next).then(…, …)` books ke liye bhi `show` bulata hai aur failure ke liye bhi.

**4. "Koi nahi" ko bhi ek jagah gino.** Teen options matlab chaar jagah. Hum `books.length + 1` jagahon me ghoomte hain aur ek ghata dete hain, isliye `-1` matlab koi nahi.

**5. Focus ko rakho.** Active option ka sirf naam `aria-activedescendant` me hota hai. Mouse dabane se focus chala jaata, isliye option use `onMouseDown` me `preventDefault` se rokta hai.

## Aam galtiyan

- **Field me text ho to koi bhi jawab dikha dena.** `r` ka dheema jawab `river` ki books ko hata deta hai.
- **Sirf achhe jawab par guard.** `atlas` ka failure der se aata hai aur `atlas of` ki list band kar deta hai.
- **Field khaali karne ko badlav na ginna.** `Escape` ke baad aakhri search wapas aati hai aur khaali field ke neeche list khol deti hai.
- **Naye text ke liye active jagah wahi rakhna.** Purani list ka doosra option ab koi aur book hai, aur `Enter` use bina pooche reserve kar deta hai.

## Poora solution

[[code-tabs]]
