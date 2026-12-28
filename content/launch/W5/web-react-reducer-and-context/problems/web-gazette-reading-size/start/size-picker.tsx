import { useState } from "react";
import { sizes, startSettings } from "./settings";

/** `place` tells the pickers of the page apart. */
export default function SizePicker({ place }: { place: string }) {
  // Nobody but this picker knows what was chosen.
  const [settings, setSettings] = useState(startSettings);

  return (
    <fieldset className="picker">
      <legend>Reading size</legend>
      {sizes.map((name) => (
        <label key={name}>
          <input type="radio" name={`size-${place}`} checked={settings.size === name} onChange={() => setSettings({ ...settings, size: name })} />
          {name[0].toUpperCase() + name.slice(1)}
        </label>
      ))}
      <label className="open">
        <input type="checkbox" checked={settings.openLines} onChange={(event) => setSettings({ ...settings, openLines: event.target.checked })} />
        Open lines
      </label>
    </fieldset>
  );
}
