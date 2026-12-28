function showTrain(train) {
  const number = document.querySelector("#number");
  number.textContent = train.number;

  const trainName = document.querySelector("#train-name");
  trainName.textContent = train.name;

  const time = document.querySelector("#time");
  time.textContent = train.time;

  const platform = document.querySelector("#platform");
  if (train.platform) {
    platform.textContent = train.platform;
  }
}
