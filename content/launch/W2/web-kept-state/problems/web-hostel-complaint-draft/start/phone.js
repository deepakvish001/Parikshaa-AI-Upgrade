// Shows the raw text saved under the key "complaint-draft". Nothing to change here.
{
  const line = document.querySelector("#saved");
  const show = () => {
    line.textContent = localStorage.getItem("complaint-draft") ?? "nothing yet";
  };
  show();
  setInterval(show, 100);
}
