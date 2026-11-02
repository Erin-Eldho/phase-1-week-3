// 1. Create 20 employee objects and chain array methods
const employees = [
    { name: "John", dept: "Engineering", salary: 85000, yearsExp: 5 },
    { name: "Alice", dept: "HR", salary: 55000, yearsExp: 3 },
    { name: "David", dept: "Engineering", salary: 75000, yearsExp: 4 },
    { name: "Emma", dept: "Marketing", salary: 60000, yearsExp: 2 },
    { name: "Michael", dept: "Engineering", salary: 95000, yearsExp: 7 },
    { name: "Sophia", dept: "Finance", salary: 70000, yearsExp: 5 },
    { name: "James", dept: "Engineering", salary: 68000, yearsExp: 3 },
    { name: "Olivia", dept: "HR", salary: 62000, yearsExp: 4 },
    { name: "Daniel", dept: "Engineering", salary: 90000, yearsExp: 6 },
    { name: "Ava", dept: "Marketing", salary: 58000, yearsExp: 2 },
    { name: "William", dept: "Engineering", salary: 78000, yearsExp: 5 },
    { name: "Mia", dept: "Finance", salary: 72000, yearsExp: 4 },
    { name: "Alexander", dept: "Engineering", salary: 65000, yearsExp: 2 },
    { name: "Isabella", dept: "HR", salary: 68000, yearsExp: 5 },
    { name: "Benjamin", dept: "Engineering", salary: 105000, yearsExp: 8 },
    { name: "Charlotte", dept: "Marketing", salary: 75000, yearsExp: 6 },
    { name: "Henry", dept: "Engineering", salary: 82000, yearsExp: 5 },
    { name: "Amelia", dept: "Finance", salary: 80000, yearsExp: 7 },
    { name: "Lucas", dept: "Engineering", salary: 73000, yearsExp: 3 },
    { name: "Harper", dept: "Marketing", salary: 65000, yearsExp: 4 }
];

const result = employees
    .filter(employee => employee.dept === "Engineering" && employee.salary > 70000)
    .map(employee => ({
        name: employee.name,
        salary: employee.salary
    }))
    .sort((a, b) => b.salary - a.salary);
console.log(result);


// 2. Destructure a nested config object into flat variables
const config = {
    app: {
        name: "Portfolio",
        version: "1.0"
    },
    user: {
        name: "Erin",
        role: "Developer"
    },
    settings: {
        theme: "dark",
        language: "English"
    }
};

const {
    app: { name: appName, version },
    user: { name: userName, role },
    settings: { theme, language }
} = config;

console.log(appName);
console.log(version);
console.log(userName);
console.log(role);
console.log(theme);
console.log(language);


// 3. Merge two objects using spread operator
const object1 = {
    name: "Erin",
    age: 21
};

const object2 = {
    city: "Sulthan Bathery",
    role: "Developer"
};

const mergedObject = {
    ...object1,
    ...object2
};

console.log(mergedObject);

// Object.entries()
console.log(Object.entries(mergedObject));

// Object.keys()
console.log(Object.keys(mergedObject));

// Object.values()
console.log(Object.values(mergedObject));


// 4. deepClone(obj) for a flat object
function deepClone(obj) {
    const clonedObject = {};
    for (const [key, value] of Object.entries(obj)) {
        clonedObject[key] = value;
    }
    return clonedObject;
}

const original = {
    name: "Erin",
    age: 21,
    city: "Sulthan Bathery"
};

const cloned = deepClone(original);

console.log(original);
console.log(cloned);
cloned.name = "John";
console.log(original.name);
console.log(cloned.name);
