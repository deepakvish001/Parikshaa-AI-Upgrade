import { WeatherStrip } from "@/components/weather-strip";

export default function Page() {
  return (
    <main>
      <WeatherStrip ward="Tekdi" />
      <h1>News from Tekdi</h1>
      <ul className="cards">
        <li className="card">
          <h2>The hill road is open</h2>
          <p>Buses go up again after the repair of the lower bend.</p>
        </li>
        <li className="card">
          <h2>Water tank ready by March</h2>
          <p>The ward office shows the plan on Friday.</p>
        </li>
      </ul>
    </main>
  );
}
