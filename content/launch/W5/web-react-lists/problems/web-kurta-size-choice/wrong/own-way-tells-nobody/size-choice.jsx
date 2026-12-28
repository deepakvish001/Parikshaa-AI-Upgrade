import { useState } from "react";

export default function SizeChoice({ label, sizes, value, defaultValue, onChange }) {
  const [own, setOwn] = useState(defaultValue);
  const pageDecides = value !== undefined;
  const chosen = pageDecides ? value : own;

  function choose(size) {
    if (pageDecides) onChange(size);
    else setOwn(size);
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
