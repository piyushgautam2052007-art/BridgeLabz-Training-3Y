class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        return this.name + " is working in " + this.department;
    }
}

class Manager extends Employee {
    work() {
        return this.name + " is managing the " + this.department + " department";
    }
}

let employee = new Employee("Rahul", "IT");
let manager = new Manager("Aman", "HR");

let employees = [employee, manager];

employees.forEach(person => {
    console.log(person.work());
});
