import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import ActionMenu from "./action-menu";
import type { MenuItem } from "./menu-types";

interface Pump {
  id: string;
  name: string;
  running: boolean;
  daily: boolean;
}

const start: readonly Pump[] = [
  { id: "well", name: "North well", running: true, daily: false },
  { id: "canal", name: "Canal side", running: false, daily: true },
  { id: "orchard", name: "Mango orchard", running: false, daily: false },
];

export default function PumpPage() {
  const [pumps, setPumps] = useState(start);
  const [note, setNote] = useState("Choose what a pump should do");
  const list = useRef<HTMLUListElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  function change(id: string, news: Partial<Pump>, text: string) {
    setPumps((all) => all.map((pump) => (pump.id === id ? { ...pump, ...news } : pump)));
    setNote(text);
  }

  function remove({ id, name }: Pump) {
    const place = pumps.findIndex((pump) => pump.id === id);
    const left = pumps.filter((pump) => pump.id !== id);
    flushSync(() => {
      setPumps(left);
      setNote(`${name} is removed`);
    });
    // The next pump has moved to this place. After the last pump, take the one before.
    const row = list.current?.children[Math.min(place, left.length - 1)];
    (row?.querySelector("button") ?? title.current)?.focus();
  }

  const itemsFor = (pump: Pump): MenuItem[] => [
    {
      kind: "action",
      label: pump.running ? "Stop" : "Start",
      onSelect: () => change(pump.id, { running: !pump.running }, `${pump.name} is ${pump.running ? "stopped" : "running"}`),
    },
    {
      kind: "check",
      label: "Run every day",
      checked: pump.daily,
      onChange: (daily) => change(pump.id, { daily }, `${pump.name}: every day is ${daily ? "on" : "off"}`),
    },
    { kind: "action", label: "Clean the filter", disabled: pump.running, onSelect: () => setNote(`${pump.name}: filter is clean`) },
    { kind: "action", label: "Remove pump", onSelect: () => remove(pump) },
  ];

  return (
    <>
      <h1>Village pumps</h1>
      <p className="intro">The water of the farmers' cooperative. A filter can be cleaned only while its pump is stopped.</p>
      <p className="note" id="note" role="status">{note}</p>
      <h2 ref={title} tabIndex={-1}>{pumps.length === 0 ? "No pumps left" : "All pumps"}</h2>
      <ul className="pumps" ref={list}>
        {pumps.map((pump) => (
          <li key={pump.id} className={pump.running ? "pump running" : "pump"}>
            <div>
              <h3>{pump.name}</h3>
              <p className="state">
                <span className="on">{pump.running ? "Running" : "Stopped"}</span>
                {pump.daily && <span className="daily">Every day</span>}
              </p>
            </div>
            <ActionMenu label={`Actions for ${pump.name}`} items={itemsFor(pump)} />
          </li>
        ))}
      </ul>
    </>
  );
}
