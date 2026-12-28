export default function Booth({ name }) {
  // The frame and the name are here. What the page puts in the booth is not.
  return (
    <section className="booth">
      <h2>
        <button type="button" className="booth-name" aria-expanded="true">{name}</button>
      </h2>
      <div className="booth-body"></div>
    </section>
  );
}
