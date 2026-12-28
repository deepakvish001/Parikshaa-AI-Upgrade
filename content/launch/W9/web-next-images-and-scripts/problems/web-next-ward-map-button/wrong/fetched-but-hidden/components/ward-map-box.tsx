"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const WardMap = dynamic(() => import("./ward-map").then((module) => module.WardMap), {
  ssr: false,
  loading: () => <p className="map-place">The map is coming</p>,
});

export function WardMapBox({ openAtFirst }: { openAtFirst: boolean }) {
  const [open, setOpen] = useState(openAtFirst);
  return (
    <>
      <button type="button" className="quiet" onClick={() => setOpen(!open)}>
        {open ? "Hide the map" : "Show the map"}
      </button>
      <div hidden={!open}>
        <WardMap />
      </div>
    </>
  );
}
