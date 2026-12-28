const $ = (selector) => document.querySelector(selector);
const rupees = (amount) => `₹${amount.toLocaleString("en-IN")}`;

async function ask(path, options) {
  const response = await fetch(path, options);
  const answer = await response.json();
  if (!response.ok) throw new Error(answer.error);
  return answer;
}

async function showStudents() {
  const chosen = $("#student").value;
  const students = await ask("/api/students");
  $("#student").replaceChildren(...students.map(({ roll, name, due }) =>
    new Option(`${roll} · ${name} · owes ${rupees(due)}`, roll)));
  if (chosen) $("#student").value = chosen;
}

function print(receipt) {
  $("#no").textContent = receipt.no;
  $("#roll").textContent = receipt.roll;
  $("#name").textContent = receipt.name;
  $("#paid").textContent = rupees(receipt.amount);
  $("#balance").textContent = rupees(receipt.balance);
  $("#empty").hidden = true;
  $("#lines").hidden = false;
}

// Runs one press of a button: prints the receipt, or says why there is none.
async function serve(event, work) {
  event.preventDefault();
  $("#message").textContent = "";
  try {
    print(await work());
    await showStudents();
  } catch (error) {
    $("#message").textContent = error.message;
  }
}

$("#pay").addEventListener("submit", (event) => serve(event, () => ask("/api/fees", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ roll: Number($("#student").value), amount: Number($("#amount").value) }),
})));

$("#copy").addEventListener("submit", (event) => serve(event, () => ask(`/api/fees/${$("#number").value}`)));

await showStudents();
