"use client";

import { useEffect, useState } from "react";
import { setText } from "@/lib/set-text";
import type { Story } from "@/lib/stories";

const wards = ["Ghat", "Station Road", "Mill Colony", "Old Bazaar", "Tekdi"];

export default function Page() {
  const [stories, setStories] = useState<Story[] | null>(null);
  const [ward, setWard] = useState("");
  const [large, setLarge] = useState(false);

  useEffect(() => {
    fetch("/api/front")
      .then((answer) => answer.json())
      .then((front) => setStories(front.stories));
  }, []);

  if (stories === null) return <main>Loading the front page…</main>;

  const shown = stories.filter((story) => ward === "" || story.ward === ward);
  return (
    <main>
      <h1>This morning in Nadipur</h1>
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
            {story.tip && <p className="tip">{`Tip: ${story.tip.credit}`}</p>}
          </article>
        ))}
      </div>
    </main>
  );
}
