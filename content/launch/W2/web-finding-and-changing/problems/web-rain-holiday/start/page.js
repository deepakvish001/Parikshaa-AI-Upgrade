// The classes of each day, the day buttons, and the button that calls declareHoliday.
const days = {
  Monday: [["8:00", "Maths"], ["8:45", "Hindi"], ["9:30", "Science"], ["10:30", "English"], ["11:15", "Drawing"], ["12:00", "Games"]],
  Tuesday: [["8:00", "English"], ["8:45", "Maths"], ["9:30", "History"], ["10:30", "Music"]],
  Wednesday: [["9:30", "Sports day practice"]],
  Saturday: [],
};

const school = document.querySelector("#school");
const dayButtons = document.querySelectorAll(".days button");

function showDay(day) {
  const rows = days[day].map(([time, subject]) => `<tr><td>${time}</td><td class="subject">${subject}</td><td><span class="status">On time</span></td></tr>`);
  document.querySelector("#classes").innerHTML = rows.join("") || '<tr><td colspan="3">No class on this day</td></tr>';
  document.querySelector("#off").textContent = "";
  school.classList.remove("rain");
  for (const button of dayButtons) button.setAttribute("aria-pressed", String(button.textContent === day));
}

for (const button of dayButtons) button.addEventListener("click", () => showDay(button.textContent));

document.querySelector("#declare").addEventListener("click", () => {
  school.classList.add("rain");
  declareHoliday();
});
