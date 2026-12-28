const bill = document.querySelector("#bill");
const friends = document.querySelector("#friends");
const share = document.querySelector("#share");
const extra = document.querySelector("#extra");

// A whole number from 1 up, or null while the field cannot be used.
function read(field) {
  const value = Number(field.value);
  return Number.isInteger(value) && value >= 1 ? value : null;
}

function update() {
  const total = read(bill);
  const people = read(friends);

  if (total === null || people === null) {
    share.textContent = "Enter the bill and the number of friends";
    extra.textContent = "";
    return;
  }

  const each = Math.ceil(total / people);
  const left = each * people - total;
  share.textContent = `Each pays ₹${each}`;
  extra.textContent = left === 0 ? "Nothing is left over" : `₹${left} goes to the tip jar`;
}

bill.addEventListener("change", update);
friends.addEventListener("change", update);
