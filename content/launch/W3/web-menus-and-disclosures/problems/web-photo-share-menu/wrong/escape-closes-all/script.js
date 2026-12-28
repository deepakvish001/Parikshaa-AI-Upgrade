const box = document.querySelector("#share-box");
const share = document.querySelector("#share");
const shareMenu = document.querySelector("#share-menu");
const said = document.querySelector("#said");

const menuOf = (opener) => document.getElementById(opener.getAttribute("aria-controls"));
const openerOf = (menu) => box.querySelector(`[aria-controls="${menu.id}"]`);

/** Only the menu's own items: those of an inner menu stand inside it too. */
function itemsOf(menu) {
  return [...menu.querySelectorAll('[role="menuitem"]')].filter((item) => item.closest('[role="menu"]') === menu);
}

function closeInside(menu) {
  for (const inner of menu.querySelectorAll('[role="menu"]')) close(inner);
}

function close(menu) {
  closeInside(menu);
  menu.hidden = true;
  openerOf(menu).setAttribute("aria-expanded", "false");
}

function open(opener) {
  const around = opener.closest('[role="menu"]');
  if (around !== null) closeInside(around);
  const menu = menuOf(opener);
  menu.hidden = false;
  opener.setAttribute("aria-expanded", "true");
  itemsOf(menu)[0].focus();
}

function choose(item) {
  const menu = item.closest('[role="menu"]');
  said.textContent = menu === shareMenu ? item.textContent : `${openerOf(menu).textContent}: ${item.textContent}`;
  close(shareMenu);
  share.focus();
}

// Enter and Space on a button make a click too.
box.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button === null) return;
  if (!button.hasAttribute("aria-controls")) choose(button);
  else if (menuOf(button).hidden) open(button);
  else close(menuOf(button));
});

shareMenu.addEventListener("keydown", (event) => {
  const item = event.target;
  const menu = item.closest('[role="menu"]');
  const items = itemsOf(menu);
  const at = items.indexOf(item);

  if (event.key === "Tab") {
    close(shareMenu);
    return;
  }
  if (event.key === "ArrowDown") items[(at + 1) % items.length].focus();
  else if (event.key === "ArrowUp") items.at(at - 1).focus();
  else if (event.key === "ArrowRight" && item.hasAttribute("aria-controls")) open(item);
  else if (event.key === "Escape") {
    close(shareMenu);
    share.focus();
  } else if (event.key === "ArrowLeft" && menu !== shareMenu) {
    close(menu);
    openerOf(menu).focus();
  } else return;
  event.preventDefault();
});

document.addEventListener("click", (event) => {
  if (!box.contains(event.target)) close(shareMenu);
});
