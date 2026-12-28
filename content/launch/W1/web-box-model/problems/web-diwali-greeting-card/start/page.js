// Opens Nani's card, which has a bigger photo. Given: nothing to change here.
const button = document.querySelector('.more');
button.addEventListener('click', () => {
  document.querySelector('.cards').append(document.querySelector('template').content.cloneNode(true));
  button.textContent = 'Both cards are open';
  button.disabled = true;
});
