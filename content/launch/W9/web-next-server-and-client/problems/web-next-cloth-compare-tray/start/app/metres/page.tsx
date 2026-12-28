const needs = [
  { piece: "Kurta", metres: "2.5 metres" },
  { piece: "Dupatta", metres: "2.25 metres" },
  { piece: "Shirt", metres: "2 metres" },
  { piece: "Two cushion covers", metres: "1 metre" },
];

export default function MetresPage() {
  return (
    <main>
      <h1>How many metres?</h1>
      <table className="metres">
        <thead>
          <tr>
            <th scope="col">Piece</th>
            <th scope="col">Cloth you need</th>
          </tr>
        </thead>
        <tbody>
          {needs.map((need) => (
            <tr key={need.piece}>
              <td>{need.piece}</td>
              <td>{need.metres}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
