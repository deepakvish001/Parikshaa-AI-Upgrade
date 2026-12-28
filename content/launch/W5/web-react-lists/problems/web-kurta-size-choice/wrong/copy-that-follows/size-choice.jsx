import { useEffect, useState } from "react";

export default function SizeChoice({ label, sizes, value, defaultValue, onChange }) {
  const [chosen, setChosen] = useState(value ?? defaultValue);

  useEffect(() => {
    if (value !== undefined) setChosen(value);
  }, [value]);

  function choose(size) {
    setChosen(size);
    onChange(size);
  }

  return (
    <fieldset>
      <legend>{label}</legend>
      <div className="sizes">
        {sizes.map((size) => (
          <button key={size} type="button" aria-pressed={size === chosen} onClick={() => choose(size)}>
            {size}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
