let products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 50000, stock: 5 },
    { id: 2, name: "Mobile", category: "Electronics", price: 20000, stock: 20 },
    { id: 3, name: "Shirt", category: "Clothing", price: 1000, stock: 3 },
    { id: 4, name: "Jeans", category: "Clothing", price: 1500, stock: 10 },
    { id: 5, name: "Mouse", category: "Electronics", price: 500, stock: 2 }
];

function getLowStockProducts() {
    return products.filter(product => product.stock < 5);
}

function sortProductsByPrice() {
    return [...products].sort((a, b) => a.price - b.price);
}

function calculateTotalInventoryValue() {
    return products.reduce((total, product) => {
        return total + product.price * product.stock;
    }, 0);
}

function groupByCategory() {
    return products.reduce((groups, product) => {
        let category = product.category;

        if (!groups[category]) {
            groups[category] = [];
        }

        groups[category].push(product);
        return groups;
    }, {});
}

console.log("Low Stock:", getLowStockProducts());
console.log("Sorted Products:", sortProductsByPrice());
console.log("Inventory Value:", calculateTotalInventoryValue());
console.log("Grouped Products:", groupByCategory());
