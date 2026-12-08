export function initHomework11() {
const subscribeForm = document.getElementById('subscribe-form');
const registrationForm = document.getElementById('registration-form');
const modal = document.getElementById('registration-modal');
const overlay = document.getElementById('registration-overlay');
const openButton = document.getElementById('open-registration');
const closeButton = modal.querySelector('.modal-close');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirm-password');
const birthDate = document.getElementById('birth-date');
const message = document.getElementById('registration-message');

// Внешняя переменная хранит данные последней успешной регистрации.
let user = null;

const today = new Date();
birthDate.max = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

function openModal() {
  modal.classList.add('modal-showed');
  overlay.classList.add('overlay-showed');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  document.getElementById('first-name').focus();
}

function closeModal() {
  modal.classList.remove('modal-showed');
  overlay.classList.remove('overlay-showed');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  message.textContent = '';
  openButton.focus();
}

function validatePasswords() {
  confirmPassword.setCustomValidity(
    confirmPassword.value && password.value !== confirmPassword.value
      ? 'Пароли не совпадают.'
      : ''
  );
}

subscribeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!subscribeForm.checkValidity()) {
    subscribeForm.reportValidity();
    return;
  }
  console.log({ email: subscribeForm.elements.email.value.trim() });
  subscribeForm.reset();
});

openButton.addEventListener('click', openModal);
closeButton.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('modal-showed')) closeModal();
});
password.addEventListener('input', validatePasswords);
confirmPassword.addEventListener('input', validatePasswords);
registrationForm.addEventListener('invalid', () => {
  message.textContent = 'Регистрация отклонена. Проверьте заполнение полей и совпадение паролей.';
}, true);

registrationForm.addEventListener('submit', (event) => {
  event.preventDefault();
  validatePasswords();
  if (!registrationForm.checkValidity()) {
    message.textContent = 'Регистрация отклонена. Проверьте заполнение полей и совпадение паролей.';
    registrationForm.reportValidity();
    return;
  }

  user = Object.fromEntries(new FormData(registrationForm));
  user.createdOn = new Date();
  console.log(user);
  registrationForm.reset();
  closeModal();
});
}
