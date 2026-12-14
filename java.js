const button = document.getElementById('toggleBtn');
const text = document.getElementById('textHolder');

button.addEventListener('click', function() {
  // Toggles the text visibility on and off with each click
  text.classList.toggle('hidden');
});
