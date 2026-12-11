export class Modal {
  constructor(id) {
    this.element = document.getElementById(id);
    this.overlay = document.querySelector('.overlay');

    this.listenCloseButton();
  }

  open() {
    this.element.classList.add('modal-showed');
    this.overlay.classList.add('overlay-showed');
    document.body.classList.add('modal-open');
  }

  close() {
    this.element.classList.remove('modal-showed');
    this.overlay.classList.remove('overlay-showed');
    document.body.classList.remove('modal-open');
  }

  isOpen() {
    return this.element.classList.contains('modal-showed');
  }

  listenCloseButton() {
    const closeButton = this.element.querySelector('.modal__close');

    closeButton.addEventListener('click', () => {
      this.close();
    });
  }
}