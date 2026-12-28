// Puts the water bottles on the table. Given: nothing to change here.
const button = document.querySelector('.more');
button.addEventListener('click', () => {
  document.querySelector('.table').append(document.querySelector('template').content.cloneNode(true));
  button.textContent = 'The bottles are here';
  button.disabled = true;
});
