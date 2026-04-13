const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
const form = document.getElementById('contact-form');
const popupOverlay = document.getElementById('popupOverlay');
const popupClose = document.getElementById('popupClose');
const popupMessage = document.getElementById('popupMessage');
const popupIcon = document.querySelector('.popup-icon');
const submitButton = form?.querySelector('input[type="submit"]');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

function showPopup(message) {
  if (popupMessage) popupMessage.textContent = message;
  if (popupOverlay) {
    popupOverlay.classList.remove('hidden');
    popupOverlay.style.display = 'flex';
  } else {
    alert(message);
  }
}

function hidePopup() {
  if (popupOverlay) popupOverlay.classList.add('hidden');
}

function setSending(isSending) {
  if (submitButton) {
    submitButton.disabled = isSending;
    submitButton.style.cursor = isSending ? 'not-allowed' : 'pointer';
    submitButton.value = isSending ? 'Sending...' : 'Send Message';
  }

  if (popupIcon) {
    popupIcon.classList.toggle('loading', isSending);
    popupIcon.textContent = isSending ? '' : '✓';
  }
}

if (popupClose) {
  popupClose.addEventListener('click', hidePopup);
}

if (popupOverlay) {
  popupOverlay.addEventListener('click', (event) => {
    if (event.target === popupOverlay) {
      hidePopup();
    }
  });
}

if (form) {
  form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    fullname: document.getElementById('fullname').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('message').value,
  };

  setSending(true);
  showPopup('Sending your message...');

  try {
    const response = await fetch('/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (response.ok && result.success) {
      showPopup(result.message || 'Your message has been sent successfully.');
      form.reset();
    } else {
      showPopup('Failed to send message: ' + (result.error || 'Please try again later.'));
    }
  } catch (error) {
    showPopup('Failed to send message: ' + error.message);
  } finally {
    setSending(false);
  }
  });
}