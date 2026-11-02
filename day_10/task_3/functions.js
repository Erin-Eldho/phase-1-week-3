// 1. greet(name, greeting='Hello') in four ways

// A. Function Declaration
function greetDeclaration(name, greeting="Hello") {
    return greeting + ", " + name + "!";
}
console.log(greetDeclaration("Erin"));
console.log(greetDeclaration("Erin", "Good morning"));

// B. Function Expression
const greetExpression=function (name, greeting="Hello") {
    return greeting + ", " + name + "!";
};
console.log(greetExpression("Erin"));
console.log(greetExpression("Erin", "Welcome"));

// C. Arrow Function
const greetArrow=(name, greeting="Hello") => {
    return greeting + ", " + name + "!";
};
console.log(greetArrow("Erin"));
console.log(greetArrow("Erin", "Hi"));

// D. Object Method
const greetingObject={
    greet(name, greeting="Hello") {
        return greeting + ", " + name + "!";
    }
};
console.log(greetingObject.greet("Erin"));
console.log(greetingObject.greet("Erin", "Good evening"));


// 2. Calculator Object
const calculator={
    add(a, b) {
        return a + b;
    },
    subtract(a, b) {
        return a - b;
    },
    multiply(a, b) {
        return a * b;
    },
    divide(a, b) {
        if (b === 0) {
            return "Cannot divide by zero";
        }
        return a / b;
    }
};
console.log(calculator.add(10, 5));
console.log(calculator.subtract(10, 5));
console.log(calculator.multiply(10, 5));
console.log(calculator.divide(10, 5));
console.log(calculator.divide(10, 0));


// 3. Function Factory - createMultiplier()
function createMultiplier(factor) {
    return function (number) {
        return number * factor;
    };
}
console.log(createMultiplier(3)(7)); // 21
console.log(createMultiplier(3)(7) === 21); // true


// 4. arguments Object vs Rest Parameters

// A. Using arguments Object
function showArguments() {
    console.log(arguments);
    console.log(arguments[0]);
    console.log(arguments[1]);
    console.log(arguments[2]);
}
showArguments(10, 20, 30);

// B. Using Rest Parameters
function showRestParameters(...numbers) {
    console.log(numbers);
}
showRestParameters(10, 20, 30);

// C. arguments in Arrow Functions
function regularFunction() {
    const arrowFunction=() => {
        console.log(arguments);
    };
    arrowFunction();
}
regularFunction(10, 20, 30);

// D. Rest Parameters in Arrow Functions
const arrowFunction=(...numbers) => {
    console.log(numbers);
};
arrowFunction(10, 20, 30);
