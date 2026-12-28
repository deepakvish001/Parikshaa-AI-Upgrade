import { notFound } from "next/navigation";
import { getStreetLights, getWardOfficer, getWaterHours } from "@/lib/town-office";
import { wards } from "@/lib/wards";

export const dynamic = "force-dynamic";

async function StreetLights({ ward }: { ward: string }) {
  return <dd>{await getStreetLights(ward)}</dd>;
}

async function WardOfficer({ ward }: { ward: string }) {
  return <dd>{await getWardOfficer(ward)}</dd>;
}

export default async function WardPage({ params }: { params: Promise<{ ward: string }> }) {
  const { ward } = await params;
  const found = wards.find(({ slug }) => slug === ward);
  if (!found) notFound();
  const water = await getWaterHours(ward);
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
          <StreetLights ward={ward} />
        </div>
        <div>
          <dt>Ward officer</dt>
          <WardOfficer ward={ward} />
        </div>
      </dl>
    </main>
  );
}
