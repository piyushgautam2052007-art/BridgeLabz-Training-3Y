let workoutData = [
    { user: "A", steps: 8000, calories: 300 },
    { user: "B", steps: 12000, calories: 500 },
    { user: "C", steps: 4000, calories: 200 }
];

class FitnessAnalytics {
    constructor(data) {
        if (data.length === 0) {
            throw new Error("Workout data is empty");
        }

        this.data = data;
    }

    getActiveUsers() {
        return this.data.filter(person => person.steps > 7000);
    }

    getAverageCalories() {
        let total = this.data.reduce((sum, person) => {
            return sum + person.calories;
        }, 0);

        return total / this.data.length;
    }

    getUserSummary() {
        return this.data.map(person => {
            return person.user + " walked " + person.steps +
                " steps and burned " + person.calories + " calories";
        });
    }
}

try {
    let fitness = new FitnessAnalytics(workoutData);

    console.log("Active Users:", fitness.getActiveUsers());
    console.log("Average Calories:", fitness.getAverageCalories());
    console.log("User Summary:", fitness.getUserSummary());
} catch (error) {
    console.log("Error:", error.message);
}
