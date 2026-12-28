// Shows the raw text saved under the key "reading-light". Nothing to change here.
{
  const line = document.querySelector("#saved");
  const show = () => {
    line.textContent = localStorage.getItem("reading-light") ?? "nothing yet";
  };
  show();
  setInterval(show, 100);
}
