// Brings the second tray to the counter. Given: nothing to change here.
const button = document.querySelector('.more');
button.addEventListener('click', () => {
  button.before(document.querySelector('template').content.cloneNode(true));
  button.textContent = 'Both trays are open';
  button.disabled = true;
});
