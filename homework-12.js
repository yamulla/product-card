class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  getInfo() {
    return `${this.name} — ${this.price} ₽`;
  }
}

class Cream extends Product {
  constructor(name, price, skinType) {
    super(name, price);
    this.skinType = skinType;
  }

  getInfo() {
    return `${super.getInfo()}, для ${this.skinType} кожи`;
  }
}

class Mask extends Product {
  constructor(name, price, durationMinutes) {
    super(name, price);
    this.durationMinutes = durationMinutes;
  }

  getInfo() {
    return `${super.getInfo()}, время применения: ${this.durationMinutes} мин.`;
  }
}

const cream = new Cream('Увлажняющий крем', 750, 'сухой');
const mask = new Mask('Питательная маска', 950, 15);

console.log(cream);
console.log(cream.getInfo());
console.log(mask);
console.log(mask.getInfo());