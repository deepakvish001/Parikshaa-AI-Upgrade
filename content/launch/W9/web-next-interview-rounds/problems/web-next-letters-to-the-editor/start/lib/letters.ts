export interface Letter {
  id: string;
  title: string;
  writer: string;
  ward: string;
  /** Such as "18 January 2027". */
  date: string;
  text: string[];
}

const letters: Letter[] = [
  { id: "114", title: "Give the night bus a longer stop", writer: "Harish Naik", ward: "Station Road", date: "18 January 2027", text: ["The last bus from the station waits for one minute. My mother is seventy four and needs two.", "The driver is kind and waits when he sees her. But he should not have to break a rule to be kind."] },
  { id: "113", title: "Who sweeps the ghat steps?", writer: "Savita Kamble", ward: "Ghat", date: "17 January 2027", text: ["Three offices told me that it is the work of another office. In the end six of us swept the steps on Sunday morning.", "We will do it again on the first of every month. Bring a broom, and we will bring the tea."] },
  { id: "112", title: "A bench under the neem tree", writer: "Yusuf Shaikh", ward: "Old Bazaar", date: "17 January 2027", text: ["The tree near the clock house gives the best shade in the bazaar. There is nothing to sit on.", "I am a carpenter. If the town gives the wood, I will give the work."] },
  { id: "111", title: "Lights on the foot bridge", writer: "Meghna Pawar", ward: "Mill Colony", date: "16 January 2027", text: ["Forty women cross the foot bridge after the late shift. Four of its nine lamps are dark.", "We have counted them every evening for a month. The list is with your desk."] },
  { id: "110", title: "Thank you for the kite pages", writer: "Rohan Gupte", ward: "Tekdi", date: "15 January 2027", text: ["My daughter cut out your page and built the kite from it. It flew for eleven minutes.", "Please print the one with two tails next year."] },
  { id: "109", title: "Our well has a name", writer: "Lakshmi Joshi", ward: "Tekdi", date: "14 January 2027", text: ["Your map calls it Well Number Two. For a hundred years people on the hill have called it Mai's well.", "Names are easy to keep. One only has to write them down."] },
  { id: "108", title: "Too loud after eleven", writer: "Dilip D'Souza", ward: "Old Bazaar", date: "13 January 2027", text: ["I like the mela and I like its songs. I also open my bakery at four in the morning.", "Could the big speakers rest at eleven?"] },
  { id: "107", title: "A second counter at the post office", writer: "Farzana Pathan", ward: "Station Road", date: "12 January 2027", text: ["On pension day the queue goes round the corner and into the sun.", "There is a second counter. I have never seen it open."] },
  { id: "106", title: "The river is not a bin", writer: "Savita Kamble", ward: "Ghat", date: "11 January 2027", text: ["After the fair we took nineteen sacks of plates out of the water.", "Leaf plates cost a little more. Sacks and Sundays cost more than that."] },
  { id: "105", title: "More books in the reading room", writer: "Tanvi More", ward: "Mill Colony", date: "10 January 2027", text: ["I am eleven, and I have read the whole second shelf.", "My uncle has two boxes of books to give. Who may bring them?"] },
  { id: "104", title: "Shade for the kabaddi ground", writer: "Imran Sayyad", ward: "Mill Colony", date: "9 January 2027", text: ["The team trains at four, when the ground is hottest.", "An old sail from the boat yard would do, and the boat yard has said yes."] },
  { id: "103", title: "A word for the ferry men", writer: "Harish Naik", ward: "Station Road", date: "8 January 2027", text: ["When the engine failed, two men rowed us home against the wind. They took no money.", "I do not know their names. I hope that they read this."] },
  { id: "102", title: "School gate at half past one", writer: "Neha Kulkarni", ward: "Station Road", date: "7 January 2027", text: ["Four hundred children and sixty scooters leave through one gate at the same minute.", "The small gate behind the hall has a key. Please find it."] },
  { id: "101", title: "Paint the old boat, do not sell it", writer: "Vasant Koli", ward: "Ghat", date: "6 January 2027", text: ["The blue boat carried this town for thirty years. Now it is for sale as firewood.", "I will paint it for nothing if it may stand near the steps."] },
];

/** All letters that were printed, the newest first. */
export async function getLetters(): Promise<Letter[]> {
  return letters;
}

/** One letter, or null when there is none with this id. */
export async function getLetter(id: string): Promise<Letter | null> {
  return letters.find((letter) => letter.id === id) ?? null;
}
