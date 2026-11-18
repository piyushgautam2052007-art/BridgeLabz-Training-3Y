let menu = [
    { name: "Pizza", price: 200 },
    { name: "Burger", price: 100 },
    { name: "Pasta", price: 150 }
];

function calculateBill(orderItems) {
    let prices = orderItems.map(item => {
        let food = menu.find(food => food.name === item);

        if (!food) {
            throw new Error(item + " is not available");
        }

        return food.price;
    });

    return prices.reduce((total, price) => total + price, 0);
}

try {
    let total = calculateBill(["Pizza", "Burger"]);
    console.log("Total Bill:", total);
} catch (error) {
    console.log("Error:", error.message);
}

try {
    let total = calculateBill(["Pizza", "Ice Cream"]);
    console.log("Total Bill:", total);
} catch (error) {
    console.log("Error:", error.message);
}
