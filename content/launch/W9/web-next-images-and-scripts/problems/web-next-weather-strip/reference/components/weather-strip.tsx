"use client";

import Script from "next/script";
import { useRef } from "react";

export function WeatherStrip({ ward }: { ward: string }) {
  const box = useRef<HTMLParagraphElement>(null);
  return (
    <>
      <p className="weather" ref={box}>
        The weather is coming
      </p>
      <Script
        src="/partner/weather"
        onReady={() => {
          if (box.current) window.skynote?.draw(box.current, ward);
        }}
      />
    </>
  );
}
