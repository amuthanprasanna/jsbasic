// Task 10 - E-Commerce Product Details

let product = {
    name: "Laptop",
    price: 50000,
    brand: "ASUS",
    stock: true
};

console.log("Product Name : " + product.name);
console.log("Brand : " + product.brand);
console.log("Price : " + product.price);

if (product.stock) {
    console.log("Stock Available : Yes");
} else {
    console.log("Stock Available : No");
}
