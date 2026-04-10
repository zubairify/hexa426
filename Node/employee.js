const Person = require('./person').Person;

class Employee extends Person {
    constructor(name, age, salary) {
        super(name, age);
        this.salary = salary;
    }

    getSalary = () => this.salary;
}

let e = new Employee("Mona", 32, 4500);
e.print();
console.log(e.getName() + "\t" + e.getSalary());
