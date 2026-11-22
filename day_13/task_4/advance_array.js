// 1. flatMap() - Get all items with their parent order ID
const orders = [
    {
        id: 101,
        items: ["Laptop", "Mouse"]
    },
    {
        id: 102,
        items: ["Keyboard", "Monitor"]
    },
    {
        id: 103,
        items: ["Headphones"]
    }
];
const allItems = orders.flatMap(function (order) {
    return order.items.map(function (item) {
        return {
            orderId: order.id,
            item: item
        };
    });
});
console.log("All order items:", allItems);


// 2. findLast() and findLastIndex() - Most recent error
const logs = [
    { level: "info", message: "Application started" },
    { level: "error", message: "Database connection failed" },
    { level: "info", message: "User logged in" },
    { level: "warning", message: "Low storage" },
    { level: "error", message: "Payment processing failed" },
    { level: "info", message: "Application running" }
];
const lastError = logs.findLast(function (log) {
    return log.level === "error";
});
const lastErrorIndex = logs.findLastIndex(function (log) {
    return log.level === "error";
});
console.log("Most recent error:", lastError);
console.log("Most recent error index:", lastErrorIndex);


// 3. Advanced array utility functions

// chunk() - Split an array into smaller arrays
function chunk(arr, size) {
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }
    return result;
}
console.log("Chunk:", chunk([1, 2, 3, 4, 5, 6, 7], 3));

// zip() - Interleave elements from multiple arrays
function zip(...arrays) {
    const result = [];
    const maxLength = Math.max(...arrays.map(function (arr) {
        return arr.length;
    }));
    for (let i = 0; i < maxLength; i++) {
        for (const arr of arrays) {
            if (i < arr.length) {
                result.push(arr[i]);
            }
        }
    }
    return result;
}
console.log(
    "Zip:",
    zip(["A", "B", "C"], [1, 2, 3], ["X", "Y", "Z"])
);


// groupBy() - Group array elements using a key function
function groupBy(arr, keyFn) {
    const result = {};
    for (const item of arr) {
        const key = keyFn(item);
        if (!result[key]) {
            result[key] = [];
        }
        result[key].push(item);
    }
    return result;
}

const students = [
    { name: "Amal", department: "AI" },
    { name: "Aleena", department: "CSE" },
    { name: "Ashin", department: "AI" },
    { name: "Delna", department: "ECE" },
    { name: "Swathi", department: "CSE" }
];
const groupedStudents = groupBy(students, function (student) {
    return student.department;
});
console.log("Grouped students:", groupedStudents);


// 4. Array.from() - Generate a 12-month calendar array
const calendar = Array.from({ length: 12 }, function (_, i) {
    const date = new Date(2026, i, 1);
    return {
        month: i + 1,
        monthName: date.toLocaleString("en-US", { month: "long" }),
        days: new Date(2026, i + 1, 0).getDate()
    };
});
console.log("Monthly calendar:", calendar);
