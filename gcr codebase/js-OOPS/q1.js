class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        return this.marks.reduce((sum, mark) => sum + mark, 0) / this.marks.length;
    }

    getGrade() {
        let average = this.calculateAverage();

        if (average >= 80) return "A";
        if (average >= 60) return "B";
        if (average >= 40) return "C";
        return "F";
    }
}

let students = [
    new Student("Rahul", [85, 90, 80]),
    new Student("Aman", [65, 70, 60]),
    new Student("Riya", [30, 35, 40])
];

students.forEach(student => {
    console.log(student.name);
    console.log("Average:", student.calculateAverage());
    console.log("Grade:", student.getGrade());
});
