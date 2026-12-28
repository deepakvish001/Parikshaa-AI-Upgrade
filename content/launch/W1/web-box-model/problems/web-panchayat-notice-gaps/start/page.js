// "Show older notices" adds two notices with the same classes.
const older = [
  { id: "ration", no: "Notice 13", till: "Till 15 January", title: "Ration shop timings", parts: [["Rice and wheat: Monday to Friday", "Sugar: first Saturday only", "Bring the card and one phone that rings"]] },
  { id: "road", no: "Notice 12", till: "Till 10 January", title: "Road to the canal is closed", parts: ["The culvert is being laid again. Tractors may use the mango orchard road.", ["Closed from 8 am to 6 pm", "Open at night and on Sunday"]] },
];

const make = (tag, text, className) => {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className !== undefined) element.className = className;
  return element;
};

document.querySelector("#more").addEventListener("click", (event) => {
  for (const { id, no, till, title, parts } of older) {
    const notice = make("article", undefined, "notice");
    notice.id = id;
    notice.append(make("span", no, "no"), " ", make("span", till, "till"), make("h2", title));
    for (const part of parts) {
      if (typeof part === "string") notice.append(make("p", part));
      else {
        const list = make("ul");
        list.append(...part.map((line) => make("li", line)));
        notice.append(list);
      }
    }
    document.querySelector(".board").append(notice);
  }
  event.currentTarget.disabled = true;
});
