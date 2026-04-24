// Simple form message for the contact page
function showMessage(event) {
  event.preventDefault();
  const messageBox = document.getElementById('form-message');

  if (messageBox) {
    messageBox.classList.remove('hidden');
  }
}
