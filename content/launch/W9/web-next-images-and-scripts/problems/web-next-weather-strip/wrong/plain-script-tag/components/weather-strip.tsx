"use client";

import { useEffect, useRef } from "react";

export function WeatherStrip({ ward }: { ward: string }) {
  const box = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (box.current) window.skynote?.draw(box.current, ward);
  }, [ward]);
  return (
    <>
      <p className="weather" ref={box}>
        The weather is coming
      </p>
      <script src="/partner/weather" />
    </>
  );
}
