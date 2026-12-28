"use client";

import { useEffect, useState } from "react";
import { drawThread } from "@/lib/draw";
import type { Show } from "@/lib/shows";

function showTime(startsAt: string): string {
  return new Date(startsAt).toLocaleString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
}

type LuckyTicketProps = { shows: Show[] };

export function LuckyTicket({ shows }: LuckyTicketProps) {
  const [thread, setThread] = useState("");
  const [draws, setDraws] = useState(1);

  useEffect(() => {
    setThread(drawThread());
  }, []);

  function drawAgain() {
    setThread(drawThread());
    setDraws(draws + 1);
  }

  return (
    <div className="ticket">
      <div className="ticket-top">
        <h2>Your thread</h2>
        <strong className="thread">{thread}</strong>
        <div className="draw-row">
          <button type="button" className="draw-button" onClick={drawAgain}>
            Draw again
          </button>
          <span className="soft">{`Draws: ${draws}`}</span>
        </div>
      </div>
      <div className="ticket-shows">
        <h2>At the big loom</h2>
        <ul className="shows">
          {shows.map((show) => (
            <li key={show.name}>
              <span className="show-name">{show.name}</span> <span>{showTime(show.startsAt)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
