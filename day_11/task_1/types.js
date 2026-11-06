// typeof

// null is a special value representing nothing, empty, or an unknown value. 
// Its typeof result is "object" due to a historical JavaScript error kept for compatibility.
console.log(typeof null);

// Arrays are objects in JavaScript.
console.log(typeof []);

// Objects are used to store collections of data and more complex entities.
console.log(typeof {});

// NaN represents a computational error and formally belongs to the number type.
console.log(typeof NaN);

// The typeof operator returns "function" for functions.
console.log(typeof function () {});


// Type Coercion

// Loose equality converts false to 0 before comparison.
console.log(0 == false);

// Loose equality converts both values to 0 before comparison.
console.log('' == false);

// Loose equality treats null and undefined as equal.
console.log(null == undefined);

// Strict equality checks both value and type, and null and undefined have different types.
console.log(null === undefined);

// NaN represents an invalid numeric result and is not equal to itself.
console.log(NaN === NaN);

// The + operator concatenates when one operand is a string, converting the number to a string.
console.log(1 + '2');

// The - operator converts the string into a number before performing subtraction.
console.log('3' - 1);

// Boolean true is converted to 1 during arithmetic operations.
console.log(true + true);

// Both arrays are converted into empty strings during string concatenation.
console.log([] + []);

// The empty array is converted to an empty string and the object is converted to "[object Object]".
console.log([] + {});


// Primitive types, object and function

let name = "Erin";
let age = 22;
let isStudent = true;
let result;
let id = Symbol("id");
let bigNumber = 123456789n;
let emptyValue = null;
let person = { name: "Erin" };

function greet() {
    console.log("Hello!");
}

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof result);
console.log(typeof id);
console.log(typeof bigNumber);
console.log(typeof emptyValue);
console.log(typeof person);
console.log(typeof greet);
