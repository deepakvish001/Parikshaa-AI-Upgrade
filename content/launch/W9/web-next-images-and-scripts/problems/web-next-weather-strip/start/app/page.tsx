import { WeatherStrip } from "@/components/weather-strip";

export default function Page() {
  return (
    <main>
      <WeatherStrip ward="Ghat" />
      <h1>Today in Nadipur</h1>
      <ul className="cards">
        <li className="card">
          <h2>First boat at seven again</h2>
          <p>The river is calm, and both boats run until dusk.</p>
        </li>
        <li className="card">
          <h2>Old Bazaar closes its road</h2>
          <p>No cars on Saturday evening, for the lamp market.</p>
        </li>
        <li className="card">
          <h2>Mill Colony wins the quiz</h2>
          <p>By one answer, after two hours.</p>
        </li>
      </ul>
    </main>
  );
}
