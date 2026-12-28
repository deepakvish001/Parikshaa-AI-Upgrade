## The idea

The second select depends on the first, and the line depends on both. So there are two jobs: `fillVillages` builds the second list when the district changes, and `showAddress` writes the line when either of them changes.

## Step by step

**1. Know what a select gives you.** `district.value` is the `value` of the chosen option, not the words people see. For `Choose a district` the HTML says `value=""`, so an empty text means "nothing chosen yet".

```js
const placesNow = () => PLACES[district.value] ?? [];
```

`PLACES[""]` does not exist, and `??` then gives an empty list. The case "no district" needs no code of its own any more.

**2. Build the options.** An option is an element like any other: create it, give it a `value` and a text. Then change the whole content at once:

```js
village.replaceChildren(firstOption, ...options);
village.value = "";
```

`replaceChildren` takes out all that was there. Setting `value` to `""` chooses `Choose a village` again.

**3. Lock or unlock.** `village.disabled = options.length === 0` is right both ways, because it is set every time.

**4. Write the line.** `showAddress` looks for the place in the list by its **name**. If nothing is found, it writes the asking line. `fillVillages` calls it at the end, because no `change` event comes from `#village` when a script changes it.

## Common mistakes

- **Only adding options.** With `append` alone, the places of Nashik stand under those of Satara.
- **The old address stays.** The list is new, but the envelope still says `Dhom, Satara 412803`. Someone will post it like that.
- **Looking up by pin code.** Panchgani and Bhilar share `412805`. A search by pin always finds the first one, so nobody can write to Bhilar. Use something that is different for each entry.
- **Only unlocking.** After going back to `Choose a district`, an empty select stays open.

## The whole solution

[[code-tabs]]
