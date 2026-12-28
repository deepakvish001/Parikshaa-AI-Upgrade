// showProgramme("2", "lawn") draws that programme and marks the two buttons. Nothing to change here.
const PROGRAMME = {
  "1": {
    lawn: [["16:00", "Opening drums", "NCC band"], ["17:30", "Tug of war", "Hostels A to F"], ["19:00", "Folk fusion night", "Dhoop Chhaon"]],
    hall: [["11:00", "Debate: homework or housework", "Open to all"], ["14:00", "Short films", "Media club"], ["18:00", "Sitar and tabla", "Music dept"]],
    steps: [["12:00", "Chai and shayari", "Bring your own"], ["15:00", "Caricatures in two minutes", "Art club"], ["17:00", "Open mic", "Sign up by 4"]],
  },
  "2": {
    lawn: [["10:00", "Kite cutting", "Roof team against ground team"], ["16:30", "Dog show, no pedigrees", "Animal circle"], ["19:30", "The big concert", "Neeli Batti"]],
    hall: [["12:00", "Mimicry hour", "Bunty of Nagpur"], ["15:00", "One act plays", "Four colleges"], ["18:30", "Kathak", "Second years"]],
    steps: [["11:00", "Street play", "Nukkad 9"], ["14:00", "Beatbox circle", "Whoever is loud"], ["17:00", "Mehndi and gossip", "Hostel D"]],
  },
  "3": {
    lawn: [["09:00", "Slow cycle race", "Last one wins"], ["13:00", "Food stalls", "Till it is over"], ["18:00", "Prizes", "The principal"]],
    hall: [["11:00", "Quiz final", "Six teams"], ["14:00", "Robots that almost work", "Mechanical dept"], ["16:30", "Farewell songs", "Choir"]],
    steps: [["12:00", "Book swap", "Library team"], ["16:00", "Photo wall", "All three days"], ["20:00", "The last garba", "Everybody"]],
  },
};

function showProgramme(day, stage) {
  const names = { lawn: "Lawn", hall: "Hall", steps: "Steps" };
  document.querySelector("#now").textContent = `Day ${day} · ${names[stage]}`;

  const rows = (PROGRAMME[day]?.[stage] ?? []).map(([at, title, who]) => {
    const row = document.createElement("li");
    for (const [tag, text] of [["time", at], ["b", title], ["span", who]]) {
      const part = document.createElement(tag);
      part.textContent = text;
      row.append(part);
    }
    return row;
  });
  document.querySelector("#programme").replaceChildren(...rows);

  for (const button of document.querySelectorAll("[data-day], [data-stage]")) {
    const on = button.dataset.day === day || button.dataset.stage === stage;
    button.setAttribute("aria-pressed", String(on));
  }
}
