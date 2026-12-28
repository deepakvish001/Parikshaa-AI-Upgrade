"use client";

export default function WeatherError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main>
      <h1>The line to the post is down</h1>
      <p>The rest of the site works. We are looking for the broken place.</p>
      <button type="button" onClick={() => retry()}>
        Try again
      </button>
    </main>
  );
}
