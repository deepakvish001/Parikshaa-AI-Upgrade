// The bar at the top: it goes back and forward, and shows the hash. Nothing to change here.
{
  const line = document.querySelector("#address");
  const show = () => {
    line.textContent = location.hash || "no hash";
  };
  show();
  setInterval(show, 100);
  document.querySelector("#back").addEventListener("click", () => history.back());
  document.querySelector("#forward").addEventListener("click", () => history.forward());
}
