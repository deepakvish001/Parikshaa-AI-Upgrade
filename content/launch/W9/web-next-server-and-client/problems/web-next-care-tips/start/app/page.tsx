import { CareTips } from "@/components/care-tips";
import { fabrics } from "@/lib/fabrics";

export default function HomePage() {
  return (
    <main>
      <h1>Wash it like a weaver</h1>
      <ul className="list">
        {fabrics.map((fabric) => (
          <li key={fabric.name}>
            <h2>{fabric.name}</h2>
            <p>{fabric.about}</p>
            <CareTips name={fabric.name} tips={fabric.tips} />
          </li>
        ))}
      </ul>
    </main>
  );
}
