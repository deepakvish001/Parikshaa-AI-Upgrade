export default function Loading() {
  return (
    <main>
      <h1>Treks</h1>
      <p className="soft" role="status">
        Loading treks…
      </p>
      <ul className="board" aria-hidden="true">
        {[1, 2, 3, 4].map((row) => (
          <li className="trek" key={row}>
            <span className="bar" />
          </li>
        ))}
      </ul>
    </main>
  );
}
