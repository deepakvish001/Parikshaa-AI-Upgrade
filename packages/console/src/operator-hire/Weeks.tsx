import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { ConsoleClient } from "../api.ts";
import { operatorHire, type HireWeek } from "./api.ts";
import { Box, Head, Loaded } from "./kit.tsx";

/** Hiring over every company, twelve weeks: counts alone. */

type What = Exclude<keyof HireWeek, "week">;
const WHAT: readonly (readonly [What, string])[] = [
  ["applications", "Applications"],
  ["tests", "Tests"],
  ["offers", "Offers"],
  ["hires", "Hires"],
  ["jobs", "New jobs"],
  ["companies", "New companies"],
  ["candidates", "New candidates"],
];
/** A Monday, as it is written in India already: no time zone moves it. */
const monday = (week: string) => new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", day: "numeric", month: "short" }).format(new Date(`${week}T00:00:00Z`));

export function Weeks({ client }: { client: ConsoleClient }) {
  const weeks = useQuery({ queryKey: ["oh", "weeks"], queryFn: operatorHire(client).weeks, retry: false });
  const [what, setWhat] = useState<What>("applications");
  return (
    <>
      <Head title="Week by week" sub="Every company together. A week starts on Monday, in India. The last one is still running." />
      <Loaded query={weeks} label="Loading the figures…">
        {(all) => {
          const most = Math.max(1, ...all.map((w) => w[what]));
          return (
            <>
              <Box
                title={WHAT.find(([id]) => id === what)![1]}
                right={
                  <label className="oh-pick">
                    Show
                    <select value={what} onChange={(e) => setWhat(e.target.value as What)}>
                      {WHAT.map(([id, label]) => (
                        <option key={id} value={id}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </label>
                }
              >
                {/* The table below says the same in words. */}
                <ol className="oh-fun" aria-hidden="true">
                  {all.map((w) => (
                    <li key={w.week}>
                      <div>
                        <b>{w[what]}</b>
                        <i style={{ height: `${Math.max(2, (82 * w[what]) / most)}%` }} />
                      </div>
                      <span>{monday(w.week)}</span>
                    </li>
                  ))}
                </ol>
              </Box>
              <section className="oh-box oh-tw" tabIndex={0} aria-label="All figures, week by week">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Week of</th>
                      {WHAT.map(([id, label]) => (
                        <th key={id} scope="col" className="oh-rt">
                          {label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[...all].reverse().map((w) => (
                      <tr key={w.week}>
                        <th scope="row">{monday(w.week)}</th>
                        {WHAT.map(([id]) => (
                          <td key={id} className="oh-rt">
                            {w[id].toLocaleString("en-IN")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            </>
          );
        }}
      </Loaded>
    </>
  );
}
