export class Form {
  constructor(id) {
    this.element = document.getElementById(id);
    if (!this.element || !(this.element instanceof HTMLFormElement)) {
      throw new Error(`Форма #${id} не найдена`);
    }
  }

  getValues() {
    return Object.fromEntries(new FormData(this.element));
  }

  isValid() {
    return this.element.checkValidity();
  }

  reset() {
    this.element.reset();
  }
}
