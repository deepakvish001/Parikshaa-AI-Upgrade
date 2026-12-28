## The idea

The city lies deep: student, guardian, address, city. `{ ...draft }` makes a new outer object, but what lies inside is not copied. The guardian in the new draft is still the very object that the saved record holds. So copy every object on the way to the field that changes. All the rest may be shared, because nobody writes into it.

## Step by step

**1. Two records in state.**

```jsx
const [saved, setSaved] = useState(student);
const [draft, setDraft] = useState(student);
```

Both start with the same object. That is safe as long as each change makes new ones.

**2. One small function for each level.**

```jsx
const change = (part) => setDraft({ ...draft, ...part });
const changeGuardian = (part) => change({ guardian: { ...draft.guardian, ...part } });
const changeAddress = (part) => changeGuardian({ address: { ...draft.guardian.address, ...part } });
```

Read the last one from the inside. It makes a new address with one part changed. `changeGuardian` puts that into a new guardian, and `change` puts the guardian into a new draft. These are three copies for one city.

**3. Each field uses the function of its level.** The room uses `change`, the phone `changeGuardian`, the city `changeAddress`.

**4. Save and Put back hand over a record.** `setSaved(draft)` and `setDraft(saved)` are enough, with no copy. After that both names mean one object again, just as at the start. The next key makes a new draft and leaves the saved one alone.

## Common mistakes

- **Copying only the outside.** With `next = { ...draft }` and then a write into `next.guardian.address`, the draft looks right. But the card beside it changes with each key.
- **A deep copy at the start only.** It helps until the first Save. From then on both are one object, and typing changes the card.
- **Taking the other fields from `student`.** The new PIN code then brings the old city back.
- **Put back to `student`.** That is the first record, not the last one saved.

## The whole solution

[[code-tabs]]
