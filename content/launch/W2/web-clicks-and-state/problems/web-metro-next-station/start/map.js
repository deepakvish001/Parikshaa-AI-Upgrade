// Moves the small train to the station that #station names. You do not need this file.
{
  const sign = document.querySelector("#station");
  const track = document.querySelector(".track");
  const move = () => {
    const place = STATIONS.indexOf(sign.textContent.trim());
    if (place >= 0) track.style.setProperty("--at", place / (STATIONS.length - 1));
  };
  new MutationObserver(move).observe(sign, { childList: true, characterData: true, subtree: true });
  move();
}
