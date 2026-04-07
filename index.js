const fs = require('fs');
const path = require('path');

class Product {
  constructor(title, price, category) {
    this.title = title;
    this.price = price;
    this.category = category;
  }
}

class ProductManager {
  constructor(fileName) {
    this.filePath = path.join(__dirname, fileName);

    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([], null, 2), 'utf-8');
    }
  }

  getProducts() {
    const data = fs.readFileSync(this.filePath, 'utf-8');
    return JSON.parse(data);
  }

  saveProducts(products) {
    fs.writeFileSync(this.filePath, JSON.stringify(products, null, 2), 'utf-8');
  }

  addProduct(product) {
    const products = this.getProducts();

    const newProduct = {
      id: products.length > 0 ? products[products.length - 1].id + 1 : 1,
      ...product
    };

    products.push(newProduct);
    this.saveProducts(products);

    return newProduct;
  }

  getProductById(id) {
    const products = this.getProducts();
    const product = products.find(item => item.id === id);

    if (!product) {
      console.error('Not found');
      return {};
    }

    return product;
  }

  deleteProductById(id) {
    const products = this.getProducts();
    const productExists = products.some(item => item.id === id);

    if (!productExists) {
      console.error('Not found');
      return;
    }

    const updatedProducts = products.filter(item => item.id !== id);
    this.saveProducts(updatedProducts);
  }

  updateProductById(id, product) {
    const products = this.getProducts();
    const index = products.findIndex(item => item.id === id);

    if (index === -1) {
      console.error('Not found');
      return {};
    }

    products[index] = {
      ...products[index],
      ...product,
      id: products[index].id
    };

    this.saveProducts(products);
    return products[index];
  }
}

const manager = new ProductManager('products.json');

console.log('--- AGREGAR PRODUCTOS ---');
console.log(manager.addProduct(new Product('Laptop', 3500, 'Tecnología')));
console.log(manager.addProduct(new Product('Mouse', 120, 'Accesorios')));
console.log(manager.addProduct(new Product('Teclado', 200, 'Accesorios')));

console.log('\n--- LISTA DE PRODUCTOS ---');
console.log(manager.getProducts());

console.log('\n--- BUSCAR PRODUCTO ID 2 ---');
console.log(manager.getProductById(2));

console.log('\n--- ACTUALIZAR PRODUCTO ID 2 ---');
console.log(
  manager.updateProductById(2, {
    title: 'Mouse Gamer',
    price: 180
  })
);

console.log('\n--- ELIMINAR PRODUCTO ID 1 ---');
manager.deleteProductById(1);
console.log(manager.getProducts());

console.log('\n--- PROBAR ID INEXISTENTE ---');
manager.deleteProductById(100);
console.log(manager.updateProductById(100, { title: 'Producto inexistente' }));
