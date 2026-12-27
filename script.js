const ACCESS_KEY = 'e5080336-7913-41f9-820d-685318756f98';

const form = document.querySelector('#booking-form');
const note = document.querySelector('#form-result');

function showNote(text) {
  note.textContent = text;
  note.style.display = 'block';
}

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = form.querySelector('#name').value;
  const phone = form.querySelector('#phone').value;
  const task = form.querySelector('#task') ? form.querySelector('#task').value : '';

  showNote('Отправляем...');

  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: 'Заявка с сайта',
      name: name,
      phone: phone,
      message: task
    })
  })
  .then(function (res) { return res.json(); })
  .then(function (data) {
    if (data.success) {
      form.reset();
      showNote('Спасибо, ' + name + '! Мы позвоним вам по номеру ' + phone + '.');
    } else {
      showNote('Не удалось отправить заявку. Позвоните нам: +7 (929) 042-37-52');
    }
  })
  .catch(function (err) {
  console.error('Ошибка отправки:', err);
  showNote('Нет связи. Позвоните нам: +7 (929) 042-37-52');
});
});

const currentPage = location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('nav a:not(.logo)').forEach(function (link) {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});
