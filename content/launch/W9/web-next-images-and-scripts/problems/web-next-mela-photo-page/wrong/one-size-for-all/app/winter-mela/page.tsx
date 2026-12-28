import Image from "next/image";
import evening from "./evening.svg";
import kabaddi from "./kabaddi.svg";
import potter from "./potter.svg";
import sweets from "./sweets.svg";

export const metadata = { title: "An evening at the winter mela" };

export default function Page() {
  return (
    <main>
      <h1>An evening at the winter mela</h1>
      <p className="soft">Station Road, first Saturday of the mela</p>
      <div className="story">
        <figure>
          <Image src={evening} width={1200} height={800} alt="A big wheel and three stalls under a string of flags" loading="eager" fetchPriority="high" />
          <figcaption>The wheel ran until eleven. A ride costs ₹40 this year.</figcaption>
        </figure>
        <figure>
          <Image src={sweets} width={1200} height={800} alt="A cook at a wide pan beside a heap of jalebis" />
          <figcaption>Jalebis, hot from the pan. The stall sold sixty kilos on the first night.</figcaption>
        </figure>
        <figure>
          <Image src={potter} width={1200} height={800} alt="A potter at the wheel in front of two shelves of pots" />
          <figcaption>A water pot takes the potter from Mill Colony eleven minutes.</figcaption>
        </figure>
        <figure>
          <Image src={kabaddi} width={1200} height={800} alt="A raider and three defenders on a kabaddi court" />
          <figcaption>The kabaddi final went to Old Bazaar, by two points.</figcaption>
        </figure>
      </div>
    </main>
  );
}
