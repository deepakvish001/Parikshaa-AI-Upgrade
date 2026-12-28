export default function WeatherError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main>
      <h1>The line to the post is down</h1>
      <button type="button" onClick={() => retry()}>
        Try again
      </button>
    </main>
  );
}
