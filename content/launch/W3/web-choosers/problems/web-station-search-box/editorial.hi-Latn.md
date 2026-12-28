## Idea

Focus field se kabhi nahi jaata, warna typing ruk jayegi. Isliye page ko list ke andar ek doosra ishaara chahiye: **active option**. Script me wo bas ek number hai. Rang, `aria-selected` aur `aria-activedescendant` usi number ko dikhane ke teen tareeke hain. Keys use badalti hain, mouse use badalta hai, aur koi aur uski copy nahi rakhta.

## Kadam-kadam

**1. Ek function active option set karta hai.**

```js
function setActive(at) {
  active = at;
  [...list.children].forEach((row, i) => row.setAttribute("aria-selected", String(i === at)));
  if (at === -1) field.removeAttribute("aria-activedescendant");
  else field.setAttribute("aria-activedescendant", list.children[at].id);
}
```

`aria-activedescendant` screen reader ko batata hai: focus field me hai, par abhi ye row padho. Isiliye har option ko id chahiye.

**2. Ek function list dikhata hai.** `show(stops)` rows banata hai, `hidden` aur `aria-expanded` set karta hai, aur bina active option ke shuru hota hai. Band karna matlab `show([])`. Dono states kabhi alag baat nahi keh sakte.

**3. Arrows se gol ghoomo.** Aakhri row se Down `%` ki wajah se 0 deta hai. Koi active na ho to `active` -1 hai: Down apne aap 0 par le jaata hai, aur Up ke liye hum 0 se shuru karte hain, taaki ek step peeche aakhri row ho.

**4. Pointer bhi wahi number use kare.** `mousemove` pointer ke neeche wali row ke saath `setActive` bulata hai. Agla `ArrowDown` wahin se aage jaata hai. Sirf `:hover` ka rang page ko do active rows de dega.

**5. Click ke dauraan focus pakde rakho.** Mouse dabte hi focus field se nikal jaata hai. `blur` list band kar deta hai, aur click khaali jagah par girta hai:

```js
list.addEventListener("mousedown", (event) => event.preventDefault());
```

**6. Chunaav tab tak hai jab tak text na badle.** `choose` field ko script se likhta hai, aur usse `input` event nahi aata. Isliye har `input` event insaan ka badlaav hai, aur wo ticket wapas le leta hai.

## Aam galtiyan

- **"No stop found" list ki ek row ban jaana.** Tab wo option hai, aur Enter uska ticket kaat deta hai. List ke baare me text list ke bagal me rehta hai.
- **Purana ticket reh jaana.** Field me "Rampur Kal" likha hai aur board ab bhi Rampur Kalan ka ticket bech raha hai.
- **Pointer ke liye `mouseenter`.** Wo tab bhi aata hai jab list ruke hue mouse ke neeche khulti hai, aur aisi row active ho jaati hai jis par kisi ne ishaara nahi kiya. `mousemove` ko asli movement chahiye.
- **Escape turant khaali kar de.** Tab ek key saari typing phenk deti hai, jabki raaste me sirf list thi.

## Poora solution

[[code-tabs]]
