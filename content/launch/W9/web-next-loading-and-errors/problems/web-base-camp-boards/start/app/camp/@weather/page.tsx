import { readings } from "@/lib/camp";

export const dynamic = "force-dynamic";

export default async function WeatherBoard() {
  const { wind, cold } = await readings();
  return (
    <section className="card" aria-label="Weather">
      <h2>Weather</h2>
      <ul>
        <li>Wind {wind} km/h</li>
        <li>{cold} degrees below zero</li>
      </ul>
    </section>
  );
}
