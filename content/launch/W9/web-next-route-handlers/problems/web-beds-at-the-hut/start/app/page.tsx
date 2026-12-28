export default function Page() {
  return (
    <main>
      <h1>For makers of apps</h1>
      <p>Ask how many beds a hut has left tonight:</p>
      <ul>
        <li>
          <a href="/api/huts/deodar/beds">/api/huts/deodar/beds</a>
        </li>
        <li>
          <a href="/api/huts/lake/beds?people=4">/api/huts/lake/beds?people=4</a>
        </li>
      </ul>
    </main>
  );
}
