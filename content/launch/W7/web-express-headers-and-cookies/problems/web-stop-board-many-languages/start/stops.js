// The stops of the city, each with its board in three languages.
const stops = {
  1042: {
    hi: { name: "स्वारगेट", notice: "कात्रज की बसें गेट 2 से चलती हैं" },
    mr: { name: "स्वारगेट", notice: "कात्रजच्या बस गेट 2 वरून सुटतात" },
    en: { name: "Swargate", notice: "Buses to Katraj leave from gate 2" },
  },
  2015: {
    hi: { name: "कोथरूड डिपो", notice: "आख़िरी बस रात 11:20 पर है" },
    mr: { name: "कोथरूड डेपो", notice: "शेवटची बस रात्री 11:20 वाजता आहे" },
    en: { name: "Kothrud Depot", notice: "The last bus is at 11:20 at night" },
  },
};

// The board of a stop: { hi, mr, en }. No such stop: undefined.
export function findBoard(code) {
  return Object.hasOwn(stops, code) ? stops[code] : undefined;
}
