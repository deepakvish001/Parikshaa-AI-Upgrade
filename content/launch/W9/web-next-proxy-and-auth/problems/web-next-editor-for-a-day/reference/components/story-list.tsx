"use client";

import { useActionState } from "react";
import { publishFromDesk } from "@/app/actions";
import type { Story } from "@/lib/story-store";

export function StoryList({ stories, mayPublish }: { stories: Story[]; mayPublish: boolean }) {
  const [message, publish, pending] = useActionState(publishFromDesk, "");
  return (
    <>
      {message && <p role="alert">{message}</p>}
      <ul className="cards">
        {stories.map((story) => (
          <li className="card" key={story.id}>
            <p className="ward">{story.ward}</p>
            <h3>{story.title}</h3>
            <p>{`By ${story.by}`}</p>
            {mayPublish && (
              <form action={publish}>
                <button name="id" value={story.id} disabled={pending} aria-label={`Publish ${story.title}`}>
                  Publish
                </button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
