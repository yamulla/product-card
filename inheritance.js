// Пример наследования: общий товар и два вида косметики.
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  getDescription() {
    return `${this.name} — ${this.price} ₽`;
  }
}

class FaceCream extends Product {
  constructor(name, price, skinType) {
    super(name, price);
    this.skinType = skinType;
  }

  getDescription() {
    return `${super.getDescription()}, для ${this.skinType} кожи`;
  }
}

class FaceMask extends Product {
  constructor(name, price, durationMinutes) {
    super(name, price);
    this.durationMinutes = durationMinutes;
  }

  getDescription() {
    return `${super.getDescription()}, время применения: ${this.durationMinutes} мин.`;
  }
}

const examples = [
  new FaceCream('Увлажняющий крем', 2750, 'нормальной'),
  new FaceMask('Питательная маска', 3500, 15),
];

console.log('Пример наследования классов:', examples.map((product) => product.getDescription()));
