export interface Song {
  id: number;
  name: string;
  film: string;
  year: number;
}

const shelf: Song[] = [
  { id: 1, name: "Rail Chali Dheere", film: "Junction", year: 1971 },
  { id: 2, name: "Ragini Ki Chitthi", film: "Dakghar", year: 1968 },
  { id: 3, name: "Bijli Gul, Dil Roshan", film: "Mohalla", year: 1984 },
  { id: 4, name: "Raat Ka Musafir", film: "Junction", year: 1971 },
  { id: 5, name: "Chai Thandi Ho Gayi", film: "Mohalla", year: 1984 },
  { id: 6, name: "Mela Kal Bhi Hai", film: "Ragini", year: 1976 },
  { id: 7, name: "Jhoola Dhoondhe Paon", film: "Ragini", year: 1976 },
  { id: 8, name: "Chhat Pe Radio", film: "Bijli Ghar", year: 1989 },
  { id: 9, name: "Meter Bhage Tez", film: "Bijli Ghar", year: 1989 },
  { id: 10, name: "Khat Bina Pata", film: "Dakghar", year: 1968 },
  { id: 11, name: "Platform Do Pe Milna", film: "Junction", year: 1971 },
  { id: 12, name: "Neem Tale Dopahar", film: "Aangan", year: 1965 },
  { id: 13, name: "Tulsi Aur Tara", film: "Aangan", year: 1965 },
  { id: 14, name: "Cycle Pe Sau Gaane", film: "College Road", year: 1992 },
  { id: 15, name: "Last Bench Ka Raja", film: "College Road", year: 1992 },
  { id: 16, name: "Mausi Ne Pakda", film: "College Road", year: 1992 },
];

// A short word takes longer: there are more boxes to look into.
const timeFor = (word: string) => (word.length <= 3 ? 300 : 50);

const asks: string[] = [];

/** Songs with these letters in their name or film, after 50 to 300 ms. The very first ask for "bijli" fails: the light is out up there. */
export function findSongs(text: string): Promise<Song[]> {
  const word = text.trim().toLowerCase();
  const lightIsOut = word === "bijli" && !asks.includes(word);
  asks.push(word);
  document.getElementById("asks")!.textContent = `Asked the store room: ${asks.length} ${asks.length === 1 ? "time" : "times"}`;
  const songs = shelf.filter((song) => `${song.name}\n${song.film}`.toLowerCase().includes(word));
  return new Promise((done, fail) => {
    setTimeout(() => (lightIsOut ? fail(new Error("No light in the store room")) : done(songs)), timeFor(word));
  });
}
