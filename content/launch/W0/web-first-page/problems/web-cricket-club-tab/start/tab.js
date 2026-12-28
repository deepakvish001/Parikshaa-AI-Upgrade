// Draws a browser's tab at the top of the page, with the words and the language this file gives it.
const languages = { en: "English", hi: "Hindi" };
const code = document.documentElement.lang;

const tab = document.createElement("p");
tab.className = "tab";
tab.textContent = document.title || "index.html";
if (document.title === "") tab.classList.add("no-title");

const voice = document.createElement("p");
voice.className = "voice";
voice.textContent = `Language: ${languages[code.toLowerCase().split("-")[0]] ?? "not known"}`;

document.body.prepend(tab, voice);
