// The verses, and what is written on the card. Turning it is your part, in turn.js.
const verses = [
  {
    verse: "vidyā dadāti vinayaṃ\nvinayād yāti pātratām\npātratvād dhanam āpnoti\ndhanād dharmaṃ tataḥ sukham",
    meaning: "Learning gives humility, and humility makes us worthy. The worthy find wealth, from wealth comes right conduct, and from that, happiness.",
    words: [["vidyā", "learning"], ["vinayaḥ", "humility"], ["sukham", "happiness"]],
  },
  {
    verse: "udyamena hi sidhyanti\nkāryāṇi na manorathaiḥ\nna hi suptasya siṃhasya\npraviśanti mukhe mṛgāḥ",
    meaning: "Work is done by effort, not by wishing. Deer do not walk into the mouth of a sleeping lion.",
    words: [["udyamaḥ", "effort"], ["manorathaḥ", "a wish"], ["siṃhaḥ", "lion"]],
  },
  {
    verse: "ayaṃ nijaḥ paro veti\ngaṇanā laghucetasām\nudāracaritānāṃ tu\nvasudhaiva kuṭumbakam",
    meaning: "“This one is ours, that one is a stranger”: so count small minds. For the large-hearted the whole earth is one family.",
    words: [["nijaḥ", "one's own"], ["vasudhā", "the earth"], ["kuṭumbakam", "family"]],
  },
];
let at = 0;
let known = 0;
let hard = 0;

const write = (id, text) => { document.getElementById(id).textContent = text; };

const fillFront = () => {
  for (const count of document.querySelectorAll(".count")) count.textContent = `${at + 1} of ${verses.length}`;
  write("verse", verses[at].verse);
};

const fillBack = () => {
  write("meaning", verses[at].meaning);
  document.getElementById("words").replaceChildren(...verses[at].words.map(([word, means]) => {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.lang = "sa-Latn";
    dt.textContent = word;
    dd.textContent = means;
    row.append(dt, dd);
    return row;
  }));
};

const score = () => write("score", `Known: ${known} · Hard: ${hard}`);

document.getElementById("next").addEventListener("click", () => {
  at = (at + 1) % verses.length;
  fillFront();
  // A little later, so that nobody reads the next meaning while the card turns back.
  setTimeout(fillBack, 200);
});
document.getElementById("knew").addEventListener("click", () => { known += 1; score(); });
document.getElementById("hard").addEventListener("click", () => { hard += 1; score(); });
fillFront();
fillBack();
