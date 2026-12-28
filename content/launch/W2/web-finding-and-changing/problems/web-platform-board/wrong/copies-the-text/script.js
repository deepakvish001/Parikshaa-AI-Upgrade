function showTrain(train) {
  const number = document.querySelector("#number");
  number.textContent = train.number;

  let trainName = document.querySelector("#train-name").textContent;
  trainName = train.name;

  let time = document.querySelector("#time").textContent;
  time = train.time;

  let platform = document.querySelector("#platform").textContent;
  platform = train.platform;
}
