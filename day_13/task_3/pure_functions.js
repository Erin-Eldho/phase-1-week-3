// 1. Impure updateUser()
function updateUser(users, id, changes) {
    const user = users.find(function (user) {
        return user.id === id;
    });
    if (user) {
        Object.assign(user, changes);
    }
    return users;
}

// Pure version of updateUser()
function updateUserPure(users, id, changes) {
    return users.map(function (user) {
        if (user.id === id) {
            return { ...user, ...changes };
        }
        return user;
    });
}

// Original users array
const users = [
    { id: 1, name: "Amal", age: 23 },
    { id: 2, name: "Aleena", age: 22 },
    { id: 3, name: "Ashin", age: 21 }
];

// Demonstrate impure function
console.log("Original users:", users);
const impureResult = updateUser(users, 1, { age: 25 });
console.log("Impure result:", impureResult);
console.log("Original after impure update:", users);

// Reset users for pure function demonstration
const originalUsers = [
    { id: 1, name: "Amal", age: 23 },
    { id: 2, name: "Aleena", age: 22 },
    { id: 3, name: "Ashin", age: 21 }
];

// Demonstrate pure function
const pureResult = updateUserPure(originalUsers, 1, { age: 25 });
console.log("Pure result:", pureResult);
console.log("Original after pure update:", originalUsers);


// 2. Five-step data pipeline

// Step 1: Parse CSV
function parseCSV(csv) {
    const lines = csv.trim().split("\n");
    const headers = lines[0].split(",");
    return lines.slice(1).map(function (line) {
        const values = line.split(",");
        const row = {};
        headers.forEach(function (header, index) {
            row[header] = values[index];
        });
        return row;
    });
}

// Step 2: Validate rows
function validateRows(rows) {
    return rows.map(function (row) {
        const isValid =
            row.name.trim() !== "" &&
            row.age.trim() !== "" &&
            !isNaN(Number(row.age));
        return { ...row, isValid: isValid };
    });
}

// Step 3: Transform rows
function transformRows(rows) {
    return rows.map(function (row) {
        return {
            ...row,
            name: row.name.trim().toUpperCase(),
            age: Number(row.age)
        };
    });
}

// Step 4: Filter invalid rows
function filterInvalid(rows) {
    return rows.filter(function (row) {
        return row.isValid;
    }).map(function (row) {
        const { isValid, ...validRow } = row;
        return validRow;
    });
}

// Step 5: Format output
function formatOutput(rows) {
    return rows.map(function (row) {
        return `${row.name} - ${row.age} years old`;
    }).join("\n");
}

// CSV input
const csvData = `name,age
Amal,23
Aleena,22
,20
Ashin,abc
Delna,24`;

// Execute the five-step pipeline
const parsedRows = parseCSV(csvData);
const validatedRows = validateRows(parsedRows);
const transformedRows = transformRows(validatedRows);
const validRows = filterInvalid(transformedRows);
const formattedOutput = formatOutput(validRows);
console.log("Parsed rows:", parsedRows);
console.log("Validated rows:", validatedRows);
console.log("Transformed rows:", transformedRows);
console.log("Valid rows:", validRows);
console.log("Formatted output:\n" + formattedOutput);


// 3. deepFreeze()
function deepFreeze(obj) {
    Object.freeze(obj);
    Object.keys(obj).forEach(function (key) {
        const value = obj[key];
        if (
            value !== null &&
            typeof value === "object" &&
            !Object.isFrozen(value)
        ) {
            deepFreeze(value);
        }
    });
    return obj;
}

// Create a nested object
const company = {
    name: "Tech Solutions",
    address: {
        city: "Coimbatore",
        country: "India"
    },
    employees: [
        { name: "Amal", role: "Developer" },
        { name: "Aleena", role: "Designer" }
    ]
};

// Freeze the object and all nested objects
deepFreeze(company);

// Verify frozen objects
console.log("Company frozen:", Object.isFrozen(company));
console.log("Address frozen:", Object.isFrozen(company.address));
console.log("Employees array frozen:", Object.isFrozen(company.employees));
console.log(
    "Employee object frozen:",
    Object.isFrozen(company.employees[0])
);
