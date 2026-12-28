import { useRef, useState, type KeyboardEvent } from "react";
import { flushSync } from "react-dom";
import { addDays, dayNumber, firstOfMonth, fromTo, fullName, mondayOf, monthName, rupees, shortName, weeksOf, type Day } from "./dates";
import { booked, price, today } from "./homestay";

interface Stay {
  arrival: Day;
  /** null: still to be chosen */
  departure: Day | null;
}

/** The nights from the arrival up to the departure, without the night of the departure day. */
function nightsOf(arrival: Day, departure: Day): Day[] {
  const nights: Day[] = [];
  for (let day = arrival; day < departure; day = addDays(day, 1)) nights.push(day);
  return nights;
}

const isFree = (night: Day) => night >= today && !booked.includes(night);

function inWords(stay: Stay | null): string {
  if (stay === null) return "Choose the day you arrive";
  if (stay.departure === null) return `From ${shortName(stay.arrival)}: choose the day you leave`;
  const count = nightsOf(stay.arrival, stay.departure).length;
  return `${fromTo(stay.arrival, stay.departure)}: ${count} ${count === 1 ? "night" : "nights"}, ${rupees(count * price)}`;
}

export default function StayPicker() {
  // The month on the page is always the month of the current day.
  const [current, setCurrent] = useState(today);
  const [stay, setStay] = useState<Stay | null>(null);
  const [preview, setPreview] = useState<Day | null>(null);
  const grid = useRef<HTMLTableElement>(null);

  // Everything below follows from these two. `from`: an arrival that still waits for its departure.
  const from = stay?.departure === null ? stay.arrival : null;
  const canChoose = (day: Day) => (from !== null && day > from ? nightsOf(from, day).every(isFree) : isFree(day));
  const end = stay?.departure ?? preview;

  function partOf(day: Day) {
    if (stay === null) return undefined;
    if (day === stay.arrival) return "arrival";
    if (day === end) return "departure";
    return end && day > stay.arrival && day < end ? "between" : undefined;
  }

  function goTo(day: Day) {
    // React draws the new month at once, so the day is there to take the focus.
    flushSync(() => {
      setCurrent(day);
      setPreview(from !== null && day > from && canChoose(day) ? day : null);
    });
    grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
  }

  function choose(day: Day) {
    if (!canChoose(day)) return;
    setStay(from !== null && day > from ? { arrival: from, departure: day } : { arrival: day, departure: null });
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") goTo(addDays(current, -1));
    else if (event.key === "ArrowRight") goTo(addDays(current, 1));
    else if (event.key === "ArrowUp") goTo(addDays(current, -7));
    else if (event.key === "ArrowDown") goTo(addDays(current, 7));
    else if (event.key === "Home") goTo(mondayOf(current));
    else if (event.key === "End") goTo(addDays(mondayOf(current), 6));
    else if (event.key === "Enter" || event.key === " ") choose(current);
    else if (event.key === "Escape" && from !== null) setStay(null);
    else return;
    event.preventDefault();
  }

  return (
    <section className="picker" aria-labelledby="month">
      <div className="bar">
        <button type="button" aria-label="Previous month" onClick={() => setCurrent(firstOfMonth(current, -1))}>‹</button>
        <h2 id="month">{monthName(current)}</h2>
        <button type="button" aria-label="Next month" onClick={() => setCurrent(firstOfMonth(current, 1))}>›</button>
      </div>
      <table role="grid" aria-labelledby="month" aria-multiselectable="true" ref={grid} onKeyDown={onKeyDown}>
        <thead>
          <tr>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((name) => <th key={name} scope="col">{name}</th>)}
          </tr>
        </thead>
        <tbody>
          {weeksOf(current).map((week, row) => (
            <tr key={row}>
              {week.map((day, column) =>
                day === null ? <td key={column} /> : (
                  <td
                    key={column}
                    role="gridcell"
                    aria-label={fullName(day)}
                    aria-current={day === today ? "date" : undefined}
                    aria-disabled={!canChoose(day)}
                    aria-selected={day === stay?.arrival || day === stay?.departure}
                    data-stay={partOf(day)}
                    tabIndex={day === current ? 0 : -1}
                    className={booked.includes(day) ? "booked" : undefined}
                    onClick={() => {
                      goTo(day);
                      choose(day);
                    }}
                  >
                    {dayNumber(day)}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <p id="stay" role="status">{inWords(stay)}</p>
    </section>
  );
}
