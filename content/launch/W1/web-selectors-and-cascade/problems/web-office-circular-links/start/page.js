// Shows the older circulars. Given: nothing to change here.
const button = document.querySelector('.more');
button.addEventListener('click', () => {
  button.before(document.querySelector('template').content.cloneNode(true));
  button.textContent = 'All circulars are shown';
  button.disabled = true;
});
