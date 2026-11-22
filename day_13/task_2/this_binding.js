"use strict";

// 1. Default Binding
function showDefault() {
    console.log("Default binding:", this);
}
showDefault();


// 2. Implicit Binding
const person = {
    name: "Erin",

    showName() {
        console.log("Implicit binding:", this.name);
    }
};
person.showName();


// 3. Explicit Binding
function introduce(city, country) {
    console.log(`Explicit binding: ${this.name} from ${city}, ${country}`);
}
const user = {
    name: "Aleena"
};

// Using call()
introduce.call(user, "Coimbatore", "India");

// Using apply()
introduce.apply(user, ["Kochi", "India"]);

// Using bind()
const boundIntroduce = introduce.bind(user);
boundIntroduce("Trivandrum", "India");


// 4. New Binding
function Student(name, course) {
    this.name = name;
    this.course = course;
}
const student = new Student("Amal", "Computer Science");
console.log("New binding:", student);


// 5. This-loss
class Employee {
    constructor(name) {
        this.name = name;
    }
    showName() {
        console.log("Employee name:", this.name);
    }
}
const employee = new Employee("Chacko");
const lostMethod = employee.showName;

// Calling the method separately
try {
    lostMethod();
} catch (error) {
    console.log("This loss error:", error.message);
}

// Fix 1: Arrow function in constructor
class EmployeeArrowConstructor {
    constructor(name) {
        this.name = name;
        this.showName = () => {
            console.log("Arrow in constructor:", this.name);
        };
    }
}
const employee1 = new EmployeeArrowConstructor("Amal");
const arrowMethod = employee1.showName;
arrowMethod();

// Fix 2: Using bind()
class EmployeeBind {
    constructor(name) {
        this.name = name;
    }
    showName() {
        console.log("Using bind():", this.name);
    }
}
const employee2 = new EmployeeBind("Delna");
const boundMethod = employee2.showName.bind(employee2);
boundMethod();

// Fix 3: Using class field
class EmployeeClassField {
    name;
    showName = () => {
        console.log("Using class field:", this.name);
    };
    constructor(name) {
        this.name = name;
    }
}
const employee3 = new EmployeeClassField("Ashin");
const classFieldMethod = employee3.showName;
classFieldMethod();


// 6. bindAll(obj)
function bindAll(obj) {
    for (const key in obj) {
        if (typeof obj[key] === "function") {
            obj[key] = obj[key].bind(obj);
        }
    }
    return obj;
}
const manager = {
    name: "Swathi",
    showName() {
        console.log("bindAll:", this.name);
    },
    showRole() {
        console.log("Role: Manager");
    }
};
bindAll(manager);
const managerMethod = manager.showName;
managerMethod();


// 7. Arrow class fields with setTimeout
class Timer {
    constructor(name) {
        this.name = name;
    }
    showName = () => {
        console.log("setTimeout callback:", this.name);
    };
    start() {
        setTimeout(this.showName, 1000);
    }
}
const timer = new Timer("JavaScript Timer");
timer.start();
