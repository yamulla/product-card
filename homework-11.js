import './homework-10.js';

const subscribeForm = document.querySelector('#subscribe-form');
const emailInput = document.querySelector('#subscribe-email');

subscribeForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    emailInput.value = email;

    if (!subscribeForm.checkValidity()) {
        subscribeForm.reportValidity();
        return;
    }

    console.log({ email });
});

let user = null;

const registrationOpen = document.querySelector('#registration-open');
const registrationClose = document.querySelector('#registration-close');
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const registrationForm = document.querySelector('#registration-form');
const registrationMessage = document.querySelector('#registration-message');
const firstNameInput = document.querySelector('#registration-first-name');
const birthDateInput = document.querySelector('#registration-birth-date');
const passwordInput = document.querySelector('#registration-password');
const confirmPasswordInput = document.querySelector('#registration-confirm-password');
const pageSections = [document.querySelector('.catalog'), document.querySelector('.site-footer')];

const today = new Date();
birthDateInput.max = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
].join('-');

function openModal() {
    modal.classList.add('modal-showed');
    overlay.classList.add('overlay-showed');
    document.body.classList.add('modal-open');
    pageSections.forEach((section) => { section.inert = true; });
    firstNameInput.focus();
}

function closeModal() {
    modal.classList.remove('modal-showed');
    overlay.classList.remove('overlay-showed');
    document.body.classList.remove('modal-open');
    pageSections.forEach((section) => { section.inert = false; });
    registrationForm.reset();
    confirmPasswordInput.setCustomValidity('');
    registrationMessage.textContent = '';
    registrationOpen.focus();
}

function validatePasswords() {
    const passwordsMatch = passwordInput.value === confirmPasswordInput.value;
    confirmPasswordInput.setCustomValidity(passwordsMatch ? '' : 'Пароли не совпадают');
    return passwordsMatch;
}

registrationOpen.addEventListener('click', openModal);
registrationClose.addEventListener('click', closeModal);

modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
});

document.addEventListener('keydown', (event) => {
    if (!modal.classList.contains('modal-showed')) return;

    if (event.key === 'Escape') {
        closeModal();
        return;
    }

    if (event.key === 'Tab') {
        const focusableElements = [...modal.querySelectorAll('button, input')];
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

registrationForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const passwordsMatch = validatePasswords();
    if (!registrationForm.checkValidity()) {
        registrationMessage.textContent = passwordsMatch
            ? 'Регистрация отклонена. Проверьте заполнение полей.'
            : 'Регистрация отклонена. Пароли не совпадают.';
        registrationForm.reportValidity();
        return;
    }

    user = {
        ...Object.fromEntries(new FormData(registrationForm)),
        createdOn: new Date(),
    };
    console.log(user);
    closeModal();
});
