import { WardMapBox } from "@/components/ward-map-box";

const offices = [
  ["Ghat", "Behind the boat stand"],
  ["Tekdi", "Beside the water tank"],
  ["Old Bazaar", "Above the reading room"],
  ["Station Road", "Opposite platform 1"],
  ["Mill Colony", "Gate 3 of the old mill"],
];

export default async function Page({ searchParams }: { searchParams: Promise<{ map?: string | string[] }> }) {
  const { map } = await searchParams;
  return (
    <main>
      <h1>Which ward office is yours?</h1>
      <p>From this week each ward has an office of its own, for water, street lights and house papers.</p>
      <dl className="offices">
        {offices.map(([ward, place]) => (
          <div key={ward}>
            <dt>{ward}</dt>
            <dd>{place}</dd>
          </div>
        ))}
      </dl>
      <h2>Not sure where your ward ends?</h2>
      <WardMapBox openAtFirst={map === "open"} />
      <p className="hours">All five offices are open from 10 am to 5 pm, and closed on Sunday.</p>
    </main>
  );
}
