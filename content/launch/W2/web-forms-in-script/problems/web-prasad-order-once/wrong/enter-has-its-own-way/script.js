const form = document.querySelector("#order-form");
const nameField = document.querySelector("#name");
const button = document.querySelector("#send");
const problem = document.querySelector("#problem");
const receipt = document.querySelector("#receipt");

function setSending(sending) {
  button.disabled = sending;
  button.textContent = sending ? "Sending…" : "Send order";
}

function send() {
  if (!form.reportValidity()) return;
  const order = Object.fromEntries(new FormData(form));

  problem.textContent = "";
  receipt.textContent = "";
  setSending(true);

  // This function runs later, when the counter has answered.
  sendOrder(order, (error, number) => {
    setSending(false);
    if (error) {
      problem.textContent = error;
      button.focus();
    } else {
      receipt.textContent = `Receipt ${number} for ${order.name}`;
      form.reset();
      nameField.focus();
    }
  });
}

button.addEventListener("click", (event) => {
  event.preventDefault();
  send();
});

form.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.target === button) return;
  event.preventDefault();
  send();
});
