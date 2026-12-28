import { notFound } from "next/navigation";
import { getStreetLights, getWardOfficer, getWaterHours } from "@/lib/town-office";
import { wards } from "@/lib/wards";

export const dynamic = "force-dynamic";

export default async function WardPage({ params }: { params: Promise<{ ward: string }> }) {
  const { ward } = await params;
  const found = wards.find(({ slug }) => slug === ward);
  if (!found) notFound();
  const [water, lights, officer] = await Promise.all([getWaterHours(ward), getStreetLights(ward), getWardOfficer(ward)]);
  return (
    <main>
      <h1>{found.name} today</h1>
      <dl className="board">
        <div>
          <dt>Water hours</dt>
          <dd>{water}</dd>
        </div>
        <div>
          <dt>Street lights</dt>
          <dd>{lights}</dd>
        </div>
        <div>
          <dt>Ward officer</dt>
          <dd>{officer}</dd>
        </div>
      </dl>
    </main>
  );
}
