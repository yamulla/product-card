export class Modal {
  constructor(id) {
    this.element = document.getElementById(id);
    if (!this.element) throw new Error(`Модальное окно #${id} не найдено`);
    this.overlay = document.getElementById(`${id.replace('-modal', '')}-overlay`);
    this.openButton = document.getElementById('open-registration');
    this.listenCloseButton();
  }

  open() {
    this.element.classList.add('modal-showed');
    this.overlay.classList.add('overlay-showed');
    this.element.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    this.element.querySelector('input').focus();
  }

  close() {
    this.element.classList.remove('modal-showed');
    this.overlay.classList.remove('overlay-showed');
    this.element.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    this.openButton.focus();
  }

  isOpen() {
    return this.element.classList.contains('modal-showed');
  }

  listenCloseButton() {
    this.element.querySelector('.modal-close').addEventListener('click', () => this.close());
  }
}
