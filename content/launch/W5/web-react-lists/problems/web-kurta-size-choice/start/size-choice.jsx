import { useState } from "react";

export default function SizeChoice({ label, sizes, value, defaultValue, onChange }) {
  // The part keeps the chosen size itself, whoever uses it.
  const [chosen, setChosen] = useState(value ?? defaultValue);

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
