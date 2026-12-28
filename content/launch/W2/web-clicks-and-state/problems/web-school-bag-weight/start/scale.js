// Turns the needle of the scale to the number in #weight. You do not need this file.
{
  const line = document.querySelector("#weight");
  const needle = document.querySelector(".needle");
  const turn = () => {
    const grams = Math.min(4400, parseInt(line.textContent, 10) || 0);
    needle.style.setProperty("--turn", `${-135 + (grams / 4000) * 270}deg`);
  };
  new MutationObserver(turn).observe(line, { childList: true, characterData: true, subtree: true });
  turn();
}
