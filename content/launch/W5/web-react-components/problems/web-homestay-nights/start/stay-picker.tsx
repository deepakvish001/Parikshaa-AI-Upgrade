import { dayNumber, fullName, monthName, weeksOf } from "./dates";
import { booked, today } from "./homestay";

export default function StayPicker() {
  // The month of today is drawn. The choice, the keys and the month buttons are still missing.
  return (
    <section className="picker" aria-labelledby="month">
      <div className="bar">
        <button type="button" aria-label="Previous month">‹</button>
        <h2 id="month">{monthName(today)}</h2>
        <button type="button" aria-label="Next month">›</button>
      </div>
      <table role="grid" aria-labelledby="month" aria-multiselectable="true">
        <thead>
          <tr>
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((name) => <th key={name} scope="col">{name}</th>)}
          </tr>
        </thead>
        <tbody>
          {weeksOf(today).map((week, row) => (
            <tr key={row}>
              {week.map((day, column) =>
                day === null ? <td key={column} /> : (
                  <td
                    key={column}
                    role="gridcell"
                    aria-label={fullName(day)}
                    aria-current={day === today ? "date" : undefined}
                    className={booked.includes(day) ? "booked" : undefined}
                  >
                    {dayNumber(day)}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <p id="stay" role="status">Choose the day you arrive</p>
    </section>
  );
}
