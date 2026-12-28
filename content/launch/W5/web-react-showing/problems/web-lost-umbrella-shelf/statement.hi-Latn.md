Baarish me Nashik bus depot par bahut saare chhaate chhoot jaate hain. Wo ek almaari me tab tak latakte hain jab tak unke maalik na aayein, aur jinhe koi nahi maangta wo charity me jaate hain. **`umbrella-shelf.jsx` me component `UmbrellaShelf` ko poora karo, taaki shelf paanchon din sahi ho.** Page, `lost-property.jsx`, diya hua hai: uske buttons din chunte hain.

Shelf ko do props milte hain: `umbrellas`, ek list, aur `toCharity`, ek number, 0 ya zyada. Class `shelf` wale box me upar se neeche ye hota hai:

- **List me chhaate hain:** class `count` wala element jo `3 umbrellas waiting` kahe, ya ek hi ho to `1 umbrella waiting`. Uske neeche `<UmbrellaList umbrellas={umbrellas} />`, jo diya hua hai aur unhe banata hai.
- **List khaali hai:** dono ki jagah class `none` aur text `No umbrellas today` wala ek element.
- **Charity ke liye, har tarah ke din:** `toCharity` 0 se upar ho to class `charity` wala element aur `For charity this week: 2` jaisa text. Wo 0 ho to ye line hoti hi nahi, aur uski jagah kuch nahi hota.

Box `shelf` me aur kuch nahi likha hota.

**Example.** Tuesday ko list me ek chhaata hai aur `toCharity` 1 hai. Shelf `1 umbrella waiting`, hara chhaata, aur `For charity this week: 1` dikhati hai.
