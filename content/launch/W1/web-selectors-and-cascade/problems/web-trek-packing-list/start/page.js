// Puts the day bag beside the main bag. Given: nothing to change here.
const button = document.querySelector('.more');
button.addEventListener('click', () => {
  const dayBag = document.querySelector('template').content.cloneNode(true);
  document.querySelector('.tips').before(dayBag);
  button.textContent = 'Both bags are here';
  button.disabled = true;
});
