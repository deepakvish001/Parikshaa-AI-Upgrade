import { useContext, useState } from "react";
import { ReadingContext } from "./reading";
import { sizes } from "./settings";

/** `place` tells the pickers of the page apart. */
export default function SizePicker({ place }: { place: string }) {
  const { settings, change } = useContext(ReadingContext);
  const [size, setSize] = useState(settings.size);

  return (
    <fieldset className="picker">
      <legend>Reading size</legend>
      {sizes.map((name) => (
        <label key={name}>
          <input type="radio" name={`size-${place}`} checked={size === name} onChange={() => { setSize(name); change({ size: name }); }} />
          {name[0].toUpperCase() + name.slice(1)}
        </label>
      ))}
      <label className="open">
        <input type="checkbox" checked={settings.openLines} onChange={(event) => change({ openLines: event.target.checked })} />
        Open lines
      </label>
    </fieldset>
  );
}
