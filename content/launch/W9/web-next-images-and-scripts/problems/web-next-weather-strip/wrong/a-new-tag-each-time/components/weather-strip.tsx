"use client";

import { useEffect, useRef } from "react";

export function WeatherStrip({ ward }: { ward: string }) {
  const box = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/partner/weather";
    script.onload = () => {
      if (box.current) window.skynote?.draw(box.current, ward);
    };
    document.body.append(script);
    return () => script.remove();
  }, [ward]);
  return (
    <p className="weather" ref={box}>
      The weather is coming
    </p>
  );
}
