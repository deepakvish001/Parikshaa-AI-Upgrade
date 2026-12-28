// Given: the shop owner wants to know how much people click. This must hear every click.
{
  let clicks = 0;
  document.addEventListener("click", () => {
    clicks += 1;
    document.querySelector("#visits").textContent = `Clicks on this page: ${clicks}`;
  });
}
