const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
const form = document.getElementById('contact-form');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    fullname: document.getElementById('fullname').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('phone').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('message').value,
  };

  try {
    const response = await fetch('/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (response.ok && result.success) {
      alert(result.message);
      form.reset();
    } else {
      alert('Failed to send message: ' + (result.error || 'Please try again later.'));
    }
  } catch (error) {
    alert('Failed to send message: ' + error.message);
  }
});