"use client";

import { useState } from "react";
import { setText } from "@/lib/set-text";

interface Props {
  stories: { id: number; title: string; ward: string; time: string; text: string; credit?: string }[];
  wards: string[];
}

export function StoryBrowser({ stories, wards }: Props) {
  const [ward, setWard] = useState("");
  const [large, setLarge] = useState(false);
  const shown = stories.filter((story) => ward === "" || story.ward === ward);
  return (
    <>
      <div className="controls">
        <label>
          Ward
          <select value={ward} onChange={(event) => setWard(event.target.value)}>
            <option value="">All wards</option>
            {wards.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <div className="sizes" role="group" aria-label="Text size">
          <button type="button" aria-pressed={!large} onClick={() => setLarge(false)}>
            Normal text
          </button>
          <button type="button" aria-pressed={large} onClick={() => setLarge(true)}>
            Large text
          </button>
        </div>
      </div>
      <p className="count">{shown.length === 0 ? `No stories from ${ward} today` : shown.length === 1 ? "1 story" : `${shown.length} stories`}</p>
      <div className={large ? "stories large" : "stories"}>
        {shown.map((story) => (
          <article key={story.id}>
            <h2>{story.title}</h2>
            <p className="soft">{`${story.ward}, ${story.time}`}</p>
            {setText(story.text)}
            {story.credit && <p className="tip">{`Tip: ${story.credit}`}</p>}
          </article>
        ))}
      </div>
    </>
  );
}
