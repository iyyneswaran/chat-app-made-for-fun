const toggleButton = document.getElementById('toggleBtn');
const menu = document.querySelector('#nav-menu');
const mainContent = document.getElementById('main-content');

toggleButton.addEventListener('click', () => {
  if (menu.style.display === 'none') {
    menu.style.display = 'block';
    mainContent.classList.add('blur')
  } else {
    menu.style.display = 'none';
    mainContent.classList.remove('blur');
  }
});


window.addEventListener('load', () => {
  const chatWrapper = document.querySelector('.chat-wrapper');
  chatWrapper.scrollTop = chatWrapper.scrollHeight;
});

// function scrollToBottom() {
//   const chatWrapper = document.querySelector('.chat-wrapper');
//   chatWrapper.scrollTop = chatWrapper.scrollHeight;
// }

// scrollToBottom();