// The trains of this afternoon, and the button that calls showTrain.
const trains = [
  { number: "51108", name: "Narmada Express", time: "14:20", platform: "4" },
  { number: "19342", name: "Satpura Passenger", time: "14:45", platform: "1" },
  { number: "22870", name: "Malwa Night Mail", time: "15:10", platform: "" },
  { number: "11096", name: "Kosi Link Express", time: "15:35", platform: "2A" },
];

let place = 0;

document.querySelector("#next").addEventListener("click", () => {
  place = (place + 1) % trains.length;
  showTrain(trains[place]);
});

showTrain(trains[place]);
