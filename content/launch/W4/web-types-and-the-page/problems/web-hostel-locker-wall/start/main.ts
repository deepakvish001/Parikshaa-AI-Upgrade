import { listen } from "./wall";

const wall = document.querySelector("#wall");
const picked = document.querySelector("#picked");
const more = document.querySelector("#more");
if (!wall || !picked || !more) throw new Error("A part of the page is missing.");

listen(wall, picked);

const stairs = `<p class="row-name">By the stairs</p>
<button type="button" class="locker" data-number="100" data-rent="25" aria-pressed="false"><b>100</b> <span>₹25</span></button>
<button type="button" class="locker" data-number="101" aria-pressed="false"><b>101</b> <span>Free</span></button>`;

// These lockers come to the wall later, after listen() has run.
more.addEventListener("click", () => {
  wall.insertAdjacentHTML("beforeend", stairs);
  more.remove();
});
