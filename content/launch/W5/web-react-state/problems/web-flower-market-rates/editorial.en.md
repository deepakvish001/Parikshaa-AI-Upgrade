## The idea

The list already says what each flower costs. If the state holds a rate too, the same fact stands in two places, and only one of them gets the news. So the state holds just what the list cannot know: which flower the buyer picked. Its `id` is enough for that.

## Step by step

**1. Remember the id.**

```jsx
const [pickedId, setPickedId] = useState(null);
```

`null` means that nothing is picked yet.

**2. Look the flower up each time.**

```jsx
const picked = flowers.find((flower) => flower.id === pickedId);
```

New rates come as new props. The component runs again, this line runs again, and `picked` is the flower of now.

**3. Think of the flower that is not there.** `find` gives `undefined` when no flower fits. That happens before the first pick and also when the flower is sold out. One question covers both:

```jsx
{picked ? `${picked.name}: ₹${picked.rate} a kilo` : "Pick a flower"}
```

The id stays in the state. So when the flower comes back, the panel shows it again with no extra code.

## Common mistakes

- **The whole flower in state.** `setPicked(flower)` looks shorter, but it keeps the object of that moment. After Next rates the panel still says ₹120.
- **The place in place of the id.** At 2 pm Lotus comes in first, and all other places mean another flower.
- **Asking `pickedId` if there is a flower.** The id is still there when the flower is gone. Then `picked.name` breaks the page.
- **Comparing the objects.** The new list holds new objects. `flower === chosen` is never true again, so no button is pressed.

## The whole solution

[[code-tabs]]
