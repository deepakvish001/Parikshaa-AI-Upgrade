## Idea

Click ungli ke neeche ke **sabse chhote** element par padta hai. Yahan wo gaane ka naam, film ya badge ka koi hissa hota hai, button shayad hi kabhi. Phir event parents se hote hue upar jaata hai, isliye button par laga aapka listener use sun leta hai. Yaani event do elements ko jaanta hai:

- `event.target` wo hai jahan click pada.
- `event.currentTarget` wo element hai jiska listener abhi chal raha hai.

Data button par hai, isliye aapko doosra wala chahiye.

## Kadam-kadam

**1. Har button par ek listener.**

```js
songs.forEach((button) => {
  button.addEventListener("click", (event) => choose(event.currentTarget));
});
```

`choose(button)` bhi yahi kaam karta: loop ke andar `button` wahi element hai.

**2. Baatein padho.** HTML ka `data-song` script me `dataset.song` hai:

```js
const { song, film, next } = chosen.dataset;
```

**3. Ek par nishaan, baaki se hatao.** Saare chhe buttons par jao aur har ek ko chune hue se milao. Tulna `true` ya `false` deti hai, aur `String` use wo text bana deta hai jo attribute ko chahiye:

```js
songs.forEach((button) => button.setAttribute("aria-pressed", String(button === chosen)));
```

Usi gaane par doosra click wahi nateeja deta hai, isliye us niyam ke liye alag code nahi chahiye.

## Aam galtiyan

- **`event.target` padhna.** Naam wale element par `data-song` hai hi nahi, isliye line kehti hai `Now singing: undefined (undefined)`. `Enter` se kaam chal jaata hai, kyunki tab target khud button hota hai. Isiliye ye bug itna achha chhupta hai.
- **`parentElement` se ek kadam upar.** Naam aur film ke liye sahi hai. Badge me click akshar par padta hai, aur ek kadam upar sirf `svg` milta hai.
- **Purana nishaan bhoolna.** Teen gaanon ke baad teen buttons par nishaan hota hai.
- **Nishaan ko on aur off karna.** Tab chune hue gaane par doosra click uska nishaan hata deta hai, jabki line abhi bhi usi ka naam leti hai.

## Poora solution

[[code-tabs]]
