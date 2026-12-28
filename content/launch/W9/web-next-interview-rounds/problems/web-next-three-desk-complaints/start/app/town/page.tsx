import Link from "next/link";
import { getBuses, getDoctorOnDuty, getPowerCuts, getRiverLevel } from "@/lib/town-office";
import { wards } from "@/lib/wards";

export const dynamic = "force-dynamic";

export default async function TownPage() {
  const river = await getRiverLevel();
  const power = await getPowerCuts();
  const buses = await getBuses();
  const doctor = await getDoctorOnDuty();
  return (
    <main>
      <h1>Town board</h1>
      <dl className="board">
        <div>
          <dt>River level</dt>
          <dd>{river}</dd>
        </div>
        <div>
          <dt>Power cuts</dt>
          <dd>{power}</dd>
        </div>
        <div>
          <dt>City buses</dt>
          <dd>{buses}</dd>
        </div>
        <div>
          <dt>Doctor on duty</dt>
          <dd>{doctor}</dd>
        </div>
      </dl>
      <h2>Boards of the wards</h2>
      <ul className="wards">
        {wards.map(({ slug, name }) => (
          <li key={slug}>
            <Link href={`/town/${slug}`}>{name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
