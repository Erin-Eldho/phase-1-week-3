// SUB-TASK 1: gradeToLetter() using four approaches

// 1. Using if/else
function gradeIfElse(score) {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
}

// 2. Using switch
function gradeSwitch(score) {
    switch (true) {
        case score >= 90:
            return "A";
        case score >= 80:
            return "B";
        case score >= 70:
            return "C";
        case score >= 60:
            return "D";
        default:
            return "F";
    }
}

// 3. Using ternary operator
function gradeTernary(score) {
    return score >= 90 ? "A" :
        score >= 80 ? "B" :
        score >= 70 ? "C" :
        score >= 60 ? "D" : "F";
}

// 4. Using lookup object
function gradeLookup(score) {
    const grades = {
        90: "A",
        80: "B",
        70: "C",
        60: "D",
        0: "F"
    };

    const ranges = [90, 80, 70, 60, 0];

    const range = ranges.find(function (min) {
        return score >= min;
    });

    return grades[range];
}

// Benchmark: 1 million calls

const iterations = 1000000;
const score = 85;

console.time("if/else");
for (let i = 0; i < iterations; i++) {
    gradeIfElse(score);
}
console.timeEnd("if/else");

console.time("switch");
for (let i = 0; i < iterations; i++) {
    gradeSwitch(score);
}
console.timeEnd("switch");

console.time("ternary");
for (let i = 0; i < iterations; i++) {
    gradeTernary(score);
}
console.timeEnd("ternary");

console.time("lookup object");
for (let i = 0; i < iterations; i++) {
    gradeLookup(score);
}
console.timeEnd("lookup object");


// SUB-TASK 2: processQueue() using three loops

// 1. Using while loop
function processQueueWhile(items) {
    const queue = [...items];

    while (queue.length > 0) {
        const item = queue.shift();
        console.log(item);
    }
}

// 2. Using do/while loop
function processQueueDoWhile(items) {
    const queue = [...items];

    do {
        const item = queue.shift();
        console.log(item);
    } while (queue.length > 0);
}

// 3. Using for...of loop over a Map
function processQueueMap(items) {
    for (const [key, value] of items) {
        console.log(key, value);
    }
}

// Test the three loops
const queueItems = ["Task 1", "Task 2", "Task 3"];

console.log("While loop:");
processQueueWhile(queueItems);

console.log("Do/while loop:");
processQueueDoWhile(queueItems);

console.log("For...of with Map:");

const itemMap = new Map([
    [1, "Task 1"],
    [2, "Task 2"],
    [3, "Task 3"]
]);

processQueueMap(itemMap);


// SUB-TASK 3: validateUser() using && short-circuit
function validateUser(user) {
    return !!(
        user &&
        user.email &&
        user.email.includes("@") &&
        user.role === "admin"
    );
}

// Test valid user
const validUser = {
    email: "admin@example.com",
    role: "admin"
};
console.log("Valid user:", validateUser(validUser));

// Test invalid user
const invalidUser = {
    email: "userexample.com",
    role: "user"
};
console.log("Invalid user:", validateUser(invalidUser));


// SUB-TASK 4: Early returns instead of nested if/else

// Deeply nested if/else
function checkAccess(user) {
    if (user) {
        if (user.email) {
            if (user.role === "admin") {
                return "Access granted";
            } else {
                return "Not an admin";
            }
        } else {
            return "Email is missing";
        }
    } else {
        return "User does not exist";
    }
}

// Refactored using early returns
function checkAccessEarly(user) {
    if (!user) {
        return "User does not exist";
    }

    if (!user.email) {
        return "Email is missing";
    }

    if (user.role !== "admin") {
        return "Not an admin";
    }

    return "Access granted";
}

// Test early returns
console.log("Access:", checkAccessEarly(validUser));
console.log("Access:", checkAccessEarly(null));
