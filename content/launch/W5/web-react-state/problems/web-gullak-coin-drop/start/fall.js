// Lets one coin fall for 500 ms, then calls `landed`.
export function fall(landed) {
  const coin = document.createElement("span");
  coin.className = "falling";
  document.querySelector(".pot").append(coin);
  setTimeout(() => {
    coin.remove();
    landed();
  }, 500);
}
