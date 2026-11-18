class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle) {
        super(name, rating);
        this.vehicle = vehicle;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance === undefined || this.distance < 0) {
            throw new Error("Invalid trip distance");
        }

        return this.distance * 10;
    }
}

let driver = new Driver("Aman", 4.8, "Car");
console.log("Driver:", driver.name);
console.log("Rating:", driver.rating);
console.log("Vehicle:", driver.vehicle);

try {
    let trip = new Trip("Delhi", "Noida", 20);
    console.log("Fare:", trip.calculateFare());

    let trip2 = new Trip("Delhi", "Agra", -5);
    console.log("Fare:", trip2.calculateFare());
} catch (error) {
    console.log("Error:", error.message);
}
