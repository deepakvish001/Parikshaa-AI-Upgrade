"use client";

import { Fragment, useState, type ReactNode } from "react";

interface Props {
  stories: { id: number; ward: string; article: ReactNode }[];
  wards: string[];
  ward: string;
}

export function StoryBrowser({ stories, wards, ward }: Props) {
  const [large, setLarge] = useState(false);
  const shown = stories;
  return (
    <>
      <div className="controls">
        <label>
          Ward
          <select value={ward} onChange={(event) => location.assign(`/?ward=${encodeURIComponent(event.target.value)}`)}>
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
        {shown.map(({ id, article }) => (
          <Fragment key={id}>{article}</Fragment>
        ))}
      </div>
    </>
  );
}
