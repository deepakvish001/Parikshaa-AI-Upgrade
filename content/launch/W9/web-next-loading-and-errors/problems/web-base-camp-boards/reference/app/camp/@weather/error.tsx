"use client";

export default function WeatherError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <section className="card">
      <h2>Weather</h2>
      <p>The instruments do not answer</p>
      <button type="button" onClick={() => retry()}>
        Try again
      </button>
    </section>
  );
}
