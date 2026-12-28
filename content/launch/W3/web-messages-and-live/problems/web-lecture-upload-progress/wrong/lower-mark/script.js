const lecture = document.querySelector("#lecture");
const start = document.querySelector("#start");
const bar = document.querySelector("#bar");
const percentText = document.querySelector("#percent");
const said = document.querySelector("#said");
const trouble = document.querySelector("#trouble");

const MARKS = [25, 50, 75];

function draw(percent) {
  bar.value = percent;
  percentText.textContent = `${percent}%`;
}

start.addEventListener("click", () => {
  const name = lecture.value;
  /** The highest mark this upload has told. */
  let told = 0;

  draw(0);
  trouble.textContent = "";
  said.textContent = `Uploading ${name}`;

  startUpload(name, ({ percent, state }) => {
    draw(percent);
    if (state === "done") {
      said.textContent = `${name} is uploaded`;
    } else if (state === "failed") {
      said.textContent = "";
      trouble.textContent = `${name} stopped at ${percent}%`;
    } else {
      const mark = MARKS.find((one) => one > told && one <= percent) ?? 0;
      if (mark <= told) return;
      told = mark;
      said.textContent = `${mark}% sent`;
    }
  });
});
