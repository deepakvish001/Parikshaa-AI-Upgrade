// Ready: each click on "Call the guard" is counted.
let calls = 0;

document.querySelector("#guard").addEventListener("click", () => {
  calls += 1;
  document.querySelector("#calls").textContent = `Guard called, ${calls}`;
});
