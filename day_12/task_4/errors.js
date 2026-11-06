// 1. Custom ValidationError class
class ValidationError extends Error {
    constructor(message, field) {
        super(message);
        this.name = "ValidationError";
        this.statusCode = 400;
        this.field = field;
    }
}

// 2. Parse and validate user input
function parseUserInput(input) {
    if (typeof input !== "string") {
        throw new TypeError("Input must be a string");
    }
    if (input.trim() === "") {
        throw new ValidationError("Name cannot be empty", "name");
    }
    if (input.trim().length < 3) {
        throw new RangeError("Name must contain at least 3 characters");
    }
    return {
        name: input.trim()
    };
}

// 3. Catch each error type separately
function validateInput(input) {
    try {
        const user = parseUserInput(input);
        console.log("Valid user:", user);
    } catch (error) {
        if (error instanceof TypeError) {
            console.log("Type Error:", error.message);
        } else if (error instanceof RangeError) {
            console.log("Range Error:", error.message);
        } else if (error instanceof ValidationError) {
            console.log("Validation Error:", error.message);
            console.log("Status Code:", error.statusCode);
            console.log("Field:", error.field);
        }
    }
}

// Test input validation
validateInput(123);
validateInput("Al");
validateInput("");
validateInput("Erin");

// Display errors in a visible overlay
function displayError(message) {
    const overlay = document.getElementById("error-overlay");
    const errorMessage = document.getElementById("error-message");
    errorMessage.textContent = message;
    overlay.hidden = false;
}

// Close error overlay
document.getElementById("close-error").addEventListener("click", function () {
    document.getElementById("error-overlay").hidden = true;
});

// 4. Global error handler
window.onerror = function (message, source, lineno, colno, error) {
    displayError("Global Error: " + (error ? error.message : message));
};

// Handle unhandled promise rejections
window.addEventListener("unhandledrejection", function (event) {
    const message = event.reason instanceof Error
        ? event.reason.message
        : String(event.reason);

    displayError("Unhandled Promise Rejection: " + message);
});

// Buttons to demonstrate different errors
document.getElementById("type-error").addEventListener("click", function () {
    validateInput(123);
});

document.getElementById("range-error").addEventListener("click", function () {
    validateInput("Al");
});

document.getElementById("validation-error").addEventListener("click", function () {
    validateInput("");
});

document.getElementById("unhandled-error").addEventListener("click", function () {
    setTimeout(function () {
        throw new Error("This is an unhandled global error");
    }, 0);
});

document.getElementById("promise-error").addEventListener("click", function () {
    Promise.reject(new Error("This is an unhandled promise rejection"));
});
