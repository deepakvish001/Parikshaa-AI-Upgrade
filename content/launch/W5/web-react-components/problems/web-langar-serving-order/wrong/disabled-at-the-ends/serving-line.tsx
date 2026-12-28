import { useState } from "react";
import { dishes } from "./dishes";
import type { Dish } from "./dishes";

export default function ServingLine() {
  const [line, setLine] = useState(dishes);
  // The count makes two messages with the same words two different messages.
  const [message, setMessage] = useState({ count: 0, text: "" });

  function move(dish: Dish, to: number) {
    const last = line.length - 1;
    const place = Math.min(Math.max(to, 0), last);
    let text = `${dish.name} is now ${place + 1} of ${line.length}`;
    if (place === line.indexOf(dish)) {
      text = `${dish.name} is already ${place === 0 ? "first" : "last"}`;
    } else {
      const others = line.filter((one) => one !== dish);
      setLine([...others.slice(0, place), dish, ...others.slice(place)]);
    }
    setMessage({ count: message.count + 1, text });
  }

  return (
    <div className="serving">
      <ol id="line">
        {line.map((dish, i) => {
          const places: Record<string, number | undefined> = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: line.length - 1 };
          return (
            <li
              key={dish.id}
              className="dish"
              onKeyDown={(event) => {
                const to = places[event.key];
                if (to === undefined) return;
                event.preventDefault(); // The page would scroll.
                move(dish, to);
              }}
            >
              <span className="dish-name">{dish.name}</span>
              <button type="button" aria-label={`Earlier: ${dish.name}`} disabled={i === 0} onClick={() => move(dish, i - 1)}>Earlier</button>
              <button type="button" aria-label={`Later: ${dish.name}`} disabled={i === line.length - 1} onClick={() => move(dish, i + 1)}>Later</button>
            </li>
          );
        })}
      </ol>
      <p role="status">
        <span key={message.count}>{message.text}</span>
      </p>
    </div>
  );
}
