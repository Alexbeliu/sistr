const form = document.querySelector('#booking-form');
const result = document.querySelector('#form-result');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = form.querySelector('#name').value;
    const phone = form.querySelector('#phone').value;

    result.textContent = `Спасибо, ${name}! Мы позвоним вам по номеру ${phone}.`;
    result.style.display = 'block';
    form.reset();
  });
}

const currentPage = location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('nav a:not(.logo)').forEach(function (link) {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});