export const metadata = { title: "An evening at the winter mela" };

export default function Page() {
  return (
    <main>
      <h1>An evening at the winter mela</h1>
      <p className="soft">Station Road, first Saturday of the mela</p>
      <div className="story">
        <figure>
          <figcaption>The wheel ran until eleven. A ride costs ₹40 this year.</figcaption>
        </figure>
        <figure>
          <figcaption>Jalebis, hot from the pan. The stall sold sixty kilos on the first night.</figcaption>
        </figure>
        <figure>
          <figcaption>A water pot takes the potter from Mill Colony eleven minutes.</figcaption>
        </figure>
        <figure>
          <figcaption>The kabaddi final went to Old Bazaar, by two points.</figcaption>
        </figure>
      </div>
    </main>
  );
}
