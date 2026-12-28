// Puts next week's notice on the board. Given: nothing to change here.
const button = document.querySelector('.more');
button.addEventListener('click', () => {
  button.before(document.querySelector('template').content.cloneNode(true));
  button.textContent = 'Both notices are up';
  button.disabled = true;
});
