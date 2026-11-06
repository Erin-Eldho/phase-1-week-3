// 1. Five pairs demonstrating var vs let/const

// Pair 1: Hoisting

// Using var
console.log(a); // undefined
var a = 10;

// Using let
try {
    console.log(b); // ReferenceError
} catch (error) {
    console.log(error.name);
}
let b = 20;


// Pair 2: Block Scope

// Using var
{
    var x = 10;
}

console.log(x); // 10

// Using let
{
    let y = 20;
}

try {
    console.log(y); // ReferenceError
} catch (error) {
    console.log(error.name);
}


// Pair 3: Redeclaration

// Using var
var num1 = 10;
var num1 = 20;

console.log(num1); // 20

// Using let
let num2 = 10;
// let num2 = 20; // SyntaxError: Cannot redeclare block-scoped variable

console.log(num2); // 10


// Pair 4: Reassignment

// Using var
var value1 = 10;
value1 = 20;

console.log(value1); // 20

// Using const
const value2 = 10;
// value2 = 20; // TypeError: Assignment to constant variable

console.log(value2); // 10


// Pair 5: Loop Scope

// Using var
for (var i = 0; i < 3; i++) {
    console.log(i);
}

console.log(i); // 3

// Using let
for (let j = 0; j < 3; j++) {
    console.log(j);
}

// console.log(j); // ReferenceError


// 2. Temporal Dead Zone (TDZ)

// Using let
try {
    console.log(firstName);
    let firstName = "Erin";
} catch (error) {
    console.log(error.name); // ReferenceError
}

// Using var
console.log(lastName); // undefined
var lastName = "Eldho";


// 3. Three levels of nested functions

function outerFunction() {
    let outerVariable = "Outer scope";

    function middleFunction() {
        let middleVariable = "Middle scope";

        function innerFunction() {
            let innerVariable = "Inner scope";

            console.log(outerVariable);
            console.log(middleVariable);
            console.log(innerVariable);
        }

        innerFunction();
    }

    middleFunction();
}

outerFunction();


// 4. var-in-loop closure bug and fix with let

// Using var
for (var count = 0; count < 3; count++) {
    setTimeout(function () {
        console.log(count);
    }, 1000);
}

// Using let
for (let number = 0; number < 3; number++) {
    setTimeout(function () {
        console.log(number);
    }, 1000);
}
