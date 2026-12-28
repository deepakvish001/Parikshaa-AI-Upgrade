import { useState } from "react";
import { createRoot } from "react-dom/client";
import FlowerRates from "./flower-rates";

const day = [
  { time: "6 am", flowers: [
    { id: "f1", name: "Rose", rate: 120 },
    { id: "f2", name: "Marigold", rate: 60 },
    { id: "f3", name: "Tuberose", rate: 180 },
    { id: "f4", name: "Jasmine", rate: 300 },
  ] },
  { time: "10 am", flowers: [
    { id: "f1", name: "Rose", rate: 140 },
    { id: "f2", name: "Marigold", rate: 45 },
    { id: "f3", name: "Tuberose", rate: 180 },
    { id: "f4", name: "Jasmine", rate: 340 },
  ] },
  { time: "2 pm", flowers: [
    { id: "f5", name: "Lotus", rate: 75 },
    { id: "f1", name: "Rose", rate: 90 },
    { id: "f3", name: "Tuberose", rate: 150 },
    { id: "f4", name: "Jasmine", rate: 260 },
  ] },
];

// Next rates goes 6 am, 10 am, 2 pm, and then to 6 am again.
function Market() {
  const [step, setStep] = useState(0);
  const now = day[step];
  return (
    <>
      <div className="time">
        <h2>Rates at {now.time}</h2>
        <button className="next" type="button" onClick={() => setStep((step + 1) % day.length)}>Next rates</button>
      </div>
      <FlowerRates flowers={now.flowers} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<Market />);
