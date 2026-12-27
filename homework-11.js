import './homework-10.js';
import { Modal } from './Modal.js';
import { Form } from './Form.js';

const subscribeForm = new Form('subscribe-form');
const emailInput = document.querySelector('#subscribe-email');

subscribeForm.element.addEventListener('submit', (event) => {
  event.preventDefault();

  emailInput.value = emailInput.value.trim();

  if (!subscribeForm.isValid()) {
    subscribeForm.element.reportValidity();
    return;
  }

  console.log(subscribeForm.getValues());
});

let user = null;

const modal = new Modal('registration-modal');
const registrationForm = new Form('registration-form');
const registrationOpen = document.querySelector('#registration-open');
const registrationClose = document.querySelector('#registration-close');
const registrationMessage = document.querySelector('#registration-message');
const firstNameInput = document.querySelector('#registration-first-name');
const birthDateInput = document.querySelector('#registration-birth-date');
const passwordInput = document.querySelector('#registration-password');
const confirmPasswordInput = document.querySelector('#registration-confirm-password');
const pageSections = [
  document.querySelector('.catalog'),
  document.querySelector('.site-footer'),
];

const today = new Date();
birthDateInput.max = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, '0'),
  String(today.getDate()).padStart(2, '0'),
].join('-');

function openRegistration() {
  modal.open();
  pageSections.forEach((section) => { section.inert = true; });
  firstNameInput.focus();
}

function resetRegistration() {
  pageSections.forEach((section) => { section.inert = false; });
  registrationForm.reset();
  confirmPasswordInput.setCustomValidity('');
  registrationMessage.textContent = '';
  registrationOpen.focus();
}

function closeRegistration() {
  modal.close();
  resetRegistration();
}

function validatePasswords() {
  const passwordsMatch = passwordInput.value === confirmPasswordInput.value;
  confirmPasswordInput.setCustomValidity(
    passwordsMatch ? '' : 'Пароли не совпадают'
  );
  return passwordsMatch;
}

registrationOpen.addEventListener('click', openRegistration);
registrationClose.addEventListener('click', resetRegistration);

modal.element.addEventListener('click', (event) => {
  if (event.target === modal.element) {
    closeRegistration();
  }
});

document.addEventListener('keydown', (event) => {
  if (!modal.isOpen()) return;
  if (event.key === 'Escape') {
    closeRegistration();
    return;
  }

  if (event.key === 'Tab') {
    const focusableElements = [
      ...modal.element.querySelectorAll('button, input'),
    ];
    const firstElement = focusableElements[0];
    const lastElement = focusableElements.at(-1);

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
});

passwordInput.addEventListener('input', validatePasswords);
confirmPasswordInput.addEventListener('input', validatePasswords);

registrationForm.element.addEventListener('submit', (event) => {
  event.preventDefault();

  const passwordsMatch = validatePasswords();

  if (!registrationForm.isValid()) {
    registrationMessage.textContent = passwordsMatch
      ? 'Регистрация отклонена. Проверьте заполнение полей.'
      : 'Регистрация отклонена. Пароли не совпадают.';
    registrationForm.element.reportValidity();
    return;
  }

  user = {
    ...registrationForm.getValues(),
    createdOn: new Date(),
  };

  console.log(user);
  closeRegistration();
});