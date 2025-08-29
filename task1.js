class Product {
    static productCount = 0;
  
    constructor(id, name, price) {
      this.id = id;
      this.name = name;
      this.price = price;
  
      Product.productCount++;
    }
    totalPrice() {
      return this.price;
    }
  }
  class CareProduct extends Product {
    constructor(id, name, price, warrantyPeriod) {
      super(id, name, price);
      this.warrantyPeriod = warrantyPeriod; 
    }
    totalPrice() {
      let discount = 0;
  
      if (this.warrantyPeriod >= 1 && this.warrantyPeriod <= 5) {
        discount = this.warrantyPeriod === 5 ? 0.10 :
                   this.warrantyPeriod === 4 ? 0.20 :
                   this.warrantyPeriod === 3 ? 0.30 :
                   this.warrantyPeriod === 2 ? 0.40 :
                   0.50;
      }
  
      return this.price * (1 - discount);
    }
  }
let p1 = new Product(1, "Monitor", 1000);
let p2 = new CareProduct(2, "TV", 2000, 5);
let p3 = new CareProduct(3, "Phone", 1500, 2); 
let p4 = new CareProduct(4, "Speaker", 800, 0);

console.log("Monitor narxi:", p1.totalPrice());
console.log("TV narxi (5 kun kafolat):", p2.totalPrice()); 
console.log("Phone narxi (2 kun kafolat):", p3.totalPrice()); 