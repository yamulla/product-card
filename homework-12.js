import { Modal } from './Modal.js';
import { Form } from './Form.js';

export function initHomework12() {
const modal = new Modal('registration-modal');
const registrationForm = new Form('registration-form');
const subscribeForm = new Form('subscribe-form');
const openButton = document.getElementById('open-registration');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirm-password');
const birthDate = document.getElementById('birth-date');
const message = document.getElementById('registration-message');

// Переменная вне обработчика хранит данные успешной регистрации.
let user = null;

const today = new Date();
birthDate.max = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

function validatePasswords() {
  confirmPassword.setCustomValidity(
    confirmPassword.value && password.value !== confirmPassword.value
      ? 'Пароли не совпадают.'
      : ''
  );
}

openButton.addEventListener('click', () => modal.open());
modal.overlay.addEventListener('click', () => modal.close());
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.isOpen()) modal.close();
});
password.addEventListener('input', validatePasswords);
confirmPassword.addEventListener('input', validatePasswords);

subscribeForm.element.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!subscribeForm.isValid()) {
    subscribeForm.element.reportValidity();
    return;
  }
  console.log({ email: subscribeForm.getValues().email.trim() });
  subscribeForm.reset();
});

registrationForm.element.addEventListener('invalid', () => {
  message.textContent = 'Регистрация отклонена. Проверьте поля и совпадение паролей.';
}, true);

registrationForm.element.addEventListener('submit', (event) => {
  event.preventDefault();
  validatePasswords();
  if (!registrationForm.isValid()) {
    message.textContent = 'Регистрация отклонена. Проверьте поля и совпадение паролей.';
    registrationForm.element.reportValidity();
    return;
  }

  user = { ...registrationForm.getValues(), createdOn: new Date() };
  console.log(user);
  registrationForm.reset();
  message.textContent = '';
  modal.close();
});
}
