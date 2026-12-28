// Counts the comments in this page and writes the number under the notice.
const comments = document.createTreeWalker(document, NodeFilter.SHOW_COMMENT);
let count = 0;
while (comments.nextNode()) count += 1;

const line = document.createElement("p");
line.className = "count";
line.textContent = `Hidden notes in this file: ${count}`;
document.body.append(line);
