export default function Plaque({ id, name, year, text }) {
  return (
    <article className="plaque" id={id}>
      <h3>{name}</h3>
      <p className="year">{year}</p>
      {/* With the class "held" the text gets three lines and no more. */}
      <p className="plaque-text held">{text}</p>
    </article>
  );
}
