// Makes a guest card and asks for a phone number. Given: nothing to change here.
const button = document.querySelector('.desk button');
button.addEventListener('click', () => {
  const parts = document.querySelector('template').content.cloneNode(true);
  parts.querySelector('h2').textContent = document.querySelector('#name').value.trim() || 'Guest reader';
  document.querySelector('.cards').append(parts.querySelector('.card'));
  button.before(parts);
  button.textContent = 'Guest card made';
  button.disabled = true;
});
