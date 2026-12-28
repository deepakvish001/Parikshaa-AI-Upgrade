The hill bus passes three villages, and the stone at each one tells you where you are. Today all three stones say the same, because one village is typed in by hand. **Change the component `VillageSign` in `village-sign.jsx` so that every stone shows its own village.** The file that uses it, `hill-road.jsx`, is given. It holds lines like this one:

```jsx
<VillageSign name="Kothgaon" height={1240} distance={8} />
```

Here `name`, `height` and `distance` are **props**. They reach your function together, as one object. Write `function VillageSign(props)`, and then `{props.name}` puts the name on the page.

Keep the four tags with their classes, and show in them:

- `name`: the name of the village
- `distance`: the kilometres, like `8 km`
- `height`: the metres, like `1240 m`
- `feet`: the same height in feet, like `4067 ft`. One metre is 3.28 feet. Round the answer to the nearest whole number with `Math.round`.

The button **Other road** brings three other villages. It is given and works; you need not read how.

**Example.** The second stone gets `name="Baanjdhar"`, `height={1565}` and `distance={14}`. It must show `Baanjdhar`, `14 km`, `1565 m` and `5133 ft`.
